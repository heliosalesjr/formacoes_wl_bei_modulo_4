"use client";
import { useEffect, useRef, useState } from 'react';
import { useSidebar } from '@/contexts/SidebarContext';
import Image from 'next/image';
import { titleFont } from '@/lib/fonts';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const exemplos = [
  {
    value: 'item-1',
    num: 1,
    numBg: 'bg-blue-500',
    title: 'Feira do consumo consciente',
    titleColor: 'text-blue-700 dark:text-blue-400',
    img: '/sustentabilidade.jpg',
    imgAlt: 'Mão segurando um cartão com o símbolo da reciclagem, com árvores verdes ao fundo',
    intro: <>Educadores organizaram com os estudantes uma <strong>feira</strong> com estandes temáticos sobre <strong>consumo, publicidade e sustentabilidade</strong>. Cada grupo apresentou:</>,
    bullets: [
      <>um <strong>problema pesquisado</strong> (ex: consumismo na moda),</>,
      <>os <strong>dados</strong> que levantaram,</>,
      <>e uma <strong>proposta de solução ou conscientização</strong>.</>,
    ],
    bulletColor: 'text-blue-600 dark:text-blue-400',
    bulletBg: 'bg-blue-50 dark:bg-blue-950/40 border-blue-100 dark:border-blue-800',
    reflexBg: 'bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-slate-800 dark:to-slate-800 border-blue-200 dark:border-slate-700',
    reflexTitle: 'text-indigo-800 dark:text-indigo-300',
    subBorder: 'border-indigo-100 dark:border-indigo-900',
    subTitle: 'text-indigo-700 dark:text-indigo-400',
    quoteColor: 'border-green-500',
    quoteBg: 'bg-green-50 dark:bg-green-950/30',
    subetapas: [
      {
        titulo: '1.1. Roda de conversa:',
        intro: <>Em sala de aula, os educadores conduziram uma <strong>roda de conversa</strong> com <strong>perguntas disparadoras</strong> como:</>,
        perguntas: [
          '– O que mais te surpreendeu durante a preparação da feira?',
          '– Que tipo de dúvida ou comentário os visitantes trouxeram?',
          '– Você mudou de opinião sobre algum tema após ver o estande de outro grupo?',
        ],
        nota: <>Essa roda favorece a <strong>escuta ativa</strong>, a valorização do <strong>protagonismo dos colegas</strong> e o exercício da <strong>argumentação</strong>.</>,
      },
      {
        titulo: '1.2. Produção escrita individual ou em dupla:',
        intro: <>Depois, os estudantes foram convidados a escrever um <strong>texto reflexivo</strong> com base em <strong>perguntas orientadoras</strong>, como:</>,
        perguntas: [
          '– Qual foi sua maior dificuldade e maior aprendizado nesse processo?',
          '– O que faria diferente se fosse repetir essa atividade?',
          '– De que forma essa pesquisa se conecta com sua vida cotidiana?',
        ],
        nota: <>Essa escrita pode assumir o formato de <strong>relato de experiência</strong>, <strong>carta aberta</strong> ou <strong>parágrafo reflexivo</strong>.</>,
      },
      {
        titulo: '1.3. Socialização e síntese coletiva:',
        texto: <>Após a produção individual, a turma pôde montar um <strong>painel/mural</strong> com trechos dos textos, frases de impacto ou destaques das rodas de conversa — uma etapa crucial que ajudou os estudantes a reconhecerem <strong>padrões de pensamento</strong> e fortalece a ideia de <strong>construção conjunta do conhecimento</strong>.</>,
      },
    ],
    quote: <>Criou um <strong>espaço de troca</strong> entre estudantes e visitantes que valorizou o <strong>processo de aprendizagem</strong> e incentivou a <strong>escuta ativa</strong>, a <strong>oralidade</strong> e o senso de <strong>responsabilidade coletiva</strong>.</>,
  },
  {
    value: 'item-2',
    num: 2,
    numBg: 'bg-green-500',
    title: 'Exposição de cartazes e infográficos',
    titleColor: 'text-green-700 dark:text-green-400',
    img: '/cartazes.png',
    imgAlt: 'Corredor de escola com as paredes cobertas de cartazes, mapas e trabalhos dos estudantes',
    intro: <>Algumas turmas montaram uma <strong>exposição</strong> com <strong>cartazes feitos em grupo</strong> sobre temas como:</>,
    bullets: [
      <><strong>propaganda infantil</strong>,</>,
      <><strong>diferença entre desejo e necessidade</strong>,</>,
      <><strong>impactos do endividamento</strong>.</>,
    ],
    bulletColor: 'text-green-600 dark:text-green-400',
    bulletBg: 'bg-green-50 dark:bg-green-950/40 border-green-100 dark:border-green-800',
    extraText: <>A mostra ficou <strong>aberta na escola por uma semana</strong>, e cada grupo ficou responsável por <strong>apresentar seu tema</strong> para os visitantes durante um recreio.</>,
    reflexBg: 'bg-gradient-to-r from-green-50 to-emerald-50 dark:from-slate-800 dark:to-slate-800 border-green-200 dark:border-slate-700',
    reflexTitle: 'text-emerald-800 dark:text-emerald-300',
    subBorder: 'border-emerald-100 dark:border-emerald-900',
    subTitle: 'text-emerald-700 dark:text-emerald-400',
    quoteColor: 'border-green-500',
    quoteBg: 'bg-green-50 dark:bg-green-950/30',
    subetapas: [
      {
        titulo: '2.1. Roda de conversa:',
        intro: <>As turmas participaram de uma <strong>roda de conversa</strong> mediada pelos educadores, com perguntas disparadoras como:</>,
        perguntas: [
          '– O que mais chamou sua atenção enquanto pesquisavam e montavam o cartaz?',
          '– Foi difícil explicar o tema para os colegas?',
          '– Vocês perceberam interesse ou curiosidade por parte de quem passou pela exposição?',
          '– O que fariam diferente em uma próxima vez?',
        ],
      },
      {
        titulo: '2.2. Registro escrito individual ou coletivo:',
        intro: <>Após a roda de conversa, os estudantes realizaram <strong>registros escritos</strong>. Cada turma optou por formatos diferentes, como:</>,
        perguntas: [
          '– relatos individuais sobre o que aprenderam e como se sentiram ao participar da mostra;',
          '– autoavaliações em grupo, refletindo sobre a colaboração entre os colegas;',
          '– ou textos opinativos avaliando o impacto da ação na escola.',
        ],
        nota: <>Esses registros serviram tanto como <strong>instrumento de avaliação</strong> quanto como forma de os estudantes se apropriarem do <strong>percurso vivido</strong>, reconhecendo a importância de discutir <strong>temas sociais</strong> de maneira <strong>crítica e criativa</strong> dentro da escola.</>,
      },
    ],
    quote: <>Favoreceu a <strong>organização das ideias</strong> e a <strong>comunicação visual</strong>, ao exigir que os estudantes selecionassem, sintetizassem e explicassem os conteúdos de forma <strong>acessível e coerente</strong>.</>,
  },
  {
    value: 'item-3',
    num: 3,
    numBg: 'bg-violet-500',
    title: 'Roda de conversa com a comunidade escolar',
    titleColor: 'text-violet-700 dark:text-violet-400',
    img: '/dialogo.png',
    imgAlt: 'Educador sentado na grama em roda com crianças, segurando um livro aberto, no pátio da escola',
    intro: <>Alguns educadores convidaram os <strong>familiares dos estudantes</strong> para uma <strong>roda de conversa</strong> onde cada estudante compartilhou:</>,
    bullets: [
      <>algo que <strong>aprendeu</strong>;</>,
      <>como isso <strong>mudou seus hábitos em casa</strong>;</>,
      <>o que ainda tem <strong>dúvidas</strong> sobre o tema.</>,
    ],
    bulletColor: 'text-violet-600 dark:text-violet-400',
    bulletBg: 'bg-violet-50 dark:bg-violet-950/40 border-violet-100 dark:border-violet-800',
    quoteColor: 'border-violet-500',
    quoteBg: 'bg-violet-50 dark:bg-violet-950/30',
    quote: <>Fortaleceu o <strong>vínculo entre família e escola</strong>, ao abrir espaço para <strong>diálogo, acolhimento e reflexão conjunta</strong> sobre <strong>práticas de consumo</strong> no cotidiano.</>,
  },
  {
    value: 'item-4',
    num: 4,
    numBg: 'bg-orange-500',
    title: 'Simulação de escolhas financeiras',
    titleColor: 'text-orange-700 dark:text-orange-400',
    img: '/simula.png',
    imgAlt: 'Pessoa de costas observando a vitrine de uma loja com eletrônicos e etiquetas de preço em reais',
    intro: <>Em uma escola rural, a culminância foi a realização de uma <strong>simulação prática</strong>. Cada grupo recebeu um <strong>"orçamento" fictício</strong> e precisou <strong>tomar decisões</strong> com base em uma planilha. Depois, apresentaram:</>,
    bullets: [
      <>o que escolheram <strong>priorizar</strong>;</>,
      <>em qual parte tiveram <strong>dificuldade</strong>;</>,
      <>e como <strong>equilibraram os desejos e as necessidades</strong>.</>,
    ],
    bulletColor: 'text-orange-600 dark:text-orange-400',
    bulletBg: 'bg-orange-50 dark:bg-orange-950/40 border-orange-100 dark:border-orange-800',
    reflexBg: 'bg-gradient-to-r from-orange-50 to-red-50 dark:from-slate-800 dark:to-slate-800 border-orange-200 dark:border-slate-700',
    reflexTitle: 'text-red-800 dark:text-red-300',
    subBorder: 'border-red-100 dark:border-red-900',
    subTitle: 'text-red-700 dark:text-red-400',
    quoteColor: 'border-orange-500',
    quoteBg: 'bg-orange-50 dark:bg-orange-950/30',
    subetapas: [
      {
        intro: <>Após a simulação, o educador conduziu uma <strong>roda de conversa</strong> com <strong>perguntas orientadoras</strong>:</>,
        perguntas: [
          '– Quais escolhas foram mais difíceis de tomar?',
          '– Em algum momento o grupo discordou sobre o que era mais importante? Como resolveram?',
          '– Se pudessem refazer as escolhas, mudariam alguma coisa? Por quê?',
          '– O que essa atividade nos ensinou sobre a diferença entre desejo e necessidade?',
        ],
        nota: <>A discussão permitiu que os estudantes percebessem os <strong>impactos de suas decisões</strong>, identificassem <strong>padrões de consumo</strong> e reconhecessem a importância do <strong>planejamento financeiro</strong>.</>,
      },
    ],
    quote: <>Permitiu que os estudantes <strong>colocassem em prática</strong> conhecimentos discutidos em sala, exercitando o <strong>pensamento crítico</strong> diante de <strong>situações reais de decisão</strong>.</>,
  },
];

