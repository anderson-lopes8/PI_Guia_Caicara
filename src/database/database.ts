import { PLACEHOLDER } from '@/src/assets';
import { IMAGENS_ATRACOES } from '@/src/assets/atracoes';
import type { AtracaoComCidade, Cidade, Endereco } from '@/src/types';


const endereco = (
  rua: string,
  numero: string,
  bairro: string,
  cidade: string
): Endereco => ({ rua, numero, bairro, cidade, estado: 'SP' });

export const cidades: Cidade[] = [


  // Santos
  {
    id: 'santos',
    nome: 'Santos',
    slogan: 'Porto, orla e história',
    imagem: require('../assets/cidades/santos.png'),
    atracoes: [
      {
        id: 'santos-aquario',
        nome: 'Aquário Municipal de Santos',
        categoria: 'Cultura e Natureza',
        imagem: IMAGENS_ATRACOES['santos-aquario'],
        imagens: [
          IMAGENS_ATRACOES['santos-aquario'],
          require('../assets/atracoes/santos/imagens/aquario2.jpg'),
          require('../assets/atracoes/santos/imagens/aquario3.jpg'),
          require('../assets/atracoes/santos/imagens/aquario4.jpg'),
        ],
        endereco: endereco('Av. Bartolomeu de Gusmão', 'S/N', 'Ponta da Praia', 'Santos'),
        horarios: 'Terça a domingo, 9h às 17h (confirmar antes da visita)',
        historia:
          'Você sabia que o Aquário de Santos é o mais antigo do Brasil? Por sete décadas, o local tem cativado gerações desde 1995, ostentando orgulhosamente o título no Guinness World Record. Tradicional aquário da orla santista, dedicado à biodiversidade marinha e à educação ambiental.',
      },

      {
        id: 'santos-museu-cafe',
        nome: 'Museu do Café',
        categoria: 'História e Patrimônio',
        imagem: IMAGENS_ATRACOES['santos-museu-cafe'],
        imagens: [
          IMAGENS_ATRACOES['santos-museu-cafe'],
          require('../assets/atracoes/santos/imagens/museu-cafe2.jpg'),
          require('../assets/atracoes/santos/imagens/museu-cafe3.jpg'),
          require('../assets/atracoes/santos/imagens/museu-cafe4.jpg'),
        ],
        endereco: endereco('Rua 15 de Novembro', '95', 'Centro', 'Santos'),
        horarios: 'Terça a domingo, 10h às 17h (confirmar)',
        historia:
          'Instalado no antigo prédio da Bolsa Oficial do Café, conta a trajetória do café que impulsionou o porto.',
      },
      {
        id: 'santos-gonzaga',
        nome: 'Praia do Gonzaga',
        categoria: 'Praia',
        imagem: IMAGENS_ATRACOES['santos-gonzaga'],
        imagens: [
          IMAGENS_ATRACOES['santos-gonzaga'],
          require('../assets/atracoes/santos/imagens/gonzaga2.jpg'),
          require('../assets/atracoes/santos/imagens/gonzaga3.jpg'),
          require('../assets/atracoes/santos/imagens/gonzaga4.jpg'),
        ],
        endereco: endereco('Av. Ana Costa', 'S/N', 'Gonzaga', 'Santos'),
        horarios: 'Aberta 24 horas',
        historia:
          'Uma das praias mais movimentadas da cidade, famosa pelo calçadão e pela vida esportiva.',
        coordenadas: { latitude: -23.969759, longitude: -46.336023 },
      },
      {
        id: 'santos-emissário-submarino',
        nome: 'Emissário Submarino',
        categoria: 'Lazer',
        imagem: IMAGENS_ATRACOES['santos-emissario-submarino'],
        imagens: [
          IMAGENS_ATRACOES['santos-emissario-submarino'],
          require('../assets/atracoes/santos/imagens/emissario-submarino2.jpg'),
          require('../assets/atracoes/santos/imagens/emissario-submarino3.webp'),
          require('../assets/atracoes/santos/imagens/emissario-submarino4.jpg'),
          require('../assets/atracoes/santos/imagens/emissario-submarino5.jpg'),
        ],        
        endereco: endereco('Av. Presidente Wilson', 'S/N', 'José Menino', 'Santos'),
        horarios: 'A entrada no parque é gratuita e ele funciona 24 horas',
        historia:
          'Plataforma do parque: O parque ocupa cerca de 42,7 mil m² sobre a estrutura junto ao mar, com projeto arquitetônico assinado por Ruy Ohtake. O acesso dos visitantes é restrito às áreas públicas de lazer e contemplação, sem entrada nas estruturas técnicas de operação do emissário.\nHistória do emissário: O Emissário Submarino de Santos foi inaugurado em 1970, com o objetivo de transportar e dispersar os efluentes tratados da cidade para o mar, contribuindo para a preservação ambiental e a saúde pública. O parque é um ponto turístico que oferece vistas panorâmicas do oceano e da orla santista.',
      },
    ],
  },


  // São Vicente
  {
    id: 'sao-vicente',
    nome: 'São Vicente',
    slogan: 'Primeira vila do Brasil',
    imagem: require('../assets/cidades/sao-vicente.png'),
    atracoes: [
      {
        id: 'saovicente-porchat',
        nome: 'Ilha Porchat',
        categoria: 'Praia e Mirante',
        imagem: IMAGENS_ATRACOES['saovicente-porchat'],
        imagens: [
          IMAGENS_ATRACOES['saovicente-porchat'],
          require('../assets/atracoes/saoVicente/imagens/porchat2.jpg'),
          require('../assets/atracoes/saoVicente/imagens/porchat3.jpg'),
          require('../assets/atracoes/saoVicente/imagens/porchat4.jpg'),
        ],
        endereco: endereco('Av. Presidente Kennedy', 'S/N', 'Ilha Porchat', 'São Vicente'),
        horarios: 'Acesso livre, 24 horas',
        historia:
          'Península ligada ao continente, conhecida por praias calmas e mirantes com vista para o mar.',
      },
      {
        id: 'saovicente-centro-historico',
        nome: 'Centro Histórico de São Vicente',
        categoria: 'Patrimônio Histórico',
        imagem: IMAGENS_ATRACOES['saovicente-centro-historico'],
        imagens: [
          IMAGENS_ATRACOES['saovicente-centro-historico'],
          require('../assets/atracoes/saoVicente/imagens/centro-historico2.jpg'),
          require('../assets/atracoes/saoVicente/imagens/centro-historico3.jpg'),
          require('../assets/atracoes/saoVicente/imagens/centro-historico4.jpg'),
        ],
        endereco: endereco('Praça Barão do Rio Branco', 'S/N', 'Centro', 'São Vicente'),
        horarios: 'Acesso livre durante o dia',
        historia:
          'Fundada em 1532 por Martim Afonso de Sousa, a vila guarda casarios e marcos da colonização do litoral.',
      },
      {
        id: 'saovicente-gonzaguinha',
        nome: 'Praia do Gonzaguinha',
        categoria: 'Praia',
        imagem: IMAGENS_ATRACOES['saovicente-gonzaguinha'],
        imagens: [
          IMAGENS_ATRACOES['saovicente-gonzaguinha'],
          require('../assets/atracoes/saoVicente/imagens/gonzaguinha2.jpg'),
          require('../assets/atracoes/saoVicente/imagens/gonzaguinha3.jpg'),
          require('../assets/atracoes/saoVicente/imagens/gonzaguinha4.jpg'),
        ],
        endereco: endereco('Av. Presidente Wilson', 'S/N', 'Gonzaguinha', 'São Vicente'),
        horarios: 'Aberta 24 horas',
        historia:
          'Praia urbana de ondas moderadas, frequentada por surfistas e famílias ao longo do ano.',
      },
    ],
  },


  // Peruíbe
  {
    id: 'peruibe',
    nome: 'Peruíbe',
    slogan: 'Natureza e tranquilidade',
    imagem: require('../assets/cidades/peruibe.png'),
    atracoes: [
      {
        id: 'peruibe-guarau',
        nome: 'Praia do Guaraú',
        categoria: 'Natureza',
        imagem: IMAGENS_ATRACOES['peruibe-guarau'],
        imagens: [
          IMAGENS_ATRACOES['peruibe-guarau'],
          require('../assets/atracoes/peruibe/imagens/guarau2.jpg'),
          require('../assets/atracoes/peruibe/imagens/guarau3.jpg'),
          require('../assets/atracoes/peruibe/imagens/guarau4.jpg'),
        ],
        endereco: endereco('Estrada do Guaraú', 'S/N', 'Guaraú', 'Peruíbe'),
        horarios: 'Aberta 24 horas (estacionamentos com horário comercial)',
        historia:
          'Praia extensa e preservada, com águas tranquilas e forte presença da vegetação de restinga.',
      },
      {
        id: 'peruibe-abarebebe',
        nome: 'Ruínas do Abarebebê',
        categoria: 'Patrimônio Histórico',
        imagem: IMAGENS_ATRACOES['peruibe-abarebebe'],
        imagens: [
          IMAGENS_ATRACOES['peruibe-abarebebe'],
          require('../assets/atracoes/peruibe/imagens/abarebebe2.jpg'),
          require('../assets/atracoes/peruibe/imagens/abarebebe3.jpg'),
          require('../assets/atracoes/peruibe/imagens/abarebebe4.jpg'),
        ],
        endereco: endereco('Av. Beira-Mar', 'S/N', 'Abarebebê', 'Peruíbe'),
        horarios: 'Acesso livre',
        historia:
          'Remanescentes de antigas construções de pedra ligadas à ocupação colonial do litoral sul.',
      },
      {
        id: 'peruibe-jureia',
        nome: 'Reserva Ecológica da Juréia-Itatins',
        categoria: 'Ecoturismo',
        imagem: IMAGENS_ATRACOES['peruibe-jureia'],
        imagens: [
          IMAGENS_ATRACOES['peruibe-jureia'],
          require('../assets/atracoes/peruibe/imagens/jureia2.jpg'),
          require('../assets/atracoes/peruibe/imagens/jureia3.jpg'),
          require('../assets/atracoes/peruibe/imagens/jureia4.jpg'),
        ],
        endereco: endereco('Rodovia Pe. Manoel da Nóbrega', 'S/N', 'Centro', 'Peruíbe'),
        horarios: 'Terça a domingo, 8h às 17h (consultar agendamento)',
        historia:
          'Uma das maiores áreas preservadas de Mata Atlântica do estado, com trilhas, rios e grande biodiversidade.',
      },
    ],
  },

  // Praia Grande
  {
    id: 'praia-grande',
    nome: 'Praia Grande',
    slogan: 'Sol, mar e lazer',
    imagem: require('../assets/cidades/praia-grande.png'),
    atracoes: [
      {
        id: 'pgrande-disney',
        nome: 'Loja Oficial Disney (Litoral Plaza)',
        categoria: 'Compras e Lazer',
        imagem: IMAGENS_ATRACOES['pgrande-disney'],

        imagens: [
          IMAGENS_ATRACOES['pgrande-disney'],
          require('../assets/atracoes/praiaGrande/imagens/disney2.jpeg'),
          require('../assets/atracoes/praiaGrande/imagens/disney3.jpg'),
          require('../assets/atracoes/praiaGrande/imagens/disney4.jpg'),
        ],
        endereco: endereco('Av. Ayrton Senna da Silva', '1511', 'Xixová', 'Praia Grande'),
        horarios: 'Segunda a sábado das 10h às 22h; domingos e feriados das 12h às 21h',
        historia:
          'Localizada no Litoral Plaza Shopping, é a primeira loja licenciada da Disney na Baixada Santista, reunindo produtos oficiais de personagens clássicos, Marvel, Star Wars e Pixar em um espaço temático.',
      },
      {
        id: 'pgrande-portinho',
        nome: "Portinho - Área de Lazer Ézio Dall'Acqua",
        categoria: 'Cultura e Natureza',
        imagem: IMAGENS_ATRACOES['pgrande-portinho'],
        imagens: [
          IMAGENS_ATRACOES['pgrande-portinho'],
          require('../assets/atracoes/praiaGrande/imagens/portinho2.jpg'),
          require('../assets/atracoes/praiaGrande/imagens/portinho3.jpg'),
          require('../assets/atracoes/praiaGrande/imagens/portinho4.jpg'),
          require('../assets/atracoes/praiaGrande/imagens/portinho5.jpg'),
        ],
        endereco: endereco('Rua Paulo Sérgio Garcia', 'S/N', 'Sítio do Campo', 'Praia Grande'),
        horarios: "O Portinho (Área de Lazer Ézio Dall'Acqua), em Praia Grande, funciona todos os dias, das 7h às 18h",
        historia: 'Localizado às margens do Mar Pequeno, o Portinho é uma ampla área de lazer ecológica em Praia Grande com quiosques, playgrounds, quadras esportivas, píer para pesca e aluguel de barcos, cercado por manguezais preservados.',
      },
      {
        id: 'pgrande-serra-mar',
        nome: 'Trilha da Cachoeira do Laranjal',
        categoria: 'Cultura e Natureza', // ajuste conforme as categorias definidas no seu tipo
        imagem: IMAGENS_ATRACOES['pgrande-serra-mar'],
        imagens: [
          IMAGENS_ATRACOES['pgrande-serra-mar'],
          require('../assets/atracoes/praiaGrande/imagens/trilha2.jpg'),
          require('../assets/atracoes/praiaGrande/imagens/trilha3.jpg'),
          require('../assets/atracoes/praiaGrande/imagens/trilha4.jpg'),
          require('../assets/atracoes/praiaGrande/imagens/trilha5.jpg'),
          require('../assets/atracoes/praiaGrande/imagens/trilha6.jpg'),
          require('../assets/atracoes/praiaGrande/imagens/trilha7.jpg'),
        ],
        endereco: endereco('Estrada do Rio Branco', 'S/N', 'Sítio do Campo', 'Praia Grande'),
        horarios: 'Terça a domingo, das 8h às 17h (visitas mediante agendamento)',
        historia:
          "Criação do parque: O Núcleo Itutinga-Pilões foi criado em 1977 pela incorporação de antigas reservas estaduais (Serra do Mar, Rio Branco-Cubatão e São Vicente) ao Parque Estadual da Serra do Mar, com cerca de 43,8 mil hectares na região.\nOrigem do nome do núcleo: \"Itutinga-Pilões\" mistura termos do tupi-guarani (i = água, tu = barulho, tinga = branco) e do grego (pylon = portal), significando algo como \"portal da água branca rumorejante\" por causa das quedas d'água da serra.",
      },
    ],
  },


  // Mongaguá
  {
    id: 'mongagua',
    nome: 'Mongaguá',
    slogan: 'Mar e Mata Atlântica',
    imagem: require('../assets/cidades/mongagua.png'),
    atracoes: [
      {
        id: 'mongagua-praia-central',
        nome: 'Praia Central de Mongaguá',
        categoria: 'Praia',
        imagem: IMAGENS_ATRACOES['mongagua-praia-central'],
        imagens: [
          IMAGENS_ATRACOES['mongagua-praia-central'],
          require('../assets/atracoes/mongagua/imagens/praia-central-2.jpg'),
          require('../assets/atracoes/mongagua/imagens/praia-central-3.jpg'),
          require('../assets/atracoes/mongagua/imagens/praia-central-4.jpg'),
          require('../assets/atracoes/mongagua/imagens/praia-central-5.jpg'),
        ],

        endereco: endereco('Av. Presidente Kennedy', 'S/N', 'Centro', 'Mongaguá'),
        horarios: 'Aberta 24 horas',
        historia: 'Raízes indígenas e coloniais: A região era ocupada por povos Tupi-Guarani que deram origem ao nome Mongaguá (associado às águas da área e à proximidade com a Serra do Mar) e serviu de passagem e descanso no litoral paulista desde o período colonial.\nEmancipação e fase balneária: Após se tornar distrito e alcançar a emancipação político-administrativa em 1959 (desmembrando-se de Itanhaém), Mongaguá consolidou sua vocação turística — recebendo o status de estância balneária em 1977 — e a orla central passou a concentrar serviços, moradias e movimento turístico. '
      },
      {
        id: 'mongagua-monumento-sao-pedro',
        nome: 'Monumento São Pedro',
        categoria: 'História e Patrimônio', // ajuste conforme as categorias definidas no seu projeto
        imagem: IMAGENS_ATRACOES['mongagua-monumento-sao-pedro'],
        imagens: [
          IMAGENS_ATRACOES['mongagua-monumento-sao-pedro'],
          require('../assets/atracoes/mongagua/imagens/sao-pedro2.jpg'),
          require('../assets/atracoes/mongagua/imagens/sao-pedro3.webp'),
        ],
        endereco: endereco('Av. Governador Mário Covas Júnior', 'S/N', 'Centro', 'Mongaguá'),
        horarios: 'Acesso livre 24 horas',
        historia: 'Criação (1998): A obra foi encomendada ao artista internacional Manolo Saez, natural de Abrantes, Portugal, conhecido por esculturas espalhadas por vários continentes\n.Localização: Fica na Praça de Eventos Dudu Samba, na área central de Mongaguá.\n• Restauração (2021): Passou por restauração entregue em dezembro de 2021, dentro das comemorações do aniversário do município (7 de dezembro), recebendo iluminação em LED com troca de cores controlada por celular. Você pode conferir mais detalhes sobre a obra em Cidade e Cultura - Monumento São Pedro Pescador.'

      },
      {
        id: 'mongagua-trilhas',
        nome: 'Trilhas de Mongaguá',
        categoria: 'Lazer e Natureza',
        imagem: IMAGENS_ATRACOES['mongagua-trilhas'],
        imagens: [
          IMAGENS_ATRACOES['mongagua-trilhas'],
          require('../assets/atracoes/mongagua/imagens/trilha2.jpg'),
          require('../assets/atracoes/mongagua/imagens/trilha3.jpg'),
          require('../assets/atracoes/mongagua/imagens/trilha4.jpg'),

        ],
        endereco: endereco('Av. Governador Mário Covas Júnior', 'S/N', 'Agenor de Campos', 'Mongaguá'),
        horarios: 'Todos os dias, 24 horas',
        historia: 'A Plataforma de Pesca Amadora de Mongaguá é a maior estrutura de pesca em concreto armado da América Latina e uma das maiores do mundo, inaugurada em 1977 cerca de 400 metros mar adentro e forma um "T" com 86 metros para cada lado, apoiada por mais de 100 colunas.\nRessacas e interdição: A partir de 2000, fortes ressacas danificaram partes da estrutura, muretas e extremidades do "T". Após obras parciais e interdição, o espaço passou por reformas e voltou à visitação após anos fechado (reaberto por volta de 2011)',
      },
    ],
  },

  // Itanhaém
  {
    id: 'itanhaem',
    nome: 'Itanhaém',
    slogan: 'Berço histórico do litoral sul',
    imagem: require('../assets/cidades/itanhaem.png'),
    atracoes: [
      {
        id: 'itanhaem-matriz',
        nome: 'Igreja Matriz de Nossa Senhora da Conceição',
        categoria: 'Patrimônio Histórico',
        imagem: IMAGENS_ATRACOES['itanhaem-matriz'],
        endereco: endereco('Praça Narciso de Andrade', 'S/N', 'Centro', 'Itanhaém'),
        horarios: 'Visitação diurna (confirmar horários de missa)',
        historia:
          'Uma das igrejas mais antigas do litoral paulista, marco da fundação da vila no período colonial.',
      },
      {
        id: 'itanhaem-sonho',
        nome: 'Praia do Sonho',
        categoria: 'Praia',
        imagem: IMAGENS_ATRACOES['itanhaem-sonho'],
        endereco: endereco('Av. Beira-Mar', 'S/N', 'Sonho', 'Itanhaém'),
        horarios: 'Aberta 24 horas',
        historia:
          'Praia de mar calmo, com faixa de areia extensa e acesso a restaurantes de frutos do mar.',
      },
      {
        id: 'itanhaem-rio',
        nome: 'Passeio pelo Rio Itanhaém',
        categoria: 'Passeio e Pesca',
        imagem: IMAGENS_ATRACOES['itanhaem-rio'],
        endereco: endereco('Av. Marginal', 'S/N', 'Centro', 'Itanhaém'),
        horarios: 'Diariamente, conforme disponibilidade dos barqueiros',
        historia:
          'Passeios de barco pelo rio que corta a cidade, uma forma tradicional de conhecer a vida ribeirinha.',
      },
    ],
  },

  // Guarujá
  {
    id: 'guaruja',
    nome: 'Guarujá',
    slogan: 'A pérola do litoral',
    imagem: require('../assets/cidades/guaruja.png'),
    atracoes: [
      {
        id: 'guaruja-enseada',
        nome: 'Praia da Enseada',
        categoria: 'Praia e Gastronomia',
        imagem: IMAGENS_ATRACOES['guaruja-enseada'],
        imagens: [
          IMAGENS_ATRACOES['guaruja-enseada'],
          require('../assets/atracoes/guaruja/imagens/enseada2.jpg'),
          require('../assets/atracoes/guaruja/imagens/enseada3.jpg'),
          require('../assets/atracoes/guaruja/imagens/enseada4.jpg'),
          require('../assets/atracoes/guaruja/imagens/enseada5.jpg'),
          require('../assets/atracoes/guaruja/imagens/enseada6.jpg'),
          require('../assets/atracoes/guaruja/imagens/enseada7.jpg'),
        ],
        endereco: endereco('Av. Dom Pedro I', 'S/N', 'Enseada', 'Guarujá'),
        horarios: 'Aberta 24 horas',
        historia:
          'Situado na Ilha de Santo Amaro, no litoral paulista, Guarujá passou de uma área estratégica de defesa e pesca para um dos polos turísticos e portuários mais relevantes do estado de São Paulo. Uma das praias mais conhecidas da ilha, com prédios de frente para o mar e forte vida gastronômica.',
      },
      {
        id: 'guaruja-forte-andradas',
        nome: 'Forte dos Andradas',
        categoria: 'História e arquitetura',
        imagem: IMAGENS_ATRACOES['guaruja-forte-andradas'],
        imagens: [
          IMAGENS_ATRACOES['guaruja-forte-andradas'],
          require('../assets/atracoes/guaruja/imagens/ForteAndradas2.jpg'),
          require('../assets/atracoes/guaruja/imagens/ForteAndradas3.jpg'),
          require('../assets/atracoes/guaruja/imagens/ForteAndradas4.jpg'),
        ],
        endereco: endereco('Rua Marechal Emílio Mallet', 'nº 1.000 (antiga Rua Horácio Guedes Barreiros, s/n)', 'Jardim Guaiuba', 'Guarujá - SP'),
        horarios: 'Visitação diurna (visitas guiadas gratuitas mediante agendamento prévio.)',
        historia: 'O Forte dos Andradas é um complexo militar ativo e área de preservação de Mata Atlântica no Morro do Monduba, entre os bairros Jardim Guaiuba e Tombo, em Guarujá - SP. Inaugurado em 1942 durante a Segunda Guerra Mundial, abriga o Comando de Defesa Antiaérea do Exército e oferece visitas guiadas gratuitas mediante agendamento prévio',
      },
      {
        id: 'guaruja-fortaleza-santo-amaro',
        nome: 'Fortaleza de Santo Amaro da Barra Grande',
        categoria: 'História e Patrimônio',
        imagem: IMAGENS_ATRACOES['guaruja-fortaleza-santo-amaro'],
        imagens: [
          IMAGENS_ATRACOES['guaruja-fortaleza-santo-amaro'],
          require('../assets/atracoes/guaruja/imagens/FortalezaSantoAmaro2.jpg'),
          require('../assets/atracoes/guaruja/imagens/FortalezaSantoAmaro3.jpg'),
          require('../assets/atracoes/guaruja/imagens/FortalezaSantoAmaro4.jpg'),
        ],
        endereco: endereco('Rua Messías Borges', '380', 'Santa Cruz dos Navegantes', 'Guarujá'),
        horarios: 'Terça a domingo, das 9h às 17h',
        historia:
          'Construída no século XVI durante o período da União Ibérica para defender o canal de acesso ao Porto de Santos, a fortaleza preserva muralhas de pedra, canhões históricos, capela e vista privilegiada para a baía. ' +
          'Tombamento e museu: Foi tombada pelo IPHAN (1964) e pelo CONDEPHAAT, e reaberta em 21 de abril de 1997 como o Museu Histórico da Fortaleza de Santo Amaro da Barra Grande, preservando a memória militar e cultural da região.',          
      },
    ],
  },

  // Cubatão
  {
    id: 'cubatao',
    nome: 'Cubatão',
    slogan: 'Serra, história e indústria',
    imagem: require('../assets/cidades/cubatao.png'),
    atracoes: [
      {
        id: 'cubatao-caminho-do-mar',
        nome: 'Caminho do Mar',
        categoria: 'Natureza e História',
        imagem: IMAGENS_ATRACOES['cubatao-caminho-do-mar'],
        imagens: [
          IMAGENS_ATRACOES['cubatao-caminho-do-mar'],
          require('../assets/atracoes/cubatao/imagens/parqueCaminhoMar2.jpg'),
          require('../assets/atracoes/cubatao/imagens/parqueCaminhoMar3.jpg'),
          require('../assets/atracoes/cubatao/imagens/parqueCaminhoMar4.jpg'),
        ],
        endereco: endereco('Estrada Caminho do Mar', 'S/N', 'Alto da Serra', 'Cubatão'),
        horarios: 'Diariamente, sujeito a restrições em dias de chuva',
        historia:
          'A história do Caminho do Mar (também conhecido como Estrada Velha de Santos ou SP-148) começa muito antes do asfalto e do concreto, ligando o litoral paulista ao planalto pela Serra do Mar a partir de Cubatão.\nTrilhas dos povos originários: Antes da chegada dos europeus, os indígenas — como os Tupiniquins — já usavam trilhas pela serra para subir e descer entre o litoral e o planalto',
      },
      {
        id: 'cubatao-usina-henry-borden',
        nome: 'Usina Henry Borden',
        categoria: 'Patrimônio Industrial',
        imagem: IMAGENS_ATRACOES['cubatao-usina-henry-borden'],
        imagens: [
          IMAGENS_ATRACOES['cubatao-usina-henry-borden'],
          require('../assets/atracoes/cubatao/imagens/usinaHenryBorden2.jpg'),
          require('../assets/atracoes/cubatao/imagens/usinaHenryBorden3.jpg'),
          require('../assets/atracoes/cubatao/imagens/usinaHenryBorden4.jpg'),
          require('../assets/atracoes/cubatao/imagens/usinaHenryBorden5.jpg'),
        ],
        endereco: endereco('Rua Henry Borden', 'S/N', 'Centro', 'Cubatão'),
        horarios: 'Visitação mediante agendamento (confirmar)',
        historia:
          'A Usina Hidrelétrica Henry Borden, inaugurada em 10 de outubro de 1926 no sopé da Serra do Mar em Cubatão, completou 100 anos e foi decisiva para o crescimento industrial e urbano de São Paulo.\n Projetada pela antiga Light sob liderança do engenheiro norte-americano Asa White Billings para vencer uma crise de energia no Planalto Paulista. A primeira unidade entrou em operação em 1926, e a etapa inicial externa seguiu sendo ampliada até 1950, com a construção de uma segunda unidade. A usina foi responsável por fornecer energia elétrica para a região e impulsionar o desenvolvimento industrial, incluindo a instalação de indústrias e fábricas na cidade de Cubatão.',
      },
      {
        id: 'cubatao-parque-serra',
        nome: 'Parque Estadual Serra do Mar',
        categoria: 'Ecoturismo',
        imagem: IMAGENS_ATRACOES['cubatao-parque-serra'],
        imagens: [
          IMAGENS_ATRACOES['cubatao-parque-serra'],
          require('../assets/atracoes/cubatao/imagens/parque-estadual-da-serra2.jpg'),
          require('../assets/atracoes/cubatao/imagens/parque-estadual-da-serra3.jpg'),
          require('../assets/atracoes/cubatao/imagens/parque-estadual-da-serra4.webp'),
          require('../assets/atracoes/cubatao/imagens/parque-estadual-da-serra5.jpg'),
        ],
        endereco: endereco('Estrada do Caminho do Mar', 'S/N', 'Alto da Serra', 'Cubatão'),
        horarios: 'Terça a domingo, 8h às 17h (confirmar)',
        historia:
          'O Parque Estadual da Serra do Mar foi criado em 31 de agosto de 1977 para proteger a maior área contínua de Mata Atlântica do Brasil, reunindo séculos de história — desde rotas indígenas e caminhos coloniais até a preservação ambiental moderna.\nO parque oferece trilhas, cachoeiras, mirantes e áreas de educação ambiental, sendo um refúgio para a biodiversidade e um espaço de lazer e aprendizado para visitantes de todas as idades.',
      },
    ],
  },

  // Bertioga
  {
    id: 'bertioga',
    nome: 'Bertioga',
    slogan: 'Entre o mar e a Mata Atlântica',
    imagem: require('../assets/cidades/bertioga.png'),
    atracoes: [
      {
        id: 'bertioga-forte-sao-joao',
        nome: 'Fortaleza de São João',
        categoria: 'Patrimônio Histórico',
        imagem: IMAGENS_ATRACOES['bertioga-forte-sao-joao'],
        imagens: [
          IMAGENS_ATRACOES['bertioga-forte-sao-joao'],
          require('../assets/atracoes/bertioga/imagens/forteSaoJoao2.jpg'),
          require('../assets/atracoes/bertioga/imagens/forteSaoJoao3.jpg'),
          require('../assets/atracoes/bertioga/imagens/forteSaoJoao4.jpg'),
          require('../assets/atracoes/bertioga/imagens/forteSaoJoao5.jpg'),
        ],
        endereco: endereco('Rua Forte São João', 'S/N', 'Centro', 'Bertioga'),
        horarios: 'Terça a domingo, 9h às 17h (confirmar)',
        historia:
          'Construída no século XVI para proteger a entrada do canal de Bertioga, é uma das fortificações mais antigas do país.',
      },
      {
        id: 'bertioga-boraceia',
        nome: 'Praia de Boraceia',
        categoria: 'Praia',
        imagem: IMAGENS_ATRACOES['bertioga-boraceia'],
        imagens: [
          IMAGENS_ATRACOES['bertioga-boraceia'],
          require('../assets/atracoes/bertioga/imagens/praia-boraceia2.jpg'),
          require('../assets/atracoes/bertioga/imagens/praia-boraceia3.jpg'),
          require('../assets/atracoes/bertioga/imagens/praia-boraceia4.jpg'),
          require('../assets/atracoes/bertioga/imagens/praia-boraceia5.jpg'),
        ],
        endereco: endereco('Estrada de Boraceia', 'S/N', 'Boraceia', 'Bertioga'),
        horarios: 'Aberta 24 horas',
        historia:
          'A Praia de Boraceia fica na divisa entre Bertioga e São Sebastião, no litoral de São Paulo, e se destaca pela ocupação indígena guarani, pela vegetação de restinga preservada e por marcar a transição entre a Baixada Santista e o Litoral Norte\n• Loteamentos e veraneio: A partir da segunda metade do século XX, surgiram loteamentos e condomínios — como o Balneário Mogiano (anos 1950) e o Morada da Praia (anos 1960) — que impulsionaram as casas de veraneio e o turismo.\n• Crescimento recente: O bairro teve forte expansão populacional a partir da década de 1990, mantendo trechos mais urbanos e estruturados no lado de Bertioga e uma faixa mais rústica e reservada no lado de São Sebastião',
      },
      {
        id: 'bertioga-sesc',
        nome: 'Sesc Bertioga',
        categoria: 'Cultura e Lazer',
        imagem: IMAGENS_ATRACOES['bertioga-sesc'],
        imagens: [
          IMAGENS_ATRACOES['bertioga-sesc'],
          require('../assets/atracoes/bertioga/imagens/sesc-bertioga2.jpg'),
          require('../assets/atracoes/bertioga/imagens/sesc-bertioga3.jpg'),
          require('../assets/atracoes/bertioga/imagens/sesc-bertioga4.jpg')
        ],
        endereco: endereco('Rua Pastor Djalma da Silva Coimbra', '20', 'Jardim Rio da Praia', 'Bertioga'),
        horarios: 'Terça a domingo, das 8h às 18h (programação cultural conforme agenda)',
        historia:
          'Inaugurado em 30 de outubro de 1948, o Sesc Bertioga começou como a Colônia de Férias Ruy Fonseca e se tornou o marco inicial do turismo social no Brasil, ampliando o acesso ao lazer e ao descanso para os trabalhadores e suas famílias.\nPioneirismo (1948): Projetado pelo engenheiro Prestes Maia, abriu com 28 casas pré-fabricadas para cerca de 200 hóspedes, logo após a consolidação do direito às férias remuneradas na CLT de 1943\nNatureza e convivência: Situado em uma área cercada pela Mata Atlântica e pela Serra do Mar, alia lazer, educação, esporte, cultura e preservação ambiental..',
      },
    ],
  },
];


