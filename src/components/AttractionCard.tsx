import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '@/src/theme/colors';
import { useLanguage } from '@/src/context/LanguageContext';
import {
  traduzirCampoAtracao,
  traduzirCategoriaAtracao,
} from '@/src/database/traducoesAtracoes';

interface AttractionCardProps {
  attraction: any;
  showCidade?: boolean;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
  onPress: () => void;
}

export default function AttractionCard({
  attraction,
  showCidade = true,
  isFavorite = false,
  onToggleFavorite,
  onPress,
}: AttractionCardProps) {
  const { idioma, t } = useLanguage();

  const atracaoDados = attraction as Record<string, any> | undefined;
  const categoriaBruta = String(atracaoDados?.categoria ?? '');
  const tituloBruto = String(atracaoDados?.nome ?? atracaoDados?.titulo ?? '');

  const categoriaTraduzida = traduzirCategoriaAtracao(
    categoriaBruta,
    idioma,
    atracaoDados
  );
  const categoriaExibida = categoriaTraduzida.toUpperCase();

  const tituloExibido = traduzirCampoAtracao(
    atracaoDados?.id,
    'nome',
    tituloBruto,
    idioma,
    atracaoDados
  );

  const cidadeExibida =
    atracaoDados?.cidade ??
    atracaoDados?.cidadeNome ??
    atracaoDados?.municipio ??
    atracaoDados?.nomeCidade ??
    atracaoDados?.local ??
    'Santos';

  const imagemSource =
    typeof atracaoDados?.imagem === 'string'
      ? { uri: atracaoDados.imagem }
      : atracaoDados?.imagem;

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.88}>
      {imagemSource ? <Image source={imagemSource} style={styles.imagem} /> : null}
      <View style={styles.conteudo}>
        <View style={styles.topo}>
          <Text style={styles.categoria} numberOfLines={1}>
            {categoriaExibida}
          </Text>
          {onToggleFavorite ? (
            <TouchableOpacity onPress={onToggleFavorite} hitSlop={8}>
              <Ionicons
                name={isFavorite ? 'heart' : 'heart-outline'}
                size={20}
                color={isFavorite ? '#E11D48' : COLORS.textoSuave}
              />
            </TouchableOpacity>
          ) : null}
        </View>

        <Text style={styles.titulo} numberOfLines={2}>
          {tituloExibido}
        </Text>

        {showCidade && cidadeExibida ? (
          <View style={styles.linhaCidade}>
            <Ionicons name="location-outline" size={14} color={COLORS.textoSuave} />
            <Text style={styles.cidade}>{cidadeExibida}</Text>
          </View>
        ) : null}

        <Text style={styles.verDetalhes}>{t('verDetalhes')} →</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: COLORS.branco,
    marginHorizontal: 20,
    marginBottom: 12,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.borda,
  },
  imagem: {
    width: 112,
    height: '100%',
    minHeight: 124,
  },
  conteudo: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  topo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  categoria: {
    flex: 1,
    fontSize: 11,
    fontWeight: '800',
    color: '#0284C7',
  },
  titulo: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.texto,
    marginTop: 4,
  },
  linhaCidade: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  cidade: {
    fontSize: 12,
    color: COLORS.textoSuave,
  },
  verDetalhes: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.azulMarinho,
    marginTop: 8,
  },
});