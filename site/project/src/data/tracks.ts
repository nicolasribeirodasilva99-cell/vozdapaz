export type Track = {
  id: number;
  titulo: string;
  versiculo: string;
  referencia: string;
  duracao: string;
  categoria: 'dormir' | 'ansiedade' | 'dia';
  /** Cole aqui a URL do arquivo MP3 da oração. Enquanto estiver vazio (''), o app usa a voz do navegador. */
  mp3: string;
  texto: string[];
};

/**
 * =====================================================================
 *  COMO ADICIONAR OS ARQUIVOS MP3
 *  1. Coloque a pasta audios/ (1.mp3 a 15.mp3) dentro de public/.
 *  2. Os caminhos abaixo já apontam para /audios/1.mp3 até /audios/15.mp3.
 *  3. Enquanto `mp3` for '', o app lê a oração com a voz do navegador.
 * =====================================================================
 */
export const TRACKS: Track[] = [
  {
    id: 1,
    titulo: 'Oração para Entregar a Ansiedade',
    versiculo: 'Lançai sobre ele toda a vossa ansiedade, porque ele tem cuidado de vós.',
    referencia: '1 Pedro 5:7',
    duracao: '3 min',
    categoria: 'ansiedade',
    mp3: '/audios/1.mp3',
    texto: [
      'Senhor, aqui estou diante de Ti com o coração acelerado e a mente cansada. Eu escolho, neste momento, entregar em Tuas mãos tudo aquilo que não consigo controlar.',
      'Tua Palavra diz que lançamos sobre Ti toda a nossa ansiedade porque Tu tens cuidado de mim. Então eu lanço. Eu solto. Eu deixo de carregar o que já é Teu.',
      'Cuida da minha noite, acalma os meus pensamentos e me ensina a descansar na certeza de que Tu estás no controle.',
      'Amém.',
    ],
  },
  {
    id: 2,
    titulo: 'Oração para Dormir em Paz',
    versiculo: 'Deixo-vos a paz, a minha paz vos dou. Não se turbe o vosso coração.',
    referencia: 'João 14:27',
    duracao: '4 min',
    categoria: 'dormir',
    mp3: '/audios/2.mp3',
    texto: [
      'Pai, o dia chegou ao fim. O que fiz ficou feito, o que não fiz está nas Tuas mãos. Eu fecharei os meus olhos confiando em Ti.',
      'A paz que vens de Ti é diferente de toda paz do mundo: ela guarda o coração e acalma a mente. Cobre o meu sono com essa paz agora.',
      'Que o silêncio da noite me lembre do Teu cuidado. Que cada respiração seja uma entrega, e cada instante de descanso, um abraço Tuo.',
      'Amém.',
    ],
  },
  {
    id: 3,
    titulo: 'Oração contra o Medo da Noite',
    versiculo: 'Não temerás espanto noturno, nem seta que voe de dia.',
    referencia: 'Salmo 91:5',
    duracao: '3 min',
    categoria: 'dormir',
    mp3: '/audios/3.mp3',
    texto: [
      'Senhor, quando a noite se fecha em volta de mim, o medo procura espaço na minha mente. Mas Tu habitas o esconderijo do Altíssimo, e eu me abrigo em Ti.',
      'Nenhum espanto noturno, nenhuma sombra, nenhuma preocupação terá a última palavra sobre a minha noite, porque o meu descanso está em Tuas mãos.',
      'Eu durmo e acordo, porque Tu me sustentas.',
      'Amém.',
    ],
  },
  {
    id: 4,
    titulo: 'Oração para Calmar a Mente',
    versiculo: 'Conservarás em paz aquele que tem a mente firme em Ti.',
    referencia: 'Isaías 26:3',
    duracao: '4 min',
    categoria: 'ansiedade',
    mp3: '/audios/4.mp3',
    texto: [
      'Deus, a minha mente acelera e multiplica pensamentos. Cala, agora, todo tumulto dentro de mim.',
      'Ajuda-me a fixar os meus pensamentos em Ti, naquilo que é verdadeiro e traz descanso. Toma o lugar de toda preocupação.',
      'Que a Tua paz, que excede todo entendimento, guarde o meu coração e os meus pensamentos neste instante.',
      'Amém.',
    ],
  },
  {
    id: 5,
    titulo: 'Oração para Começar o Dia com Deus',
    versiculo: 'De manhã, ouve-me, Senhor! De manhã apresento a Ti a minha oração.',
    referencia: 'Salmo 5:3',
    duracao: '3 min',
    categoria: 'dia',
    mp3: '/audios/5.mp3',
    texto: [
      'Senhor, o sol nasceu e a Tua misericórdia se renovou para este dia. Antes de qualquer compromisso, venho primeiro a Ti.',
      'Dirige os meus passos, os meus planos e as minhas palavras. Que tudo o que eu fizer hoje Te agrade e faça o bem ao próximo.',
      'Eu entrego este dia nas Tuas mãos, porque sei que já caminhaste à minha frente.',
      'Amém.',
    ],
  },
  {
    id: 6,
    titulo: 'Oração em Tempo de Crise',
    versiculo: 'Ouvi-me no dia da angústia; clamarei e Tu me responderás.',
    referencia: 'Salmo 20:1',
    duracao: '4 min',
    categoria: 'ansiedade',
    mp3: '/audios/6.mp3',
    texto: [
      'Deus do meu socorro, neste momento de angústia, eu clamo a Ti. A pressão aperta, mas a minha esperança está em Ti.',
      'Respira comigo, minha alma. O Senhor está perto dos que têm o coração quebrantado. Ele não desvia o rosto de quem O busca.',
      'Segura em mim, Senhor. Sustenta o meu corpo tremendo, os meus pensamentos confusos. Tu és o meu refúgio seguro.',
      'Amém.',
    ],
  },
  {
    id: 7,
    titulo: 'Oração de Gratidão ao Acordar',
    versiculo: 'Este é o dia que fez o Senhor; alegremo-nos e nele exultemos.',
    referencia: 'Salmo 118:24',
    duracao: '3 min',
    categoria: 'dia',
    mp3: '/audios/7.mp3',
    texto: [
      'Pai, obrigado pela noite que passou e pelo novo dia que começa. Obrigado pelo ar que respiro, pela força do meu corpo, pelas pessoas que amo.',
      'Ensina-me a enxergar as pequenas graças de hoje: um café, um sorriso, um recomeço. A gratidão expande o meu coração.',
      'Que eu viva hoje com alegria e reconhecimento.',
      'Amém.',
    ],
  },
  {
    id: 8,
    titulo: 'Oração para o Sono Tranquilo',
    versiculo: 'Poderosa mão do Senhor me protege; em paz me deito e logo adormeço.',
    referencia: 'Salmo 4:8',
    duracao: '4 min',
    categoria: 'dormir',
    mp3: '/audios/8.mp3',
    texto: [
      'Senhor, em paz me deito e logo adormeço, porque só Tu me fazes habitar em segurança.',
      'Relaxa os meus ombros, desacelera o meu coração e apaga da minha mente tudo o que me perturba.',
      'A Tua mão poderosa me protege durante toda a noite. Eu posso soltar o meu corpo e entregar o meu sono a Ti.',
      'Amém.',
    ],
  },
  {
    id: 9,
    titulo: 'Oração para Aceitar o que não Posso Controlar',
    versiculo: 'Confia no Senhor de todo o teu coração e não te estribes no teu próprio entendimento.',
    referencia: 'Provérbios 3:5',
    duracao: '4 min',
    categoria: 'ansiedade',
    mp3: '/audios/9.mp3',
    texto: [
      'Pai, reconheço que quero controlar tudo: as pessoas, os prazos, o futuro. Mas hoje eu escolho confiar em Ti mais do que no meu próprio entendimento.',
      'O que está fora do meu alcance está dentro do Teu cuidado. O que eu não vejo, Tu vês. O que eu não sei, Tu já sabes.',
      'Dá-me a serenidade de aceitar, a coragem de agir onde devo e a fé de descansar no resto.',
      'Amém.',
    ],
  },
  {
    id: 10,
    titulo: 'Oração para Abrir o Dia com Gratidão e Fé',
    versiculo: 'Os Teus favores se renovam a cada manhã; grande é a Tua fidelidade.',
    referencia: 'Lamentações 3:23',
    duracao: '3 min',
    categoria: 'dia',
    mp3: '/audios/10.mp3',
    texto: [
      'Senhor, a Tua fidelidade me alcança a cada manhã. Este novo dia é presente Tuo, não fruto do meu esforço.',
      'Renova em mim a esperança. O que ficou para trás fica para trás; diante de mim, abres caminho novo.',
      'Que a minha fé seja maior que o meu medo e a minha gratidão maior que a minha reclamação.',
      'Amém.',
    ],
  },
  {
    id: 11,
    titulo: 'Oração para Livrar-se de Pensamentos Negativos',
    versiculo: 'Trazendo todo pensamento cativo à obediência de Cristo.',
    referencia: '2 Coríntios 10:5',
    duracao: '4 min',
    categoria: 'ansiedade',
    mp3: '/audios/11.mp3',
    texto: [
      'Deus, os meus pensamentos se voltam contra mim: acusações, medos, cenários que ainda não aconteceram.',
      'Hoje eu peço a Tua ajuda para tomar cada pensamento e entregá-lo a Ti. Renova a minha mente com a Tua verdade.',
      'Onde houver mentira, traz a verdade. Onde houver desespero, traz esperança. Onde houver medo, traz Tua paz.',
      'Amém.',
    ],
  },
  {
    id: 12,
    titulo: 'Oração para Proteção durante a Noite',
    versiculo: 'O Senhor é quem te guarda; não dormitará nem dormirá o guardião de Israel.',
    referencia: 'Salmo 121:4',
    duracao: '3 min',
    categoria: 'dormir',
    mp3: '/audios/12.mp3',
    texto: [
      'Guardião de Israel, Tu não dormes nem adormeces. Enquanto eu durmo, Tu vela por mim e pelos meus.',
      'Cobre a minha casa, a minha família, a minha saúde e o meu coração durante toda a noite.',
      'Eu durmo tranquilo, sabendo que a vigília é Tua e o descanso é meu.',
      'Amém.',
    ],
  },
  {
    id: 13,
    titulo: 'Oração para Dias Difíceis',
    versiculo: 'A Sua compassão não acaba; as Suas misericórdias se renovam a cada manhã.',
    referencia: 'Lamentações 3:22-23',
    duracao: '4 min',
    categoria: 'dia',
    mp3: '/audios/13.mp3',
    texto: [
      'Senhor, hoje pode ser um dia difícil. Não sei o que virá, mas sei quem me sustenta.',
      'A Tua compaixão por mim não tem fim. As Tuas misericórdias chegam renovas a cada manhã, e hoje não será diferente.',
      'Dá-me força para o necessário e descanso para o que não depende de mim.',
      'Amém.',
    ],
  },
  {
    id: 14,
    titulo: 'Oração para Silenciar o Coração',
    versiculo: 'Aquietai-vos e sabei que Eu sou Deus.',
    referencia: 'Salmo 46:10',
    duracao: '4 min',
    categoria: 'dormir',
    mp3: '/audios/14.mp3',
    texto: [
      'Deus, aquieta o meu coração. Cala a pressa, as demandas e o barulho dentro de mim.',
      'Neste silêncio, eu quero saber que Tu és Deus e que o mundo continua firme nas Tuas mãos.',
      'Que este momento de quietude se estenda pela minha noite, e que eu desperte renovado.',
      'Amém.',
    ],
  },
  {
    id: 15,
    titulo: 'Oração de Entrega Final do Dia',
    versiculo: 'Lançai a vossa ansiedade sobre Ele, porque Ele cuida de vós.',
    referencia: '1 Pedro 5:7',
    duracao: '5 min',
    categoria: 'dormir',
    mp3: '/audios/15.mp3',
    texto: [
      'Senhor, o dia chegou ao fim. Entrego a Ti tudo o que vivi: as alegrias que recebi com gratidão e as dores que ainda machucam.',
      'Nada do que aconteceu escapa ao Teu cuidado. Perdoa as minhas falhas, cura as minhas feridas e prepara-me para um novo amanhã.',
      'Descanso agora em Ti, meu bom Deus. Que a Tua paz me acompanhe até o amanhecer.',
      'Amém.',
    ],
  },
];
