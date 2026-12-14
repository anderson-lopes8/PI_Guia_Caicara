import { useCallback, useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '@/src/context/AuthContext';
import { useLanguage } from '@/src/context/LanguageContext';
import { API_BASE_URL } from '@/src/config/api';
import { COLORS } from '@/src/theme/colors';

type AvaliacaoItem = {
    id: number;
    usuario_id: number;
    autor_nome: string;
    nota: number;
    comentario: string;
    uteis: number;
    usuario_marcou_util?: number | boolean;
    criado_em: string;
};

const TEXTOS_AVALIACAO = {
    pt: {
        tituloSecao: 'Opiniões dos visitantes',
        avaliacaoSingular: 'avaliação',
        avaliacaoPlural: 'avaliações',
        deixeAvaliacao: 'Deixe sua avaliação',
        editandoAvaliacao: 'Editando sua avaliação',
        placeholder: 'Conte como foi sua experiência neste lugar...',
        botaoPublicar: 'Publicar opinião',
        botaoSalvarEdicao: 'Salvar alteração',
        botaoCancelarEdicao: 'Cancelar edição',
        opinioes: 'Opiniões',
        comentarioSingular: 'comentário',
        comentarioPlural: 'comentários',
        semComentarios: 'Ainda não há avaliações. Seja o primeiro a opinar!',
        util: 'Útil',
        loginNecessarioTitulo: 'Login necessário',
        loginNecessarioTexto: 'Entre na sua conta para avaliar esta atração.',
        atencao: 'Atenção',
        comentarioVazio: 'Escreva um comentário sobre sua visita.',
        erro: 'Erro',
        erroEnviar: 'Não foi possível enviar.',
        erroConexao: 'Não foi possível conectar ao servidor.',
        excluirTitulo: 'Excluir comentário',
        excluirConfirmacao: 'Tem certeza que deseja apagar sua avaliação?',
        cancelar: 'Cancelar',
        excluir: 'Excluir',
    },
    en: {
        tituloSecao: 'Visitor reviews',
        avaliacaoSingular: 'review',
        avaliacaoPlural: 'reviews',
        deixeAvaliacao: 'Leave your review',
        editandoAvaliacao: 'Editing your review',
        placeholder: 'Share your experience at this place...',
        botaoPublicar: 'Post review',
        botaoSalvarEdicao: 'Save changes',
        botaoCancelarEdicao: 'Cancel edit',
        opinioes: 'Reviews',
        comentarioSingular: 'comment',
        comentarioPlural: 'comments',
        semComentarios: 'No reviews yet. Be the first to share your thoughts!',
        util: 'Helpful',
        loginNecessarioTitulo: 'Login required',
        loginNecessarioTexto: 'Sign in to your account to review this attraction.',
        atencao: 'Attention',
        comentarioVazio: 'Write a comment about your visit.',
        erro: 'Error',
        erroEnviar: 'Could not submit review.',
        erroConexao: 'Could not connect to the server.',
        excluirTitulo: 'Delete comment',
        excluirConfirmacao: 'Are you sure you want to delete your review?',
        cancelar: 'Cancel',
        excluir: 'Delete',
    },
    es: {
        tituloSecao: 'Opiniones de los visitantes',
        avaliacaoSingular: 'reseña',
        avaliacaoPlural: 'reseñas',
        deixeAvaliacao: 'Deja tu opinión',
        editandoAvaliacao: 'Editando tu reseña',
        placeholder: 'Cuenta cómo fue tu experiencia en este lugar...',
        botaoPublicar: 'Publicar opinión',
        botaoSalvarEdicao: 'Guardar cambios',
        botaoCancelarEdicao: 'Cancelar edición',
        opinioes: 'Opiniones',
        comentarioSingular: 'comentario',
        comentarioPlural: 'comentarios',
        semComentarios: 'Aún no hay reseñas. ¡Sé el primero en opinar!',
        util: 'Útil',
        loginNecessarioTitulo: 'Inicio de sesión requerido',
        loginNecessarioTexto: 'Inicia sesión para calificar esta atracción.',
        atencao: 'Atención',
        comentarioVazio: 'Escribe un comentario sobre tu visita.',
        erro: 'Error',
        erroEnviar: 'No se pudo enviar.',
        erroConexao: 'No se pudo conectar con el servidor.',
        excluirTitulo: 'Eliminar comentario',
        excluirConfirmacao: '¿Estás seguro de que deseas eliminar tu reseña?',
        cancelar: 'Cancelar',
        excluir: 'Eliminar',
    },
} as const;

export default function AvaliacoesAtracao({ atracaoId }: { atracaoId: string }) {
    const { usuario } = useAuth();
    const { idioma } = useLanguage();
    const idiomaAtivo: 'pt' | 'en' | 'es' =
        idioma === 'en' || idioma === 'es' ? idioma : 'pt';
    const txt = TEXTOS_AVALIACAO[idiomaAtivo];

    const [avaliacoes, setAvaliacoes] = useState<AvaliacaoItem[]>([]);
    const [carregando, setCarregando] = useState(true);
    const [notaSelecionada, setNotaSelecionada] = useState(5);
    const [comentario, setComentario] = useState('');
    const [editandoId, setEditandoId] = useState<number | null>(null);
    const [enviando, setEnviando] = useState(false);





  const carregarAvaliacoes = useCallback(async () => {
    try {
      const uid = usuario?.id ? `&usuario_id=${usuario.id}` : '';
      const resp = await fetch(
        `${API_BASE_URL}/avaliacoes.php?atracao_id=${encodeURIComponent(atracaoId)}${uid}`
      );
      const dados = await resp.json();
      if (Array.isArray(dados)) {
        setAvaliacoes(dados);
      }
    } catch {
      // Falha silenciosa se offline
    } finally {
      setCarregando(false);
    }
  }, [atracaoId, usuario?.id]);






    useEffect(() => {
        carregarAvaliacoes();
    }, [carregarAvaliacoes]);

    const iniciarEdicao = (item: AvaliacaoItem) => {
        setEditandoId(item.id);
        setNotaSelecionada(Number(item.nota));
        setComentario(item.comentario);
    };

    const cancelarEdicao = () => {
        setEditandoId(null);
        setNotaSelecionada(5);
        setComentario('');
    };

    const enviarAvaliacao = async () => {
        if (!usuario) {
            Alert.alert(txt.loginNecessarioTitulo, txt.loginNecessarioTexto);
            return;
        }
        if (!comentario.trim()) {
            Alert.alert(txt.atencao, txt.comentarioVazio);
            return;
        }

        try {
            setEnviando(true);
            const payload = editandoId
                ? {
                    acao: 'editar',
                    avaliacao_id: editandoId,
                    usuario_id: usuario.id,
                    nota: notaSelecionada,
                    comentario: comentario.trim(),
                }
                : {
                    acao: 'criar',
                    usuario_id: usuario.id,
                    atracao_id: atracaoId,
                    nota: notaSelecionada,
                    comentario: comentario.trim(),
                };

            const resp = await fetch(`${API_BASE_URL}/avaliacoes.php`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });
            const dados = await resp.json();
            if (!resp.ok) {
                Alert.alert(txt.erro, dados.erro || txt.erroEnviar);
                return;
            }
            cancelarEdicao();
            await carregarAvaliacoes();
        } catch {
            Alert.alert(txt.erro, txt.erroConexao);
        } finally {
            setEnviando(false);
        }
    };

    const executarExclusao = async (avaliacaoId: number) => {
        if (!usuario) return;
        try {
            const resp = await fetch(`${API_BASE_URL}/avaliacoes.php`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    acao: 'excluir',
                    avaliacao_id: avaliacaoId,
                    usuario_id: usuario.id,
                }),
            });
            if (resp.ok) {
                if (editandoId === avaliacaoId) cancelarEdicao();
                setAvaliacoes((prev) => prev.filter((item) => item.id !== avaliacaoId));
                await carregarAvaliacoes();
            }
        } catch {
            Alert.alert(txt.erro, txt.erroConexao);
        }
    };

    const confirmarExclusao = (avaliacaoId: number) => {
        if (!usuario) return;
        if (typeof window !== 'undefined' && typeof window.confirm === 'function') {
            if (window.confirm(`${txt.excluirTitulo}: ${txt.excluirConfirmacao}`)) {
                executarExclusao(avaliacaoId);
            }
            return;
        }

        Alert.alert(txt.excluirTitulo, txt.excluirConfirmacao, [
            { text: txt.cancelar, style: 'cancel' },
            { text: txt.excluir, onPress: () => executarExclusao(avaliacaoId) },
        ]);
    };





  const marcarUtil = async (avaliacaoId: number) => {
    if (!usuario) {
      Alert.alert(txt.loginNecessarioTitulo, txt.loginNecessarioTexto);
      return;
    }

    setAvaliacoes((prev) =>
      prev.map((item) => {
        if (item.id !== avaliacaoId) return item;
        const jaMarcado = Boolean(Number(item.usuario_marcou_util));
        return {
          ...item,
          usuario_marcou_util: jaMarcado ? 0 : 1,
          uteis: jaMarcado ? Math.max(Number(item.uteis) - 1, 0) : Number(item.uteis) + 1,
        };
      })
    );

    try {
      await fetch(`${API_BASE_URL}/avaliacoes.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          acao: 'util',
          avaliacao_id: avaliacaoId,
          usuario_id: usuario.id,
        }),
      });
    } catch {
      // Ignora erro de rede
    }
  };






    const total = avaliacoes.length;
    const somaNotas = avaliacoes.reduce((acc, item) => acc + Number(item.nota), 0);
    const media = total > 0 ? (somaNotas / total).toFixed(1) : '0.0';

    const contagemPorNota = (estrela: number) =>
        avaliacoes.filter((item) => Number(item.nota) === estrela).length;

    const formatarData = (dataStr: string) => {
        if (!dataStr) return '';
        const [data] = dataStr.split(' ');
        const [ano, mes, dia] = data.split('-');
        return `${dia}/${mes}/${ano}`;
    };

    return (
        <View style={styles.card}>
            <Text style={styles.tituloSecao}>{txt.tituloSecao}</Text>

            <View style={styles.resumoRow}>
                <View style={styles.notaBox}>
                    <Text style={styles.notaGrande}>{media}</Text>
                    <View style={styles.estrelasRow}>
                        {[1, 2, 3, 4, 5].map((n) => (
                            <Ionicons
                                key={n}
                                name={Number(media) >= n - 0.3 ? 'star' : 'star-outline'}
                                size={15}
                                color={COLORS.azulClaro}
                            />
                        ))}
                    </View>
                    <Text style={styles.totalTexto}>
                        {total} {total === 1 ? txt.avaliacaoSingular : txt.avaliacaoPlural}
                    </Text>
                </View>

                <View style={styles.barrasBox}>
                    {[5, 4, 3, 2, 1].map((estrela) => {
                        const qtd = contagemPorNota(estrela);
                        const percentual = total > 0 ? (qtd / total) * 100 : 0;
                        return (
                            <View key={estrela} style={styles.barraLinha}>
                                <View style={styles.barraFundo}>
                                    <View style={[styles.barraPreenchida, { width: `${percentual}%` }]} />
                                </View>
                                <Text style={styles.barraLabel}>{estrela} ★</Text>
                            </View>

                        );
                    })}

                </View>
            </View>

            <View style={styles.formBox}>
                <View style={styles.formHeaderRow}>
                    <Text style={styles.formTitulo}>
                        {editandoId !== null ? txt.editandoAvaliacao : txt.deixeAvaliacao}
                    </Text>
                    {editandoId !== null && (
                        <TouchableOpacity onPress={cancelarEdicao}>
                            <Text style={styles.cancelarEdicaoTexto}>{txt.botaoCancelarEdicao}</Text>
                        </TouchableOpacity>
                    )}
                </View>

                <View style={styles.seletorEstrelas}>
                    {[1, 2, 3, 4, 5].map((n) => (
                        <TouchableOpacity key={n} onPress={() => setNotaSelecionada(n)}>
                            <Ionicons
                                name={n <= notaSelecionada ? 'star' : 'star-outline'}
                                size={28}
                                color={n <= notaSelecionada ? COLORS.amarelo : COLORS.textoSuave}
                            />
                        </TouchableOpacity>
                    ))}
                </View>

                <TextInput
                    style={styles.inputComentario}
                    value={comentario}
                    onChangeText={setComentario}
                    placeholder={txt.placeholder}
                    placeholderTextColor={COLORS.textoSuave}
                    multiline
                />

                <TouchableOpacity
                    style={[styles.botaoEnviar, editandoId !== null && styles.botaoSalvarEdicao]}
                    onPress={enviarAvaliacao}
                    disabled={enviando}
                >
                    {enviando ? (
                        <ActivityIndicator color={COLORS.branco} />
                    ) : (
                        <Text style={styles.botaoEnviarTexto}>
                            {editandoId !== null ? txt.botaoSalvarEdicao : txt.botaoPublicar}
                        </Text>
                    )}
                </TouchableOpacity>
            </View>

            <Text style={styles.subtituloLista}>
                {txt.opinioes} ({total} {total === 1 ? txt.comentarioSingular : txt.comentarioPlural})
            </Text>

            {carregando ? (
                <ActivityIndicator color={COLORS.azulMarinho} style={{ marginVertical: 16 }} />
            ) : total === 0 ? (
                <Text style={styles.semComentarios}>{txt.semComentarios}</Text>
            ) : (






                avaliacoes.map((item) => {
                    const ehDoUsuario = usuario && Number(item.usuario_id) === Number(usuario.id);
                    const jaMarcouUtil = Boolean(Number(item.usuario_marcou_util));

                    return (
                        <View
                            key={item.id}
                            style={[
                                styles.comentarioItem,
                                editandoId === item.id && styles.comentarioItemEditando,
                            ]}
                        >
                            <View style={styles.comentarioTopo}>
                                <View style={styles.estrelasRow}>
                                    {[1, 2, 3, 4, 5].map((n) => (
                                        <Ionicons
                                            key={n}
                                            name={n <= Number(item.nota) ? 'star' : 'star-outline'}
                                            size={14}
                                            color={COLORS.azulClaro}
                                        />
                                    ))}
                                </View>

                                <View style={styles.topoDireita}>
                                    {ehDoUsuario && (
                                        <>
                                            <TouchableOpacity
                                                onPress={() => iniciarEdicao(item)}
                                                style={styles.botaoAcaoComentario}
                                                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                                            >
                                                <Ionicons name="pencil" size={16} color={COLORS.azulClaro} />
                                            </TouchableOpacity>
                                            <TouchableOpacity
                                                onPress={() => confirmarExclusao(item.id)}
                                                style={styles.botaoAcaoComentario}
                                                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                                            >
                                                <Ionicons name="trash-outline" size={16} color={COLORS.vermelho} />
                                            </TouchableOpacity>
                                        </>
                                    )}
                                    <Text style={styles.dataTexto}>{formatarData(item.criado_em)}</Text>
                                </View>
                            </View>

                            <Text style={styles.autorTexto}>{item.autor_nome}</Text>
                            <Text style={styles.comentarioTexto}>{item.comentario}</Text>

                            <TouchableOpacity
                                style={[styles.botaoUtil, jaMarcouUtil && styles.botaoUtilAtivo]}
                                onPress={() => marcarUtil(item.id)}
                            >
                                <Ionicons
                                    name={jaMarcouUtil ? 'thumbs-up' : 'thumbs-up-outline'}
                                    size={14}
                                    color={jaMarcouUtil ? COLORS.azulMarinho : COLORS.textoSuave}
                                />
                                <Text
                                    style={[
                                        styles.botaoUtilTexto,
                                        jaMarcouUtil && styles.botaoUtilTextoAtivo,
                                    ]}
                                >
                                    {txt.util} ({item.uteis})
                                </Text>
                            </TouchableOpacity>
                        </View>
                    );
                })
            )}
        </View>
    );
}






const styles = StyleSheet.create({
    card: {
        backgroundColor: COLORS.branco,
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: COLORS.borda,
        marginTop: 4,
    },
    tituloSecao: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.texto,
        marginBottom: 14,
    },
    resumoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.borda,
    },
    notaBox: {
        alignItems: 'flex-start',
    },
    notaGrande: {
        fontSize: 40,
        fontWeight: '800',
        color: COLORS.azulClaro,
        lineHeight: 44,
    },
    estrelasRow: {
        flexDirection: 'row',
        gap: 2,
        marginTop: 2,
    },
    totalTexto: {
        fontSize: 12,
        color: COLORS.textoSuave,
        marginTop: 4,
    },
    barrasBox: {
        flex: 1,
        gap: 4,
    },
    barraLinha: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    barraFundo: {
        flex: 1,
        height: 6,
        backgroundColor: COLORS.borda,
        borderRadius: 3,
        overflow: 'hidden',
    },
    barraPreenchida: {
        height: '100%',
        backgroundColor: COLORS.textoSuave,
        borderRadius: 3,
    },
    barraLabel: {
        fontSize: 11,
        color: COLORS.textoSuave,
        width: 26,
    },
    formBox: {
        marginTop: 16,
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.borda,
    },
    formHeaderRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    formTitulo: {
        fontSize: 14,
        fontWeight: '700',
        color: COLORS.texto,
    },
    cancelarEdicaoTexto: {
        fontSize: 12,
        fontWeight: '600',
        color: COLORS.vermelho,
    },
    seletorEstrelas: {
        flexDirection: 'row',
        gap: 8,
        marginBottom: 10,
    },
    inputComentario: {
        backgroundColor: COLORS.areia,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: COLORS.borda,
        padding: 12,
        minHeight: 75,
        textAlignVertical: 'top',
        color: COLORS.texto,
        fontSize: 14,
    },
    botaoEnviar: {
        backgroundColor: COLORS.azulMarinho,
        borderRadius: 12,
        paddingVertical: 12,
        alignItems: 'center',
        marginTop: 10,
    },
    botaoSalvarEdicao: {
        backgroundColor: COLORS.azulClaro,
    },
    botaoEnviarTexto: {
        color: COLORS.branco,
        fontWeight: '700',
        fontSize: 14,
    },
    subtituloLista: {
        fontSize: 15,
        fontWeight: '700',
        color: COLORS.texto,
        marginTop: 16,
        marginBottom: 8,
    },
    semComentarios: {
        fontSize: 13,
        color: COLORS.textoSuave,
        fontStyle: 'italic',
        paddingVertical: 8,
    },
    comentarioItem: {
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.borda,
    },
    comentarioItemEditando: {
        backgroundColor: '#F2F9FD',
        paddingHorizontal: 10,
        borderRadius: 10,
    },
    comentarioTopo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    topoDireita: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    dataTexto: {
        fontSize: 11,
        color: COLORS.textoSuave,
    },
    botaoAcaoComentario: {
        padding: 2,
    },
    autorTexto: {
        fontSize: 13,
        fontWeight: '700',
        color: COLORS.texto,
        marginTop: 4,
    },
    comentarioTexto: {
        fontSize: 14,
        color: COLORS.texto,
        marginTop: 4,
        lineHeight: 20,
    },
    botaoUtil: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        gap: 6,
        marginTop: 10,
        paddingHorizontal: 12,
        paddingVertical: 5,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: COLORS.borda,
    },
    botaoUtilTexto: {
        fontSize: 12,
        color: COLORS.textoSuave,
        fontWeight: '600',
    },

      botaoUtilAtivo: {
    backgroundColor: '#E1F1FA',
    borderColor: COLORS.azulClaro,
  },
  botaoUtilTextoAtivo: {
    color: COLORS.azulMarinho,
    fontWeight: '700',
  },

});