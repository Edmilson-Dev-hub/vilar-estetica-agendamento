import { NextResponse } from 'next/server';
import { resolve4, resolveMx } from 'node:dns/promises';
import { supabaseAdmin } from '../../lib/supabaseAdmin';
import { enviarConfirmacao } from '../../lib/email';

const MAX_PROCEDIMENTOS = 2;
const FORMATO_UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
// precisa de algo@dominio.extensao, com a extensão só de letras (mínimo 2)
const FORMATO_EMAIL = /^[^\s@]+@([a-z0-9-]+\.)+[a-z]{2,}$/i;

type Pedido = {
  nome: string;
  telefone: string;
  email: string;
  mensagem: string | null;
  inicio: string;
  procedimentos: string[];
};

type Resultado = { pedido: Pedido } | { erro: string };

function recusar(mensagem: string) {
  return NextResponse.json({ erro: mensagem }, { status: 400 });
}

type ErroBanco = { code?: string; message?: string };

function respostaDeErro(erro: ErroBanco) {
  // P0001: uma das regras escritas na função (horário no passado, fora do expediente...)
  if (erro.code === 'P0001') {
    return NextResponse.json({ erro: erro.message ?? 'Pedido inválido.' }, { status: 400 });
  }

  // 23P01: a regra anti-sobreposição do banco (horário já ocupado)
  if (erro.code === '23P01') {
    return NextResponse.json(
      { erro: 'Esse horário acabou de ser ocupado. Escolha outro.' },
      { status: 409 }
    );
  }

  console.error('Erro ao criar agendamento:', erro.code, erro.message);
  return NextResponse.json(
    { erro: 'Não foi possível concluir o agendamento agora.' },
    { status: 500 }
  );
}

type AgendamentoCriado = {
  agendamento_id: string;
  inicio: string;
  fim: string;
  valor: number;
};

async function enviarEmailDeConfirmacao(pedido: Pedido, agendamento: AgendamentoCriado) {
  try {
    const { data: itens, error } = await supabaseAdmin
      .from('agendamento_procedimentos')
      .select('valor_cobrado, procedimentos(nome)')
      .eq('agendamento_id', agendamento.agendamento_id);

    if (error || !itens) throw new Error('Não foi possível ler os procedimentos do agendamento.');

    const procedimentos = itens.map((item) => {
      const procedimento = Array.isArray(item.procedimentos)
        ? item.procedimentos[0]
        : item.procedimentos;
      return { nome: procedimento?.nome ?? 'Procedimento', valor: Number(item.valor_cobrado) };
    });

    await enviarConfirmacao({
      nome: pedido.nome,
      email: pedido.email,
      inicio: agendamento.inicio,
      fim: agendamento.fim,
      procedimentos,
      valorTotal: Number(agendamento.valor),
    });
  } catch (erro) {
    // O agendamento já está salvo: se o e-mail falhar, só registramos no log.
    console.error(
      'Erro ao enviar e-mail de confirmação:',
      erro instanceof Error ? erro.message : erro
    );
  }
}

// Telefone brasileiro: DDD + 8 ou 9 dígitos. Devolve formatado, ou null se for inválido.
function normalizarTelefone(valor: string) {
  let digitos = valor.replace(/\D/g, '');

  // aceita quem digitou o código do país (+55)
  if ((digitos.length === 12 || digitos.length === 13) && digitos.startsWith('55')) {
    digitos = digitos.slice(2);
  }

  if (digitos.length !== 10 && digitos.length !== 11) return null;
  if (/^(\d)\1+$/.test(digitos)) return null; // 00000000000, 11111111111...
  if (!/^[1-9][1-9]/.test(digitos)) return null; // DDD de 11 a 99

  const ddd = digitos.slice(0, 2);
  if (digitos.length === 11) {
    if (digitos[2] !== '9') return null; // celular com 9 dígitos começa com 9
    return `(${ddd}) ${digitos.slice(2, 7)}-${digitos.slice(7)}`;
  }
  if (!/[2-9]/.test(digitos[2])) return null;
  return `(${ddd}) ${digitos.slice(2, 6)}-${digitos.slice(6)}`;
}

