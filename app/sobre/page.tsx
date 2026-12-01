import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Dra. Valentina Villar | VV Villar',
  description:
    'Conheça a trajetória, a formação e os relatos de pacientes da Dra. Valentina Villar, especialista em estética facial e harmonização em João Pessoa.',
};

const numeros = [
  { valor: '+5k', rotulo: 'pacientes atendidas' },
  { valor: '5+', rotulo: 'anos de experiência' },
  { valor: '12', rotulo: 'procedimentos realizados' },
  { valor: '98%', rotulo: 'de pacientes satisfeitas' },
];

const trajetoria = [
  {
    ano: '2014',
    titulo: 'Início da graduação em Medicina',
    texto:
      'Entrou na faculdade com o sonho de unir ciência e cuidado. Foi no contato com a dermatologia que percebeu o quanto a autoestima influencia a saúde de uma pessoa.',
  },
  {
    ano: '2020',
    titulo: 'Formatura e primeiros atendimentos',
    texto:
      'Formou-se em Medicina e começou a atender em clínicas de estética de João Pessoa, aprendendo na prática a escutar cada paciente antes de indicar qualquer procedimento.',
  },
  {
    ano: '2021',
    titulo: 'Pós-graduação em Medicina Estética',
    texto:
      'Aprofundou-se em tecnologias e protocolos de rejuvenescimento facial, com foco em segurança e resultados naturais.',
  },
  {
    ano: '2022',
    titulo: 'Especialização em Harmonização Facial',
    texto:
      'Passou a se dedicar à harmonização orofacial, estudando anatomia da face, preenchedores, toxina botulínica e bioestimuladores de colágeno.',
  },
  {
    ano: '2023',
    titulo: 'Nasce a clínica VV Villar',
    texto:
      'Inaugurou a própria clínica no Shopping Manaíra, em João Pessoa, com um atendimento humanizado e planejado individualmente para cada rosto.',
  },
  {
    ano: '2026',
    titulo: '+5 mil pacientes atendidas',
    texto:
      'Hoje, a Dra. Valentina lidera uma equipe dedicada a oferecer beleza, saúde e confiança em cada detalhe, e segue se atualizando todos os anos.',
  },
];

const formacao = [
  {
    nivel: 'Graduação',
    titulo: 'Medicina',
    texto: 'Formação médica completa, base de toda a prática clínica com segurança.',
  },
  {
    nivel: 'Pós-graduação',
    titulo: 'Medicina Estética',
    texto: 'Protocolos de rejuvenescimento, qualidade da pele e tecnologias faciais.',
  },
  {
    nivel: 'Especialização',
    titulo: 'Harmonização Facial',
    texto: 'Anatomia facial aplicada, preenchedores, toxina botulínica e bioestimuladores.',
  },
  {
    nivel: 'Atualização contínua',
    titulo: 'Congressos e cursos',
    texto: 'Participação anual em congressos nacionais e cursos de técnicas avançadas.',
  },
];

const relatos = [
  {
    nome: 'Mariana S.',
    procedimento: 'Harmonização Facial',
    texto:
      'Eu tinha medo de ficar com o rosto artificial, mas a Dra. Valentina me ouviu por quase uma hora antes de indicar qualquer coisa. O resultado ficou tão natural que as pessoas só dizem que estou com cara de descansada.',
  },
  {
    nome: 'Camila R.',
    procedimento: 'Rejuvenescimento',
    texto:
      'Atendimento maravilhoso do começo ao fim. Ela explica cada etapa, tira todas as dúvidas e me deixou muito segura. Minha pele nunca esteve tão bonita.',
  },
  {
    nome: 'Juliana A.',
    procedimento: 'Qualidade da Pele',
    texto:
      'Já passei por várias clínicas e nunca me senti tão acolhida. A Dra. Valentina trata a gente como pessoa, não como número. Super recomendo!',
  },
  {
    nome: 'Beatriz L.',
    procedimento: 'Toxina Botulínica',
    texto:
      'Fui indicada por uma amiga e já voltei três vezes. É delicada, cuidadosa e não exagera em nada. Confio de olhos fechados.',
  },
];

