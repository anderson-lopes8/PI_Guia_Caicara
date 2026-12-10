import { useMemo, useState } from 'react';
import {
  FlatList,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import AttractionCard from '@/src/components/AttractionCard';
import { getCidadeById } from '@/src/database/database';
import {
  traduzirCampoAtracao,
  traduzirCategoriaAtracao,
} from '@/src/database/traducoesAtracoes';
import { COLORS } from '@/src/theme/colors';
import { useLanguage } from '@/src/context/LanguageContext';

const SLOGANS_CIDADES: Record<string, { pt: string; en: string; es: string }> = {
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

const TEXTOS_CIDADE = {
  pt: {
    naoEncontrada: 'Cidade não encontrada.',
    rodape: 'Principais pontos turísticos',
    buscarPlaceholder: 'Buscar atração...',
    todasCategorias: 'Todas',
    nenhumaEncontrada: 'Nenhuma atração encontrada com esse filtro.',
  },
  en: {
    naoEncontrada: 'City not found.',
    rodape: 'Main tourist attractions',
    buscarPlaceholder: 'Search attraction...',
    todasCategorias: 'All',
    nenhumaEncontrada: 'No attractions found matching this filter.',
  },
  es: {
    naoEncontrada: 'Ciudad no encontrada.',
    rodape: 'Principales puntos turísticos',
    buscarPlaceholder: 'Buscar atracción...',
    todasCategorias: 'Todas',
    nenhumaEncontrada: 'No se encontraron atracciones con este filtro.',
  },
} as const;

export default function CidadeDetalheScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { idioma } = useLanguage();
  const cidade = getCidadeById(id);

  const [busca, setBusca] = useState('');
  const [categoriaSelecionada, setCategoriaSelecionada] = useState<string>('TODAS');

  const idiomaAtivo: 'pt' | 'en' | 'es' =
    idioma === 'en' || idioma === 'es' ? idioma : 'pt';
  const textos = TEXTOS_CIDADE[idiomaAtivo];

  const categoriasDisponiveis = useMemo(() => {
    if (!cidade) return [];
    const mapa = new Map<string, string>();
    cidade.atracoes.forEach((atr) => {
      if (!mapa.has(atr.categoria)) {
        const rotuloTraduzido = traduzirCategoriaAtracao(
          atr.categoria,
          idiomaAtivo,
          atr as Record<string, any>
        );
        mapa.set(atr.categoria, rotuloTraduzido);
      }
    });
    return Array.from(mapa.entries()).map(([chave, label]) => ({ chave, label }));
  }, [cidade, idiomaAtivo]);

  const atracoesFiltradas = useMemo(() => {
    if (!cidade) return [];
    const termo = busca
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

    return cidade.atracoes.filter((atr) => {
      const passouCategoria =
        categoriaSelecionada === 'TODAS' || atr.categoria === categoriaSelecionada;

      if (!passouCategoria) return false;
      if (!termo) return true;

      const nomeTraduzido = traduzirCampoAtracao(
        atr.id,
        'nome',
        atr.nome,
        idiomaAtivo,
        atr as Record<string, any>
      );

      const textoComparacao = `${atr.nome} ${nomeTraduzido}`
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');

      return textoComparacao.includes(termo);
    });
  }, [cidade, busca, categoriaSelecionada, idiomaAtivo]);

  if (!cidade) {
    return (
      <View style={styles.vazio}>
        <Text style={styles.textoVazio}>{textos.naoEncontrada}</Text>
      </View>
    );
  }

  const cidadeDados = cidade as Record<string, any>;
  const chaveCidade = String(cidade.id ?? cidade.nome ?? id ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, '-');

  const sloganPadrao = SLOGANS_CIDADES[chaveCidade];
  const sloganOriginal = cidadeDados.slogan ?? cidadeDados.subtitulo ?? sloganPadrao?.pt ?? '';

  const sloganExibido =
    idiomaAtivo === 'en'
      ? cidadeDados.slogan_en ?? cidadeDados.subtitulo_en ?? sloganPadrao?.en ?? sloganOriginal
      : idiomaAtivo === 'es'
        ? cidadeDados.slogan_es ?? cidadeDados.subtitulo_es ?? sloganPadrao?.es ?? sloganOriginal
        : sloganOriginal;

  return (
    <>
      <Stack.Screen options={{ title: cidade.nome }} />
      <FlatList
        style={styles.container}
        data={atracoesFiltradas}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.conteudo}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <View>
            <ImageBackground source={cidade.imagem} style={styles.hero}>
              <View style={styles.heroOverlay}>
                <Text style={styles.heroTitulo}>{cidade.nome}</Text>
                {!!sloganExibido && <Text style={styles.heroSlogan}>{sloganExibido}</Text>}
              </View>
            </ImageBackground>

            {/* Barra de Busca */}
            <View style={styles.filtrosContainer}>
              <View style={styles.buscaBox}>
                <Ionicons name="search-outline" size={19} color={COLORS.textoSuave} />
                <TextInput
                  style={styles.buscaInput}
                  placeholder={textos.buscarPlaceholder}
                  placeholderTextColor={COLORS.textoSuave}
                  value={busca}
                  onChangeText={setBusca}
                />
                {busca.length > 0 && (
                  <TouchableOpacity onPress={() => setBusca('')}>
                    <Ionicons name="close-circle" size={19} color={COLORS.textoSuave} />
                  </TouchableOpacity>
                )}
              </View>

              {/* Chips de Categoria */}
              {categoriasDisponiveis.length > 1 && (
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.chipsScroll}
                >
                  <TouchableOpacity
                    style={[
                      styles.chip,
                      categoriaSelecionada === 'TODAS' && styles.chipAtivo,
                    ]}
                    onPress={() => setCategoriaSelecionada('TODAS')}
                  >
                    <Text
                      style={[
                        styles.chipTexto,
                        categoriaSelecionada === 'TODAS' && styles.chipTextoAtivo,
                      ]}
                    >
                      {textos.todasCategorias}
                    </Text>
                  </TouchableOpacity>

                  {categoriasDisponiveis.map((cat) => {
                    const ativo = categoriaSelecionada === cat.chave;
                    return (
                      <TouchableOpacity
                        key={cat.chave}
                        style={[styles.chip, ativo && styles.chipAtivo]}
                        onPress={() => setCategoriaSelecionada(cat.chave)}
                      >
                        <Text
                          style={[styles.chipTexto, ativo && styles.chipTextoAtivo]}
                        >
                          {cat.label}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </ScrollView>
              )}
            </View>
          </View>
        }
        renderItem={({ item }) => (
          <AttractionCard
            attraction={{ ...item, cidadeId: cidade.id, cidadeNome: cidade.nome }}
            onPress={() => router.push(`/atracao/${item.id}`)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.listaVaziaBox}>
            <Ionicons name="compass-outline" size={32} color={COLORS.textoSuave} />
            <Text style={styles.listaVaziaTexto}>{textos.nenhumaEncontrada}</Text>
          </View>
        }
        ListFooterComponent={<Text style={styles.rodape}>{textos.rodape}</Text>}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.areia,
  },
  conteudo: {
    paddingBottom: 30,
  },
  vazio: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.areia,
    padding: 20,
  },
  textoVazio: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.texto,
    textAlign: 'center',
  },
  hero: {
    height: 220,
    justifyContent: 'flex-end',
    marginBottom: 14,
  },
  heroOverlay: {
    backgroundColor: 'rgba(11, 79, 124, 0.5)',
    paddingHorizontal: 20,
    paddingVertical: 18,
  },
  heroTitulo: {
    fontSize: 30,
    fontWeight: '800',
    color: COLORS.branco,
  },
  heroSlogan: {
    fontSize: 15,
    color: '#EAF6FF',
    marginTop: 4,
  },
  filtrosContainer: {
    paddingHorizontal: 16,
    marginBottom: 12,
    gap: 10,
  },
  buscaBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.branco,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.borda,
    paddingHorizontal: 12,
    height: 44,
    gap: 8,
  },
  buscaInput: {
    flex: 1,
    fontSize: 14,
    color: COLORS.texto,
  },
  chipsScroll: {
    gap: 8,
    paddingRight: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: COLORS.branco,
    borderWidth: 1,
    borderColor: COLORS.borda,
  },
  chipAtivo: {
    backgroundColor: COLORS.azulMarinho,
    borderColor: COLORS.azulMarinho,
  },
  chipTexto: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.texto,
  },
  chipTextoAtivo: {
    color: COLORS.branco,
  },
  listaVaziaBox: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 32,
    paddingHorizontal: 20,
    gap: 8,
  },
  listaVaziaTexto: {
    fontSize: 14,
    color: COLORS.textoSuave,
    textAlign: 'center',
  },
  rodape: {
    textAlign: 'center',
    color: COLORS.textoSuave,
    fontSize: 12,
    marginTop: 8,
    marginBottom: 12,
  },
});