// Junta a foto real (se existir no mapa) ou usa o placeholder
export const todasAtracoes: AtracaoComCidade[] = cidades.flatMap((cidade) =>
  cidade.atracoes.map((atracao) => ({
    ...atracao,
    imagem: IMAGENS_ATRACOES[atracao.id] ?? PLACEHOLDER,
    cidadeId: cidade.id,
    cidadeNome: cidade.nome,
  }))
);

const normalizar = (texto: string = ''): string =>
  texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

export const getCidadeById = (id: string): Cidade | undefined =>
  cidades.find((c) => c.id === id);

export const getAtracaoById = (id: string): AtracaoComCidade | undefined =>
  todasAtracoes.find((a) => a.id === id);

export const buscarCidades = (termo: string): Cidade[] => {
  const t = normalizar(termo);
  if (!t) return cidades;
  return cidades.filter(
    (c) => normalizar(c.nome).includes(t) || normalizar(c.slogan).includes(t)
  );
};

export const buscarAtracoes = (termo: string): AtracaoComCidade[] => {
  const t = normalizar(termo);
  if (!t) return [];
  return todasAtracoes.filter(
    (a) =>
      normalizar(a.nome).includes(t) ||
      normalizar(a.categoria).includes(t) ||
      normalizar(a.cidadeNome).includes(t)
  );
};

