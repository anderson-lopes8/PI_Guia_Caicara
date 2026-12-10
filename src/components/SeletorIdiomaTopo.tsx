import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '@/src/context/LanguageContext';
import { IdiomaApp } from '@/src/i18n/translations';
import { COLORS } from '@/src/theme/colors';

const OPCOES: IdiomaApp[] = ['pt', 'en', 'es'];

export default function SeletorIdiomaTopo() {
  const { idioma, alterarIdioma } = useLanguage();

  return (
    <View style={styles.container}>
      <Ionicons name="globe-outline" size={16} color={COLORS.azulMarinho} />
      {OPCOES.map((sigla) => {
        const ativo = idioma === sigla;
        return (
          <Pressable
            key={sigla}
            onPress={() => alterarIdioma(sigla)}
            style={[styles.botao, ativo && styles.botaoAtivo]}
          >
            <Text style={[styles.texto, ativo && styles.textoAtivo]}>
              {sigla.toUpperCase()}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
    backgroundColor: COLORS.branco,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.borda,
    gap: 6,
  },
  botao: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
  },
  botaoAtivo: {
    backgroundColor: COLORS.azulMarinho,
  },
  texto: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textoSuave,
  },
  textoAtivo: {
    color: COLORS.branco,
  },
});