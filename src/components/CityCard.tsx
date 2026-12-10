import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS } from '@/src/theme/colors';
import { useLanguage } from '@/src/context/LanguageContext';

interface CityCardProps {
  cidade: any;
  onPress: () => void;
}

const FRASES_CIDADES_PADRAO: Record<
  string,
  { pt: string; en: string; es: string }
> = {
  santos: {
    pt: 'Porto, orla e história',
    en: 'Port, waterfront and history',
    es: 'Puerto, costa e historia',
  },
  'sao-vicente': {
    pt: 'Primeira vila do Brasil',
    en: 'First village of Brazil',
    es: 'Primera villa de Brasil',
  },
  peruibe: {
    pt: 'Natureza e tranquilidade',
    en: 'Nature and tranquility',
    es: 'Naturaleza y tranquilidad',
  },
  'praia-grande': {
    pt: 'Praias largas e lazer',
    en: 'Wide beaches and leisure',
    es: 'Playas amplias y ocio',
  },
  mongagua: {
    pt: 'Cachoeiras, serra e mar',
    en: 'Waterfalls, hills and sea',
    es: 'Cascadas, sierra y mar',
  },
  itanhaem: {
    pt: 'História, rios e praias',
    en: 'History, rivers and beaches',
    es: 'Historia, ríos y playas',
  },
  guaruja: {
    pt: 'Mirantes, enseadas e praias',
    en: 'Viewpoints, coves and beaches',
    es: 'Miradores, calas y playas',
  },
  cubatao: {
    pt: 'Serra do Mar e história',
    en: 'Serra do Mar and history',
    es: 'Serra do Mar e historia',
  },
  bertioga: {
    pt: 'Mata Atlântica e litoral',
    en: 'Atlantic Forest and coast',
    es: 'Bosque Atlántico y costa',
  },
};

export default function CityCard({ cidade, onPress }: CityCardProps) {
  const { idioma, t } = useLanguage();

  const chaveCidade = String(cidade?.id ?? cidade?.slug ?? cidade?.nome ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, '-');

  const frasePadrao = FRASES_CIDADES_PADRAO[chaveCidade];

  const fraseOriginal =
    cidade?.subtitulo ?? cidade?.descricao ?? frasePadrao?.pt ?? '';

  const fraseCard =
    idioma === 'en'
      ? cidade?.subtitulo_en ?? cidade?.descricao_en ?? frasePadrao?.en ?? fraseOriginal
      : idioma === 'es'
        ? cidade?.subtitulo_es ?? cidade?.descricao_es ?? frasePadrao?.es ?? fraseOriginal
        : fraseOriginal;

  const totalAtracoes = Array.isArray(cidade?.atracoes)
    ? cidade.atracoes.length
    : Number(cidade?.totalAtracoes ?? cidade?.pontosCount ?? 0);

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.88}>
      <Image source={cidade.imagem} style={styles.imagem} />
      <View style={styles.overlay}>
        <Text style={styles.nome}>{cidade.nome}</Text>
        {!!fraseCard && <Text style={styles.subtitulo}>{fraseCard}</Text>}
        <Text style={styles.contador}>
          {totalAtracoes} {t('pontosTuristicos')}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 165,
    marginHorizontal: 20,
    marginBottom: 14,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: COLORS.azulMarinho,
  },
  imagem: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    padding: 16,
    backgroundColor: 'rgba(10, 25, 47, 0.55)',
  },
  nome: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.branco,
  },
  subtitulo: {
    fontSize: 13,
    color: '#E2E8F0',
    marginTop: 2,
  },
  contador: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.amarelo,
    marginTop: 6,
  },
});