function dominioNaoExiste(erro: unknown) {
  const codigo = (erro as { code?: string })?.code;
  return codigo === 'ENOTFOUND' || codigo === 'ENODATA';
}

function comTempoLimite<T>(promessa: Promise<T>) {
  return Promise.race([
    promessa,
    new Promise<never>((_, rejeitar) => setTimeout(() => rejeitar(new Error('timeout')), 3000)),
  ]);
}

// Confere se o domínio do e-mail existe e recebe e-mails (ex.: gmail.com sim, gmial.zzz não).
// Se a consulta falhar por rede/tempo, não bloqueia o agendamento.
async function dominioDeEmailExiste(email: string) {
  const dominio = email.split('@')[1].toLowerCase();

  try {
    const registros = await comTempoLimite(resolveMx(dominio));
    if (registros.length > 0) return true;
  } catch (erro) {
    if (!dominioNaoExiste(erro)) return true;
  }

  try {
    const enderecos = await comTempoLimite(resolve4(dominio));
    return enderecos.length > 0;
  } catch (erro) {
    return !dominioNaoExiste(erro);
  }
}

function textoLimpo(valor: unknown) {
  return typeof valor === 'string' ? valor.trim() : '';
}

function lerIds(valor: unknown) {
  if (!Array.isArray(valor)) return [];
  const ids = valor.filter((id): id is string => typeof id === 'string');
  return [...new Set(ids)]; // remove repetidos
}

function idsValidos(ids: string[]) {
  const quantidadeOk = ids.length >= 1 && ids.length <= MAX_PROCEDIMENTOS;
  return quantidadeOk && ids.every((id) => FORMATO_UUID.test(id));
}

function validarPedido(corpo: unknown): Resultado {
  const dados = (corpo && typeof corpo === 'object' ? corpo : {}) as Record<string, unknown>;

  const nome = textoLimpo(dados.nome);
  const telefone = textoLimpo(dados.telefone);
  const email = textoLimpo(dados.email);
  const mensagem = textoLimpo(dados.mensagem);
  const inicio = new Date(textoLimpo(dados.inicio));
  const procedimentos = lerIds(dados.procedimentos);

  if (!nome || !telefone || !email) return { erro: 'Preencha nome, telefone e e-mail.' };

  const grandeDemais =
    nome.length > 100 || telefone.length > 20 || email.length > 120 || mensagem.length > 500;
  if (grandeDemais) return { erro: 'Algum campo ficou grande demais.' };

  if (!FORMATO_EMAIL.test(email)) return { erro: 'E-mail inválido.' };

  const telefoneFormatado = normalizarTelefone(telefone);
  if (!telefoneFormatado) {
    return { erro: 'Telefone inválido. Use o DDD e o número, ex.: (83) 98637-9361.' };
  }

  if (Number.isNaN(inicio.getTime())) return { erro: 'Escolha um horário.' };
  if (!idsValidos(procedimentos)) return { erro: 'Escolha de 1 a 2 procedimentos.' };

  return {
    pedido: {
      nome,
      telefone: telefoneFormatado,
      email,
      mensagem: mensagem || null,
      inicio: inicio.toISOString(),
      procedimentos,
    },
  };
}

export async function POST(request: Request) {
  let corpo: unknown;
  try {
    corpo = await request.json();
  } catch {
    return recusar('Corpo da requisição inválido.');
  }

  const resultado = validarPedido(corpo);
  if ('erro' in resultado) return recusar(resultado.erro);

  const { pedido } = resultado;

  if (!(await dominioDeEmailExiste(pedido.email))) {
    return recusar('Esse e-mail parece não existir. Confira se digitou corretamente.');
  }

  const { data, error } = await supabaseAdmin.rpc('criar_agendamento', {
    p_nome: pedido.nome,
    p_telefone: pedido.telefone,
    p_email: pedido.email,
    p_mensagem: pedido.mensagem,
    p_inicio: pedido.inicio,
    p_procedimentos: pedido.procedimentos,
  });

  if (error) return respostaDeErro(error);

  await enviarEmailDeConfirmacao(pedido, data);
  
  return NextResponse.json(
    { mensagem: 'Agendamento confirmado.', agendamento: data },
    { status: 201 }
  );
}