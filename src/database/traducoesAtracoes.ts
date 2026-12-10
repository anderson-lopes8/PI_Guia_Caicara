export type IdiomaApp = 'pt' | 'en' | 'es';

export interface TraducaoAtracao {
  nome?: { en: string; es: string };
  horarios?: { en: string; es: string };
  historia?: { en: string; es: string };
}

export const CATEGORIAS_TRADUCOES: Record<string, { en: string; es: string }> = {
  'cultura e natureza': {
    en: 'Culture and Nature',
    es: 'Cultura y Naturaleza',
  },
  'historia e patrimonio': {
    en: 'History and Heritage',
    es: 'Historia y Patrimonio',
  },
  praia: {
    en: 'Beach',
    es: 'Playa',
  },
  'praia e mirante': {
    en: 'Beach and Viewpoint',
    es: 'Playa y Mirador',
  },
  'patrimonio historico': {
    en: 'Historical Heritage',
    es: 'Patrimonio Histórico',
  },
  'natureza e praia': {
    en: 'Nature and Beach',
    es: 'Naturaleza y Playa',
  },
  ecoturismo: {
    en: 'Ecotourism',
    es: 'Ecoturismo',
  },
  'compras e lazer': {
    en: 'Shopping and Leisure',
    es: 'Compras y Ocio',
  },
  'lazer e pesca': {
    en: 'Leisure and Fishing',
    es: 'Ocio y Pesca',
  },
  'passeio e pesca': {
    en: 'Boat Tour and Fishing',
    es: 'Paseo y Pesca',
  },
  'praia e gastronomia': {
    en: 'Beach and Dining',
    es: 'Playa y Gastronomía',
  },
  'natureza e historia': {
    en: 'Nature and History',
    es: 'Naturaleza e Historia',
  },
  'patrimonio industrial': {
    en: 'Industrial Heritage',
    es: 'Patrimonio Industrial',
  },
  'cultura e lazer': {
    en: 'Culture and Leisure',
    es: 'Cultura y Ocio',
  },
};

