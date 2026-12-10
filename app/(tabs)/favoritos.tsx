import { useMemo } from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import AppHeader from '@/src/components/AppHeader';
import AttractionCard from '@/src/components/AttractionCard';
import EmptyState from '@/src/components/EmptyState';
import { getAtracaoById } from '@/src/database/database';
import { COLORS } from '@/src/theme/colors';
import { useAuth } from '@/src/context/AuthContext';
import { useLanguage } from '@/src/context/LanguageContext';

export default function FavoritosScreen() {
  const { favoritos } = useAuth();
  const { idioma, t } = useLanguage();

  const lista = useMemo(
    () => favoritos.map((id) => getAtracaoById(id)).filter((a) => a !== undefined),
    [favoritos]
  );

  const labelContador =
    idioma === 'en'
      ? lista.length === 1
        ? 'saved place'
        : 'saved places'
      : idioma === 'es'
        ? lista.length === 1
          ? 'lugar guardado'
          : 'lugares guardados'
        : lista.length === 1
          ? 'local salvo'
          : 'locais salvos';

  const textoVazio =
    idioma === 'en'
      ? 'You have not saved any places yet. Tap the heart on attractions to save them here.'
      : idioma === 'es'
        ? 'Aún no guardaste ningún lugar. Toca el corazón en las atracciones para guardarlas aquí.'
        : 'Você ainda não salvou nenhum local. Toque no coração nas atrações para guardá-las aqui.';

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <AppHeader
        title={t('meusFavoritos')}
        subtitle={`${lista.length} ${labelContador}`}
      />
      <FlatList
        data={lista}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.conteudo}
        renderItem={({ item }) => (
          <AttractionCard
            attraction={item}
            showCidade
            onPress={() => router.push(`/atracao/${item.id}`)}
          />
        )}
        ListEmptyComponent={<EmptyState icon="heart-outline" texto={textoVazio} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.areia,
  },
  conteudo: {
    paddingTop: 10,
    paddingBottom: 30,
    flexGrow: 1,
  },
});