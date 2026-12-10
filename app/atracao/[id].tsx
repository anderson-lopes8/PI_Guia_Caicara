import { useRef, useState } from 'react';
import {
  FlatList,
  Image,
  Linking,
  Modal,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';


import { Stack, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import AvaliacoesAtracao from '@/src/components/AvaliacoesAtracao';
import FavoriteButton from '@/src/components/FavoriteButton';
import InfoBlock from '@/src/components/InfoBlock';
import { getAtracaoById } from '@/src/database/database';
import {
  obterIdiomaAtivo,
  traduzirCampoAtracao,
  traduzirCategoriaAtracao,
} from '@/src/database/traducoesAtracoes';
import { COLORS } from '@/src/theme/colors';
import { useLanguage } from '@/src/context/LanguageContext';

const ROTULOS_TELA = {
  pt: {
    tituloTela: 'Atração',
    naoEncontrada: 'Atração não encontrada.',
    endereco: 'Endereço',
    horarios: 'Horário de funcionamento',
    historia: 'História e importância',
    compartilharTexto: 'Olha esse lugar incrível na Baixada Santista pelo app Roteiro Caiçara:',
    verNoMapa: 'Ver no Google Maps:',
    compartilharTitulo: 'Compartilhar atração',
    maisOpcoes: 'Mais opções',
    cancelar: 'Cancelar',
  },
  en: {
    tituloTela: 'Attraction',
    naoEncontrada: 'Attraction not found.',
    endereco: 'Address',
    horarios: 'Opening hours',
    historia: 'History and significance',
    compartilharTexto: 'Check out this amazing place in Baixada Santista on the Roteiro Caiçara app:',
    verNoMapa: 'View on Google Maps:',
    compartilharTitulo: 'Share attraction',
    maisOpcoes: 'More options',
    cancelar: 'Cancel',
  },
  es: {
    tituloTela: 'Atracción',
    naoEncontrada: 'Atracción no encontrada.',
    endereco: 'Dirección',
    horarios: 'Horario de atención',
    historia: 'Historia e importancia',
    compartilharTexto: 'Mira este lugar increíble en la Baixada Santista en la app Roteiro Caiçara:',
    verNoMapa: 'Ver en Google Maps:',
    compartilharTitulo: 'Compartir atracción',
    maisOpcoes: 'Más opciones',
    cancelar: 'Cancelar',
  },
} as const;

export default function AtracaoDetalheScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { idioma } = useLanguage();
  const { width } = useWindowDimensions();
  const carrosselRef = useRef<FlatList>(null);
  const [indiceAtual, setIndiceAtual] = useState(0);
  const [modalCompartilhar, setModalCompartilhar] = useState(false);


  const atracao = getAtracaoById(id);

  const idiomaAtivo = obterIdiomaAtivo(idioma);
  const rotulos = ROTULOS_TELA[idiomaAtivo];

  if (!atracao) {
    return (
      <View style={styles.vazio}>
        <Text style={styles.textoVazio}>{rotulos.naoEncontrada}</Text>
      </View>
    );
  }

  const atracaoDados = atracao as Record<string, any>;
  const atracaoId = String(atracao.id ?? id ?? '');

  const listaImagens =
    Array.isArray(atracaoDados.imagens) && atracaoDados.imagens.length > 0
      ? atracaoDados.imagens
      : [atracao.imagem];

  const irParaFoto = (novoIndice: number) => {
    if (novoIndice < 0 || novoIndice >= listaImagens.length) return;
    carrosselRef.current?.scrollToIndex({ index: novoIndice, animated: true });
    setIndiceAtual(novoIndice);
  };

  const aoRolarCarrossel = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const deslocamentoX = event.nativeEvent.contentOffset.x;
    const novoIndice = Math.round(deslocamentoX / width);
    if (novoIndice !== indiceAtual) {
      setIndiceAtual(novoIndice);
    }
  };

  const categoriaExibida = traduzirCategoriaAtracao(
    atracao.categoria,
    idiomaAtivo,
    atracaoDados
  );

  const nomeExibido = traduzirCampoAtracao(
    atracaoId,
    'nome',
    atracao.nome,
    idiomaAtivo,
    atracaoDados
  );

  const horariosExibidos = traduzirCampoAtracao(
    atracaoId,
    'horarios',
    atracao.horarios,
    idiomaAtivo,
    atracaoDados
  );

  const historiaExibida = traduzirCampoAtracao(
    atracaoId,
    'historia',
    atracao.historia,
    idiomaAtivo,
    atracaoDados
  );

  const { endereco } = atracao;

  const enderecoCompleto =
    `${endereco.rua}, ${endereco.numero}\n` +
    `${endereco.bairro}\n` +
    `${endereco.cidade} – ${endereco.estado}`;

  const atracaoParaCompartilhar = atracao;

  const abrirNoMapa = () => {
    const { coordenadas } = atracao;
    const query = coordenadas
      ? `${coordenadas.latitude},${coordenadas.longitude}`
      : encodeURIComponent(
        `${atracao.nome}, ${endereco.cidade}, ${endereco.estado}, Brasil`
      );

    Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${query}`);
  };

  const obterDadosCompartilhamento = () => {
    const { coordenadas } = atracao;
    const query = coordenadas
      ? `${coordenadas.latitude},${coordenadas.longitude}`
      : encodeURIComponent(
        `${atracao.nome}, ${endereco.cidade}, ${endereco.estado}, Brasil`
      );
    const linkMapa = `https://www.google.com/maps/search/?api=1&query=${query}`;

    const mensagem =
      `${rotulos.compartilharTexto}\n\n` +
      `📍 *${nomeExibido}* (${endereco.cidade} - ${endereco.estado})\n` +
      `📌 ${endereco.rua}, ${endereco.numero} - ${endereco.bairro}\n` +
      `🕒 ${horariosExibidos}\n\n` +
      `🗺️ ${rotulos.verNoMapa} ${linkMapa}`;

    return { mensagem, linkMapa };
  };

  const compartilharNativo = async () => {
    setModalCompartilhar(false);
    const { mensagem } = obterDadosCompartilhamento();
    try {
      await Share.share({ title: nomeExibido, message: mensagem });
    } catch {
      // Cancelado pelo usuário
    }
  };

  const compartilharRede = async (rede: 'whatsapp' | 'x' | 'facebook' | 'instagram') => {
    setModalCompartilhar(false);
    const { mensagem, linkMapa } = obterDadosCompartilhamento();
    const textoCodificado = encodeURIComponent(mensagem);
    const urlCodificada = encodeURIComponent(linkMapa);

    try {
      if (rede === 'whatsapp') {
        const urlWa = `whatsapp://send?text=${textoCodificado}`;
        const suporta = await Linking.canOpenURL(urlWa);
        await Linking.openURL(
          suporta ? urlWa : `https://whatsapp.com{textoCodificado}`
        );
        return;
      }

      if (rede === 'x') {
        const urlX = `twitter://post?message=${textoCodificado}`;
        const suporta = await Linking.canOpenURL(urlX);
        await Linking.openURL(
          suporta ? urlX : `https://twitter.com{textoCodificado}`
        );
        return;
      }

      if (rede === 'facebook') {
        await Linking.openURL(
          `https://facebook.com{urlCodificada}&quote=${textoCodificado}`
        );
        return;
      }

      if (rede === 'instagram') {
        await Share.share({ title: nomeExibido, message: mensagem });
      }
    } catch {
      await Share.share({ title: nomeExibido, message: mensagem });
    }
  };

  return (
    <>
      <Stack.Screen options={{ title: rotulos.tituloTela }} />
      <ScrollView style={styles.container} contentContainerStyle={styles.conteudo}>
        <View style={styles.carrosselWrapper}>
          <FlatList
            ref={carrosselRef}
            data={listaImagens}
            keyExtractor={(_, index) => `${atracaoId}-foto-${index}`}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={aoRolarCarrossel}
            getItemLayout={(_, index) => ({
              length: width,
              offset: width * index,
              index,
            })}
            renderItem={({ item }) => (
              <Image source={item} style={[styles.imagem, { width }]} />
            )}
          />

          {listaImagens.length > 1 && (
            <>
              {indiceAtual > 0 && (
                <TouchableOpacity
                  style={[styles.setaBotao, styles.setaEsquerda]}
                  onPress={() => irParaFoto(indiceAtual - 1)}
                  activeOpacity={0.8}
                >
                  <Ionicons name="chevron-back" size={24} color="#FFF" />
                </TouchableOpacity>
              )}

              {indiceAtual < listaImagens.length - 1 && (
                <TouchableOpacity
                  style={[styles.setaBotao, styles.setaDireita]}
                  onPress={() => irParaFoto(indiceAtual + 1)}
                  activeOpacity={0.8}
                >
                  <Ionicons name="chevron-forward" size={24} color="#FFF" />
                </TouchableOpacity>
              )}

              <View style={styles.indicadoresContainer}>
                {listaImagens.map((_, idx) => (
                  <View
                    key={idx}
                    style={[
                      styles.bolinha,
                      idx === indiceAtual && styles.bolinhaAtiva,
                    ]}
                  />
                ))}
              </View>
            </>
          )}
        </View>

        <View style={styles.corpo}>
          <View style={styles.linhaTopo}>
            <View style={styles.badge}>
              <Text style={styles.badgeTexto}>{categoriaExibida}</Text>
            </View>

            <View style={styles.acoesTopo}>
              <TouchableOpacity
                style={styles.botaoCompartilhar}
                onPress={() => setModalCompartilhar(true)}
                activeOpacity={0.75}
              >
                <Ionicons name="share-social-outline" size={22} color="#1E8E3E" />
              </TouchableOpacity>
              <FavoriteButton atracaoId={atracao.id} size={28} />
            </View>
          </View>

          <Text style={styles.nome}>{nomeExibido}</Text>

          <InfoBlock
            icon="location-outline"
            titulo={rotulos.endereco}
            texto={enderecoCompleto}
            onPress={abrirNoMapa}
          />
          <InfoBlock
            icon="time-outline"
            titulo={rotulos.horarios}
            texto={horariosExibidos}
          />
          <InfoBlock
            icon="book-outline"
            titulo={rotulos.historia}
            texto={historiaExibida}
          />

          <AvaliacoesAtracao atracaoId={atracaoId} />
        </View>
      </ScrollView>

      <Modal
        visible={modalCompartilhar}
        transparent
        animationType="fade"
        onRequestClose={() => setModalCompartilhar(false)}
      >
        <Pressable
          style={styles.modalFundo}
          onPress={() => setModalCompartilhar(false)}
        >
          <Pressable style={styles.modalCard} onPress={() => { }}>
            <Text style={styles.modalTitulo}>{rotulos.compartilharTitulo}</Text>

            <View style={styles.redesGrid}>
              <TouchableOpacity
                style={styles.redeItem}
                onPress={() => compartilharRede('whatsapp')}
              >
                <View style={[styles.redeCirculo, { backgroundColor: '#25D366' }]}>
                  <Ionicons name="logo-whatsapp" size={26} color="#FFF" />
                </View>
                <Text style={styles.redeLabel}>WhatsApp</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.redeItem}
                onPress={() => compartilharRede('instagram')}
              >
                <View style={[styles.redeCirculo, { backgroundColor: '#E1306C' }]}>
                  <Ionicons name="logo-instagram" size={26} color="#FFF" />
                </View>
                <Text style={styles.redeLabel}>Instagram</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.redeItem}
                onPress={() => compartilharRede('facebook')}
              >
                <View style={[styles.redeCirculo, { backgroundColor: '#1877F2' }]}>
                  <Ionicons name="logo-facebook" size={26} color="#FFF" />
                </View>
                <Text style={styles.redeLabel}>Facebook</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.redeItem}
                onPress={() => compartilharRede('x')}
              >
                <View style={[styles.redeCirculo, { backgroundColor: '#0F1419' }]}>
                  <Ionicons name="logo-twitter" size={24} color="#FFF" />
                </View>
                <Text style={styles.redeLabel}>X (Twitter)</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.botaoMaisOpcoes}
              onPress={compartilharNativo}
            >
              <Ionicons name="share-outline" size={18} color={COLORS.azulMarinho} />
              <Text style={styles.botaoMaisOpcoesTexto}>{rotulos.maisOpcoes}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.botaoCancelarModal}
              onPress={() => setModalCompartilhar(false)}
            >
              <Text style={styles.botaoCancelarTexto}>{rotulos.cancelar}</Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.areia,
  },
  conteudo: {
    paddingBottom: 32,
  },
  vazio: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.areia,
  },
  textoVazio: {
    fontSize: 16,
    color: COLORS.textoSuave,
  },
  modalFundo: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalCard: {
    width: '88%',
    maxWidth: 420,
    padding: 20,
    borderRadius: 18,
    backgroundColor: '#FFF',
  },
  modalTitulo: {
    marginBottom: 20,
    color: COLORS.texto,
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
  },
  redesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 18,
  },
  redeItem: {
    width: 76,
    alignItems: 'center',
    gap: 6,
  },
  redeCirculo: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
  },
  redeLabel: {
    color: COLORS.texto,
    fontSize: 12,
    textAlign: 'center',
  },
  botaoMaisOpcoes: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginTop: 22,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: '#E1F1FA',
  },
  botaoMaisOpcoesTexto: {
    color: COLORS.azulMarinho,
    fontSize: 14,
    fontWeight: '600',
  },
  botaoCancelarModal: {
    alignItems: 'center',
    marginTop: 10,
    paddingVertical: 10,
  },
  botaoCancelarTexto: {
    color: COLORS.textoSuave,
    fontSize: 14,
    fontWeight: '600',
  },
  carrosselWrapper: {
    position: 'relative',
    width: '100%',
    height: 250,
    backgroundColor: '#E6ECF2',
  },
  imagem: {
    height: 250,
    resizeMode: 'cover',
  },
  setaBotao: {
    position: 'absolute',
    top: '50%',
    marginTop: -20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(11, 79, 124, 0.72)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  setaEsquerda: {
    left: 12,
  },
  setaDireita: {
    right: 12,
  },
  indicadoresContainer: {
    position: 'absolute',
    bottom: 12,
    alignSelf: 'center',
    flexDirection: 'row',
    gap: 6,
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  bolinha: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
  bolinhaAtiva: {
    backgroundColor: COLORS.amarelo,
    width: 18,
  },
  corpo: {
    padding: 20,
    gap: 14,
  },
  linhaTopo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badge: {
    backgroundColor: '#E1F1FA',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  badgeTexto: {
    color: COLORS.azulMarinho,
    fontWeight: '700',
    fontSize: 12,
  },
  nome: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.texto,
  },
  acoesTopo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  botaoCompartilhar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#E1F1FA',
    justifyContent: 'center',
    alignItems: 'center',
  },
});