export const ATRACOES_TRADUCOES: Record<string, TraducaoAtracao> = {
  // Santos
  'santos-aquario': {
    nome: {
      en: 'Municipal Aquarium of Santos',
      es: 'Acuario Municipal de Santos',
    },
    horarios: {
      en: 'Tuesday to Sunday, 9am to 5pm (confirm before visiting)',
      es: 'Martes a domingo, 9h a 17h (confirmar antes de visitar)',
    },
    historia: {
      en: 'Traditional waterfront aquarium in Santos, dedicated to marine biodiversity and environmental education.',
      es: 'Acuario tradicional de la costa de Santos, dedicado a la biodiversidad marina y a la educación ambiental.',
    },
  },
  'santos-museu-cafe': {
    nome: {
      en: 'Coffee Museum',
      es: 'Museo del Café',
    },
    horarios: {
      en: 'Tuesday to Sunday, 10am to 5pm (confirm)',
      es: 'Martes a domingo, 10h a 17h (confirmar)',
    },
    historia: {
      en: 'Housed in the former Official Coffee Exchange building, it tells the story of the coffee trade that drove the port.',
      es: 'Instalado en el antiguo edificio de la Bolsa Oficial del Café, cuenta la trayectoria del café que impulsó el puerto.',
    },
  },
  'santos-gonzaga': {
    nome: {
      en: 'Gonzaga Beach',
      es: 'Playa de Gonzaga',
    },
    horarios: {
      en: 'Open 24 hours',
      es: 'Abierta las 24 horas',
    },
    historia: {
      en: 'One of the liveliest beaches in the city, famous for its promenade and active sports scene.',
      es: 'Una de las playas más concurridas de la ciudad, famosa por su paseo marítimo y su vida deportiva.',
    },
  },

  // São Vicente
  'saovicente-porchat': {
    nome: {
      en: 'Porchat Island',
      es: 'Isla Porchat',
    },
    horarios: {
      en: 'Open access, 24 hours',
      es: 'Acceso libre, 24 horas',
    },
    historia: {
      en: 'Peninsula connected to the mainland, known for calm beaches and viewpoints overlooking the sea.',
      es: 'Península conectada al continente, conocida por playas tranquilas y miradores con vista al mar.',
    },
  },
  'saovicente-centro-historico': {
    nome: {
      en: 'Historic Center of São Vicente',
      es: 'Centro Histórico de São Vicente',
    },
    horarios: {
      en: 'Open access during daytime',
      es: 'Acceso libre durante el día',
    },
    historia: {
      en: 'Founded in 1532 by Martim Afonso de Sousa, the town preserves historic houses and landmarks of coastal colonization.',
      es: 'Fundada en 1532 por Martim Afonso de Sousa, la villa guarda casonas e hitos de la colonización del litoral.',
    },
  },
  'saovicente-gonzaguinha': {
    nome: {
      en: 'Gonzaguinha Beach',
      es: 'Playa de Gonzaguinha',
    },
    horarios: {
      en: 'Open 24 hours',
      es: 'Abierta las 24 horas',
    },
    historia: {
      en: 'Urban beach with moderate waves, frequented by surfers and families throughout the year.',
      es: 'Playa urbana de olas moderadas, frecuentada por surfistas y familias durante todo el año.',
    },
  },

  // Peruíbe
  'peruibe-guarau': {
    nome: {
      en: 'Guaraú Beach',
      es: 'Playa de Guaraú',
    },
    horarios: {
      en: 'Open 24 hours (parking lots open during business hours)',
      es: 'Abierta las 24 horas (estacionamientos en horario comercial)',
    },
    historia: {
      en: 'Long, preserved beach with calm waters and strong restinga coastal vegetation.',
      es: 'Playa extensa y preservada, con aguas tranquilas y fuerte presencia de vegetación de restinga.',
    },
  },
  'peruibe-abarebebe': {
    nome: {
      en: 'Abarebebê Ruins',
      es: 'Ruinas de Abarebebê',
    },
    horarios: {
      en: 'Open access',
      es: 'Acceso libre',
    },
    historia: {
      en: 'Remains of old stone structures linked to colonial settlement along the southern coast.',
      es: 'Restos de antiguas construcciones de piedra ligadas a la ocupación colonial del litoral sur.',
    },
  },
  'peruibe-jureia': {
    nome: {
      en: 'Juréia-Itatins Ecological Station',
      es: 'Estación Ecológica Juréia-Itatins',
    },
    horarios: {
      en: 'Tuesday to Sunday, 8am to 5pm (check prior booking)',
      es: 'Martes a domingo, 8h a 17h (consultar reserva previa)',
    },
    historia: {
      en: 'One of the largest preserved Atlantic Forest areas in the state, featuring trails, rivers and rich biodiversity.',
      es: 'Una de las mayores áreas preservadas de Mata Atlántica del estado, con senderos, ríos y gran biodiversidad.',
    },
  },

  // Praia Grande
  'pgrande-disney': {
    nome: {
      en: 'Official Disney Store (Litoral Plaza)',
      es: 'Tienda Oficial Disney (Litoral Plaza)',
    },
    horarios: {
      en: 'Monday to Saturday, 10am to 10pm; Sundays and holidays, 12pm to 9pm',
      es: 'Lunes a sábado de 10h a 22h; domingos y festivos de 12h a 21h',
    },
    historia: {
      en: 'Located at Litoral Plaza Shopping, it is the first licensed Disney store in Baixada Santista, offering official merchandise from classic characters, Marvel, Star Wars and Pixar in a themed space.',
      es: 'Ubicada en Litoral Plaza Shopping, es la primera tienda con licencia oficial de Disney en la Baixada Santista, con productos de personajes clásicos, Marvel, Star Wars y Pixar en un espacio temático.',
    },
  },
  'pgrande-portinho': {
    nome: {
      en: "Portinho - Ézio Dall'Acqua Leisure Area",
      es: "Portinho - Área de Ocio Ézio Dall'Acqua",
    },
    horarios: {
      en: 'Daily, 7am to 6pm',
      es: 'Todos los días, de 7h a 18h',
    },
    historia: {
      en: 'Located along the Mar Pequeno channel, Portinho is a large ecological leisure area in Praia Grande with kiosks, playgrounds, sports courts, fishing pier and boat rentals, surrounded by preserved mangroves.',
      es: 'Ubicado a orillas del Mar Pequeno, Portinho es una amplia área de ocio ecológica en Praia Grande con quioscos, áreas infantiles, canchas deportivas, muelle de pesca y alquiler de botes, rodeada de manglares preservados.',
    },
  },
  'pgrande-serra-mar': {
    nome: {
      en: 'Laranjal Waterfall Trail',
      es: 'Sendero de la Cascada del Laranjal',
    },
    horarios: {
      en: 'Tuesday to Sunday, 8am to 5pm (visits by appointment)',
      es: 'Martes a domingo, de 8h a 17h (visitas con cita previa)',
    },
    historia: {
      en: 'Part of the largest biological corridor of the Atlantic Forest in Brazil, the park preserves slopes, springs and ecological trails in Praia Grande, offering direct contact with native biodiversity and natural viewpoints.',
      es: 'Parte del mayor corredor biológico de la Mata Atlántica en Brasil, el parque conserva laderas, nacientes y senderos ecológicos en Praia Grande, con contacto directo con la biodiversidad nativa y miradores naturales.',
    },
  },

  // Mongaguá
  'mongagua-praia-central': {
    nome: {
      en: 'Mongaguá Central Beach',
      es: 'Playa Central de Mongaguá',
    },
    horarios: {
      en: 'Open 24 hours',
      es: 'Abierta las 24 horas',
    },
    historia: {
      en: 'Calm beach with gentle waters, traditionally visited by families and artisanal fishermen.',
      es: 'Playa tranquila de aguas calmas, tradicionalmente frecuentada por familias y pescadores artesanales.',
    },
  },
  'mongagua-monumento-sao-pedro': {
    nome: {
      en: 'Saint Peter Monument',
      es: 'Monumento a San Pedro',
    },
    horarios: {
      en: 'Open access, 24 hours',
      es: 'Acceso libre las 24 horas',
    },
    historia: {
      en: 'Located on the Mongaguá waterfront, the monument honors Saint Peter, patron saint of fishermen, symbolizing fishing traditions, caiçara faith and local cultural identity.',
      es: 'Ubicado en la costanera de Mongaguá, el monumento rinde homenaje a San Pedro, patrono de los pescadores, simbolizando la tradición pesquera, la fe caiçara y la identidad cultural del municipio.',
    },
  },
  'mongagua-trilhas': {
    nome: {
      en: 'Mongaguá Fishing Pier',
      es: 'Plataforma de Pesca de Mongaguá',
    },
    horarios: {
      en: 'Daily, 24 hours',
      es: 'Todos los días, las 24 horas',
    },
    historia: {
      en: 'One of the largest reinforced concrete fishing piers in Latin America, extending 400 meters into the sea with panoramic views of the coastline.',
      es: 'Una de las mayores plataformas de pesca de hormigón armado de América Latina, que avanza 400 metros mar adentro con vista panorámica de la costa.',
    },
  },

  // Itanhaém
  'itanhaem-matriz': {
    nome: {
      en: 'Our Lady of Conception Mother Church',
      es: 'Iglesia Matriz de Nuestra Señora de la Concepción',
    },
    horarios: {
      en: 'Daytime visits (confirm mass times)',
      es: 'Visitas diurnas (confirmar horarios de misa)',
    },
    historia: {
      en: "One of the oldest churches on the São Paulo coast, a landmark of the town's colonial founding.",
      es: 'Una de las iglesias más antiguas del litoral paulista, hito de la fundación de la villa en el período colonial.',
    },
  },
  'itanhaem-sonho': {
    nome: {
      en: 'Sonho Beach',
      es: 'Playa do Sonho',
    },
    horarios: {
      en: 'Open 24 hours',
      es: 'Abierta las 24 horas',
    },
    historia: {
      en: 'Calm-water beach with a wide stretch of sand and easy access to seafood restaurants.',
      es: 'Playa de mar calmo, con amplia franja de arena y acceso a restaurantes de mariscos.',
    },
  },
  'itanhaem-rio': {
    nome: {
      en: 'Itanhaém River Boat Tour',
      es: 'Paseo por el Río Itanhaém',
    },
    horarios: {
      en: 'Daily, subject to boat operators availability',
      es: 'Todos los días, según disponibilidad de los boteros',
    },
    historia: {
      en: 'Boat rides along the river that runs through the city, a traditional way to experience riverside life.',
      es: 'Paseos en bote por el río que atraviesa la ciudad, una forma tradicional de conocer la vida ribereña.',
    },
  },

  // Guarujá
  'guaruja-enseada': {
    nome: {
      en: 'Enseada Beach',
      es: 'Playa de Enseada',
    },
    horarios: {
      en: 'Open 24 hours',
      es: 'Abierta las 24 horas',
    },
    historia: {
      en: 'One of the island’s best-known beaches, featuring beachfront buildings and a lively dining scene.',
      es: 'Una de las playas más conocidas de la isla, con edificios frente al mar y una activa oferta gastronómica.',
    },
  },
  'guaruja-forte-andradas': {
    nome: {
      en: 'Andradas Fort',
      es: 'Fuerte de los Andradas',
    },
    horarios: {
      en: 'Daytime visits (confirm)',
      es: 'Visitas diurnas (confirmar)',
    },
    historia: {
      en: 'Historic fortification built to defend access to the Santos channel during the colonial period.',
      es: 'Fortificación histórica levantada para defender el acceso al canal de Santos durante el período colonial.',
    },
  },
  'guaruja-fortaleza-santo-amaro': {
    nome: {
      en: 'Santo Amaro da Barra Grande Fortress',
      es: 'Fortaleza de Santo Amaro da Barra Grande',
    },
    horarios: {
      en: 'Tuesday to Sunday, 9am to 5pm',
      es: 'Martes a domingo, de 9h a 17h',
    },
    historia: {
      en: 'Built in the 16th century during the Iberian Union to defend the entrance to the Port of Santos, the fortress preserves stone walls, historic cannons, a chapel and views over the bay.',
      es: 'Construida en el siglo XVI durante la Unión Ibérica para defender el canal de acceso al Puerto de Santos, la fortaleza conserva murallas de piedra, cañones históricos, capilla y vista privilegiada a la bahía.',
    },
  },

  // Cubatão
  'cubatao-caminho-do-mar': {
    nome: {
      en: 'Caminho do Mar',
      es: 'Caminho do Mar',
    },
    horarios: {
      en: 'Daily, subject to restrictions on rainy days',
      es: 'Todos los días, sujeto a restricciones en días de lluvia',
    },
    historia: {
      en: 'Historic road connecting the plateau to the coast, a landmark of Brazilian engineering and now a preserved area.',
      es: 'Antiguo camino que une la meseta con el litoral, hito de la ingeniería brasileña y hoy área de preservación.',
    },
  },
  'cubatao-usina-henry-borden': {
    nome: {
      en: 'Henry Borden Power Plant',
      es: 'Central Hidroeléctrica Henry Borden',
    },
    horarios: {
      en: 'Visits by appointment (confirm)',
      es: 'Visitas con cita previa (confirmar)',
    },
    historia: {
      en: 'Historic hydroelectric plant that drove industrial growth across the Baixada Santista region.',
      es: 'Central hidroeléctrica histórica que impulsó el desarrollo industrial de la región de la Baixada Santista.',
    },
  },
  'cubatao-parque-serra': {
    nome: {
      en: 'Serra do Mar State Park',
      es: 'Parque Estatal Serra do Mar',
    },
    horarios: {
      en: 'Tuesday to Sunday, 8am to 5pm (confirm)',
      es: 'Martes a domingo, 8h a 17h (confirmar)',
    },
    historia: {
      en: 'Part of the largest continuous Atlantic Forest remnant in the country, offering trails and waterfalls.',
      es: 'Parte del mayor remanente continuo de Mata Atlántica del país, con senderos y cascadas.',
    },
  },

  // Bertioga
  'bertioga-forte-sao-joao': {
    nome: {
      en: 'São João Fortress',
      es: 'Fortaleza de São João',
    },
    horarios: {
      en: 'Tuesday to Sunday, 9am to 5pm (confirm)',
      es: 'Martes a domingo, 9h a 17h (confirmar)',
    },
    historia: {
      en: 'Built in the 16th century to protect the entrance to the Bertioga channel, it is one of the oldest fortifications in the country.',
      es: 'Construida en el siglo XVI para proteger la entrada del canal de Bertioga, es una de las fortificaciones más antiguas del país.',
    },
  },
  'bertioga-boraceia': {
    nome: {
      en: 'Boraceia Beach',
      es: 'Playa de Boraceia',
    },
    horarios: {
      en: 'Open 24 hours',
      es: 'Abierta las 24 horas',
    },
    historia: {
      en: 'Long, lightly urbanized beach surrounded by the Atlantic Forest, ideal for peaceful days.',
      es: 'Playa de extensa franja y poca urbanización, rodeada por la Mata Atlántica e ideal para días de tranquilidad.',
    },
  },
  'bertioga-sesc': {
    nome: {
      en: 'Sesc Bertioga',
      es: 'Sesc Bertioga',
    },
    horarios: {
      en: 'Tuesday to Sunday, 8am to 6pm (cultural program per schedule)',
      es: 'Martes a domingo, de 8h a 18h (programación cultural según agenda)',
    },
    historia: {
      en: 'A national reference in leisure, social tourism and environmental education on the São Paulo coast, Sesc Bertioga features a large preserved green area, ecological trails, cultural and sports spaces, and public programming.',
      es: 'Referencia nacional en ocio, turismo social y educación ambiental en el litoral paulista, Sesc Bertioga cuenta con amplia área verde preservada, senderos ecológicos, espacios culturales y deportivos y programación abierta al público.',
    },
  },
};