const contentVariants = {
  open: {
    height: 'auto',
    opacity: 1,
    transition: { duration: 0.5, ease: [0.04, 0.62, 0.23, 0.98] },
  },
  closed: {
    height: 0,
    opacity: 0,
    transition: { duration: 0.35, ease: [0.04, 0.62, 0.23, 0.98] },
  },
};

const CulmExemplos = () => {
  const ref = useRef();
  const { markAsViewed } = useSidebar();
  const [openItem, setOpenItem] = useState(null);

  const toggle = (value) => setOpenItem(prev => prev === value ? null : value);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) markAsViewed('culminancia-exemplos');
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [markAsViewed]);

  return (
    <div ref={ref} id="culminancia-exemplos" className="scroll-mt-20 rounded-2xl bg-white dark:bg-slate-900 p-8 shadow-2xl space-y-8">

      <div className="text-center">
        <h2 className={`${titleFont.className} text-3xl md:text-4xl font-bold text-slate-700 dark:text-white`}>
          Exemplos práticos
        </h2>
      </div>

      <div className="w-full space-y-3">
        {exemplos.map(({ value, num, numBg, title, titleColor, img, imgAlt, intro, bullets, bulletColor, bulletBg, extraText, reflexBg, reflexTitle, subBorder, subTitle, subetapas, quoteColor, quoteBg, quote }) => {
          const isOpen = openItem === value;
          return (
            <div key={value} className="bg-white dark:bg-slate-800 rounded-xl shadow border border-slate-200 dark:border-slate-700 overflow-hidden">

              {/* Trigger */}
              <button
                onClick={() => toggle(value)}
                className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors duration-200"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-8 h-8 ${numBg} text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0`}>{num}</div>
                  <span className={`${titleFont.className} text-lg font-bold ${titleColor}`}>{title}</span>
                </div>
                <motion.div
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.35, ease: [0.04, 0.62, 0.23, 0.98] }}
                  className="flex-shrink-0 text-slate-400 dark:text-slate-500"
                >
                  <ChevronDown className="w-5 h-5" />
                </motion.div>
              </button>

              {/* Animated content */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="content"
                    initial="closed"
                    animate="open"
                    exit="closed"
                    variants={contentVariants}
                    style={{ overflow: 'hidden' }}
                  >
                    <div className="px-6 pb-6 space-y-5 pt-1">

                      <div className="relative w-full h-96 rounded-xl overflow-hidden shadow">
                        <Image src={img} alt={imgAlt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 800px" />
                      </div>

                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{intro}</p>

                      <div className={`rounded-xl p-4 border space-y-2 ${bulletBg}`}>
                        {bullets.map((b, i) => (
                          <div key={i} className="flex items-start gap-2">
                            <span className={`font-bold mt-0.5 ${bulletColor}`}>•</span>
                            <p className="text-slate-700 dark:text-slate-300">{b}</p>
                          </div>
                        ))}
                      </div>

                      {extraText && <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{extraText}</p>}

                      {subetapas && (
                        <div className={`rounded-xl border p-5 space-y-4 ${reflexBg}`}>
                          <div className="flex items-center gap-2">
                            <span className="text-xl">🔎</span>
                            <h4 className={`font-bold ${reflexTitle}`}>Etapa reflexiva posterior:</h4>
                          </div>
                          <div className="space-y-3">
                            {subetapas.map((s, i) => (
                              <div key={i} className={`bg-white dark:bg-slate-900/60 rounded-xl p-4 border ${subBorder}`}>
                                {s.titulo && <h5 className={`font-semibold mb-2 ${subTitle}`}>{s.titulo}</h5>}
                                {s.intro && <p className="text-slate-700 dark:text-slate-300 text-sm mb-2">{s.intro}</p>}
                                {s.perguntas && (
                                  <div className="space-y-1">
                                    {s.perguntas.map((p) => (
                                      <p key={p} className="text-slate-700 dark:text-slate-300 text-sm">{p}</p>
                                    ))}
                                  </div>
                                )}
                                {s.texto && <p className="text-slate-700 dark:text-slate-300 text-sm">{s.texto}</p>}
                                {s.nota && <p className="text-slate-600 dark:text-slate-400 text-sm mt-2 italic">{s.nota}</p>}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <blockquote className={`border-l-4 ${quoteColor} pl-5 italic text-slate-600 dark:text-slate-400 ${quoteBg} rounded-r-xl p-4`}>
                        <strong className="dark:text-slate-200">Ponto forte:</strong> {quote}
                      </blockquote>

                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CulmExemplos;