export default function SobreDra() {
  return (
    <main className="bg-[#f5efe6] text-[#2a1a12]">
      {/* Apresentação */}
      <section className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16 px-6 lg:px-16 pt-28 lg:pt-32 pb-16">
        <div className="w-full h-[420px] lg:h-[560px] relative lg:flex-[0.8]">
          <Image
            src="/doutora-vilar.jpg"
            alt="Dra. Valentina Villar"
            fill
            priority
            className="object-cover object-top rounded-3xl"
          />
          <div className="absolute -bottom-6 -right-2 lg:-right-6 bg-white rounded-2xl px-5 py-4 shadow-lg">
            <p className="font-serif italic text-3xl text-[#b8794f]">+5k</p>
            <p className="text-xs text-[#5c4a3a] mt-1">pacientes atendidas</p>
          </div>
        </div>

        <div className="flex-[1.2]">
          <Link href="/" className="text-sm text-[#8a7460] hover:text-[#b8794f]">
            ← Voltar ao início
          </Link>

          <p className="uppercase tracking-widest text-sm text-[#8a7460] mt-8 mb-4">
            Sobre a especialista
          </p>

          <h1 className="text-4xl lg:text-5xl font-semibold leading-tight mb-6">
            Dra. <span className="font-serif italic">Valentina Villar</span>
          </h1>

          <p className="text-lg text-[#5c4a3a] max-w-xl mb-4">
            Médica, fundadora da VV Villar e especialista em estética facial e harmonização.
            Sua missão é simples: realçar o que já existe de único em cada rosto, sem exageros e
            sem perder a naturalidade.
          </p>

          <p className="text-lg text-[#5c4a3a] max-w-xl mb-8">
            Para a Dra. Valentina, cada paciente tem uma história, e o tratamento começa por
            escutá-la. Por isso, todo plano é pensado de forma individual, unindo técnica,
            tecnologia e um olhar sensível.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/#contato"
              className="bg-[#b8794f] text-white px-6 py-3 rounded-full font-medium flex items-center justify-center gap-2"
            >
              Agendar Consulta
              <span>→</span>
            </Link>
            <Link
              href="/#procedimentos"
              className="border border-[#b8794f] text-[#2a1a12] px-6 py-3 rounded-full font-medium text-center"
            >
              Ver Procedimentos
            </Link>
          </div>
        </div>
      </section>

      {/* Números */}
      <section className="px-6 lg:px-16 pb-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 border-y border-[#e8ddd0] py-10">
          {numeros.map((n) => (
            <div key={n.rotulo} className="text-center">
              <p className="font-serif italic text-4xl text-[#b8794f]">{n.valor}</p>
              <p className="text-sm text-[#5c4a3a] mt-2">{n.rotulo}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Trajetória */}
      <section className="px-6 lg:px-16 py-16">
        <p className="uppercase tracking-widest text-sm text-[#8a7460] mb-4">Trajetória</p>
        <h2 className="text-3xl lg:text-4xl font-semibold leading-tight mb-12">
          Uma história de <span className="font-serif italic">dedicação</span>
        </h2>

        <div className="max-w-3xl border-l border-[#b8794f]/40 ml-2">
          {trajetoria.map((item) => (
            <div key={item.ano} className="relative pl-8 pb-10 last:pb-0">
              <span className="absolute -left-[7px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#b8794f] border-2 border-[#f5efe6]" />
              <p className="font-serif italic text-2xl text-[#b8794f] mb-1">{item.ano}</p>
              <h3 className="text-xl font-semibold mb-2">{item.titulo}</h3>
              <p className="text-[#5c4a3a]">{item.texto}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Formação */}
      <section className="bg-[#fbf7f1] px-6 lg:px-16 py-16">
        <p className="uppercase tracking-widest text-sm text-[#8a7460] mb-4">Formação</p>
        <h2 className="text-3xl lg:text-4xl font-semibold leading-tight mb-12">
          Preparo para cuidar com <span className="font-serif italic">segurança</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {formacao.map((item) => (
            <div
              key={item.titulo}
              className="bg-white rounded-3xl p-6 border border-[#e8ddd0]"
            >
              <p className="uppercase tracking-widest text-xs text-[#b8794f] mb-3">
                {item.nivel}
              </p>
              <h3 className="font-serif text-2xl mb-3">{item.titulo}</h3>
              <p className="text-sm text-[#5c4a3a]">{item.texto}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Relatos */}
      <section className="bg-[#2a1a12] text-white px-6 lg:px-16 py-16">
        <p className="uppercase tracking-widest text-sm text-[#8a7460] mb-4">Relatos</p>
        <h2 className="text-3xl lg:text-4xl font-semibold leading-tight mb-12">
          O que dizem as <span className="font-serif italic">pacientes</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {relatos.map((r) => (
            <div
              key={r.nome}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 flex flex-col"
            >
              <p className="text-[#b8794f] tracking-widest mb-4">★★★★★</p>
              <p className="text-[#c9b8a8] leading-relaxed mb-6 flex-1">“{r.texto}”</p>
              <div>
                <p className="font-semibold">{r.nome}</p>
                <p className="text-sm text-[#8a7460]">{r.procedimento}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Chamada final */}
      <section className="px-6 lg:px-16 py-20 text-center">
        <h2 className="text-3xl lg:text-4xl font-semibold leading-tight mb-4">
          Pronta para realizar a sua <span className="font-serif italic">melhor versão?</span>
        </h2>
        <p className="text-lg text-[#5c4a3a] max-w-xl mx-auto mb-8">
          Agende uma consulta e conheça um atendimento feito sob medida para você.
        </p>
        <Link
          href="/#contato"
          className="inline-flex items-center gap-2 bg-[#b8794f] text-white px-8 py-3 rounded-full font-medium"
        >
          Agendar Consulta
          <span>→</span>
        </Link>
      </section>

    </main>
  );
}