export function normalizarChave(texto: string = ''): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function obterIdiomaAtivo(idioma: string): IdiomaApp {
  return idioma === 'en' || idioma === 'es' ? idioma : 'pt';
}

export function traduzirCategoriaAtracao(
  categoriaOriginal: string = '',
  idioma: string,
  atracaoDados?: Record<string, any>
): string {
  const ativo = obterIdiomaAtivo(idioma);
  if (ativo === 'pt') return categoriaOriginal;

  const customField = atracaoDados?.[`categoria_${ativo}`];
  if (typeof customField === 'string' && customField.trim()) {
    return customField;
  }

  const chave = normalizarChave(categoriaOriginal);
  return CATEGORIAS_TRADUCOES[chave]?.[ativo] ?? categoriaOriginal;
}

export function traduzirCampoAtracao(
  atracaoId: string | undefined,
  campo: 'nome' | 'horarios' | 'historia',
  valorOriginal: string = '',
  idioma: string,
  atracaoDados?: Record<string, any>
): string {
  const ativo = obterIdiomaAtivo(idioma);
  if (ativo === 'pt') return valorOriginal;

  const customField = atracaoDados?.[`${campo}_${ativo}`];
  if (typeof customField === 'string' && customField.trim()) {
    return customField;
  }

  const chaveId = normalizarChave(atracaoId ?? '').replace(/\s+/g, '-');
  const traducao = ATRACOES_TRADUCOES[chaveId]?.[campo]?.[ativo];
  return traducao ?? valorOriginal;
}