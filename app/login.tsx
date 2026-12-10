import { useCallback, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as apiService from '../src/services/api';
import { COLORS } from '@/src/theme/colors';
import { useAuth } from '@/src/context/AuthContext';
import { useLanguage } from '@/src/context/LanguageContext';
import { IdiomaApp } from '@/src/i18n/translations';


//const API_BASE_URL = 'http://10.0.2.2/api-roteiro';
import { API_BASE_URL } from '@/src/config/api';

const IDIOMAS_TOPO: IdiomaApp[] = ['pt', 'en', 'es'];

const MENSAGENS_LOGIN = {
  pt: {
    camposVaziosTitulo: 'Campos obrigatórios',
    camposVaziosTexto: 'Preencha seu usuário e sua senha para entrar na sua conta.',
    usuarioVazioTexto: 'Informe seu nome de usuário ou e-mail para continuar.',
    senhaVaziaTexto: 'Digite sua senha para entrar na sua conta.',
    erroLoginTitulo: 'Erro ao entrar',
    erroPadraoTexto: 'Não foi possível fazer login. Verifique seus dados e tente novamente.',
    usuarioInvalido: 'O login não retornou um usuário válido.',
    funcaoIndisponivel: 'A função fazerLogin não foi encontrada em ../src/services/api.',
  },
  en: {
    camposVaziosTitulo: 'Required fields',
    camposVaziosTexto: 'Enter your username and password to sign in to your account.',
    usuarioVazioTexto: 'Enter your username or email to continue.',
    senhaVaziaTexto: 'Enter your password to sign in to your account.',
    erroLoginTitulo: 'Sign-in error',
    erroPadraoTexto: 'Could not sign in. Check your credentials and try again.',
    usuarioInvalido: 'Sign-in did not return a valid user.',
    funcaoIndisponivel: 'The fazerLogin function was not found in ../src/services/api.',
  },
  es: {
    camposVaziosTitulo: 'Campos obligatorios',
    camposVaziosTexto: 'Completa tu usuario y contraseña para iniciar sesión.',
    usuarioVazioTexto: 'Ingresa tu nombre de usuario o correo para continuar.',
    senhaVaziaTexto: 'Escribe tu contraseña para iniciar sesión.',
    erroLoginTitulo: 'Error al iniciar sesión',
    erroPadraoTexto: 'No se pudo iniciar sesión. Revisa tus datos e inténtalo de nuevo.',
    usuarioInvalido: 'El inicio de sesión no devolvió un usuario válido.',
    funcaoIndisponivel: 'No se encontró la función hacerLogin en ../src/services/api.',
  },
} as const;

async function lerRespostaSegura(resposta: Response) {
  const texto = await resposta.text();
  try {
    return JSON.parse(texto);
  } catch {
    throw new Error(
      texto.trim().startsWith('<')
        ? 'O servidor retornou HTML/erro do PHP. Verifique solicitar_codigo.php e conexao.php.'
        : 'Resposta inválida do servidor.'
    );
  }
}
export default function LoginScreen() {
  const router = useRouter();
  const authContext = useAuth() as any;
  const { idioma, alterarIdioma, t } = useLanguage();

  const idiomaAtivo: 'pt' | 'en' | 'es' =
    idioma === 'en' || idioma === 'es' ? idioma : 'pt';
  const msg = MENSAGENS_LOGIN[idiomaAtivo]; const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [carregando, setCarregando] = useState(false);
  const [avisoLogin, setAvisoLogin] = useState('');

  const [modalRecuperacaoVisivel, setModalRecuperacaoVisivel] = useState(false);
  const [etapaRecuperacao, setEtapaRecuperacao] = useState<'email' | 'codigo'>('email');
  const [emailRecuperacao, setEmailRecuperacao] = useState('');
  const [codigoRecuperacao, setCodigoRecuperacao] = useState('');
  const [novaSenha, setNovaSenha] = useState('');
  const [enviandoRecuperacao, setEnviandoRecuperacao] = useState(false);
  const senhaRef = useRef<TextInput>(null);

  useFocusEffect(
    useCallback(() => {
      setUsuario('');
      setSenha('');
      setMostrarSenha(false);
      setAvisoLogin('');
    }, [])
  );
  const handleLogin = async () => {
    const loginLimpo = usuario.trim();
    const senhaLimpa = senha.trim();

    if (!loginLimpo && !senhaLimpa) {
      setAvisoLogin(msg.camposVaziosTexto);
      return;
    }

    if (!loginLimpo) {
      setAvisoLogin(msg.usuarioVazioTexto);
      return;
    }

    if (!senhaLimpa) {
      setAvisoLogin(msg.senhaVaziaTexto);
      return;
    }

    setAvisoLogin('');

    const funcaoLogin = (apiService as any).fazerLogin;
    if (typeof funcaoLogin !== 'function') {
      Alert.alert(msg.erroLoginTitulo, msg.funcaoIndisponivel);
      return;
    }

    const funcaoEntrar =
      authContext?.entrar ?? authContext?.login ?? authContext?.signIn;

    try {
      setCarregando(true);
      const dadosUsuario = await funcaoLogin(loginLimpo, senhaLimpa);

      if (!dadosUsuario?.id) {
        throw new Error(msg.usuarioInvalido);
      }

      if (typeof funcaoEntrar === 'function') {
        await funcaoEntrar({
          ...dadosUsuario,
          foto_perfil: dadosUsuario?.foto_perfil ?? '',
        });
      }

      router.navigate('/(tabs)');
    } catch (erro: any) {
      const detalhe =
        typeof erro?.message === 'string' && erro.message.trim()
          ? erro.message
          : msg.erroPadraoTexto;
      Alert.alert(msg.erroLoginTitulo, detalhe);
    } finally {
      setCarregando(false);
    }
  };

  const abrirModalRecuperacao = () => {
    setEtapaRecuperacao('email');
    setCodigoRecuperacao('');
    setNovaSenha('');
    setModalRecuperacaoVisivel(true);
  };

  const fecharModalRecuperacao = () => {
    if (enviandoRecuperacao) return;
    setModalRecuperacaoVisivel(false);
  };

  const handleSolicitarCodigo = async () => {
    const emailLimpo = emailRecuperacao.trim();
    if (!emailLimpo) {
      Alert.alert(t('erroTitulo'), t('emailPlaceholder'));
      return;
    }

    try {
      setEnviandoRecuperacao(true);
      const resposta = await fetch(`${API_BASE_URL}/solicitar_codigo.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailLimpo }),
      });
      const dados = await lerRespostaSegura(resposta);

      if (!resposta.ok) {
        Alert.alert(t('erroTitulo'), dados.erro || 'Não foi possível enviar o código.');
        return;
      }

      Alert.alert('OK', dados.mensagem || 'Verifique seu e-mail.');
      setEtapaRecuperacao('codigo');
    } catch (erro: any) {
      Alert.alert(t('erroTitulo'), erro?.message || 'Não foi possível falar com o servidor.');
    } finally {
      setEnviandoRecuperacao(false);
    }
  };

  const handleRedefinirSenha = async () => {
    const emailLimpo = emailRecuperacao.trim();
    const codigoLimpo = codigoRecuperacao.trim();

    if (!codigoLimpo || !novaSenha.trim()) {
      Alert.alert(t('erroTitulo'), `${t('senhaPlaceholder')}`);
      return;
    }

    try {
      setEnviandoRecuperacao(true);
      const resposta = await fetch(`${API_BASE_URL}/redefinir_senha.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: emailLimpo,
          codigo: codigoLimpo,
          nova_senha: novaSenha,
        }),
      });
      const dados = await lerRespostaSegura(resposta);

      if (!resposta.ok) {
        Alert.alert(t('erroTitulo'), dados.erro || 'Não foi possível redefinir a senha.');
        return;
      }

      Alert.alert('OK', dados.mensagem || 'Senha redefinida.');
      setModalRecuperacaoVisivel(false);
      setSenha('');
    } catch (erro: any) {
      Alert.alert(t('erroTitulo'), erro?.message || 'Não foi possível falar com o servidor.');
    } finally {
      setEnviandoRecuperacao(false);
    }
  };









  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.blocoPrincipal}>
          <Image
            source={require('../src/assets/images/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />

          <Text style={styles.titulo}>ROTEIRO CAIÇARA</Text>
          <Text style={styles.subtitulo}>BAIXADA SANTISTA</Text>
          <Text style={styles.descricao}>{t('loginSubtitulo')}</Text>

          <View style={styles.formulario}>
            <View style={styles.inputBox}>
              <Ionicons name="person-outline" size={20} color={COLORS.azulMarinho} />
                        <TextInput
                style={styles.input}
                placeholder={t('usuarioPlaceholder')}
                placeholderTextColor="#8A94A6"
                autoCapitalize="none"
                returnKeyType="next"
                submitBehavior="submit"
                onSubmitEditing={() => senhaRef.current?.focus()}
                onKeyPress={(e) => {
                  if (e.nativeEvent.key === 'Enter') {
                    senhaRef.current?.focus();
                  }
                }}
                value={usuario}
                onChangeText={(texto) => {
                  setUsuario(texto);
                  if (avisoLogin) setAvisoLogin('');
                }}
              />
               
            </View>

            <View style={styles.inputBox}>
              <Ionicons name="lock-closed-outline" size={20} color={COLORS.azulMarinho} />
              <TextInput
                ref={senhaRef}
                style={styles.input}
                placeholder={t('senhaPlaceholder')}
                placeholderTextColor="#8A94A6"
                secureTextEntry={!mostrarSenha}
                returnKeyType="go"
                onSubmitEditing={handleLogin}
                value={senha}
                onChangeText={(texto) => {
                  setSenha(texto);
                  if (avisoLogin) setAvisoLogin('');
                  <TextInput
                    ref={senhaRef}
                    style={styles.input}
                    placeholder={t('senhaPlaceholder')}
                    placeholderTextColor="#8A94A6"
                    secureTextEntry={!mostrarSenha}
                    returnKeyType="go"
                    onSubmitEditing={handleLogin}
                    onKeyPress={(e) => {
                      if (e.nativeEvent.key === 'Enter') {
                        handleLogin();
                      }
                    }}
                    value={senha}
                    onChangeText={(texto) => {
                      setSenha(texto);
                      if (avisoLogin) setAvisoLogin('');
                    }}
                  />

                }}
              />
              <TouchableOpacity onPress={() => setMostrarSenha(!mostrarSenha)}>
                <Ionicons
                  name={mostrarSenha ? 'eye-off-outline' : 'eye-outline'}
                  size={20}
                  color="#8A94A6"
                />










              </TouchableOpacity>
            </View>

            {avisoLogin ? (
              <View style={styles.avisoBox}>
                <Ionicons name="alert-circle-outline" size={18} color="#B45309" />
                <Text style={styles.avisoTexto}>{avisoLogin}</Text>
              </View>
            ) : null}

            <TouchableOpacity
              style={[styles.botaoEntrar, carregando && { opacity: 0.7 }]}
              onPress={handleLogin}
              disabled={carregando}
              activeOpacity={0.85}
            >
              {carregando ? (
                <ActivityIndicator color="#FFF" />
              ) : (
                <>
                  <Text style={styles.textoBotaoEntrar}>{t('entrarBtn')}</Text>
                  <Ionicons name="compass-outline" size={20} color="#F5B841" />
                </>
              )}
            </TouchableOpacity>

            <View style={styles.linhaRecuperacao}>
              <Text style={styles.textoRecuperacao}>{t('esqueceuSenha')} </Text>
              <TouchableOpacity onPress={abrirModalRecuperacao}>
                <Text style={styles.linkRecuperacao}>{t('cliqueRedefina')}</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.botaoCadastro}
              onPress={() => router.push('/cadastro')}
            >
              <Text style={styles.textoSecundario}>
                {t('naoTemConta')} <Text style={styles.linkCadastro}>{t('cadastreSe')}</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.barraIdiomaInferior}>
          <Ionicons name="globe-outline" size={16} color={COLORS.azulMarinho || '#12355B'} />
          {IDIOMAS_TOPO.map((sigla) => {
            const ativo = idioma === sigla;
            return (
              <Pressable
                key={sigla}
                onPress={() => alterarIdioma(sigla)}
                style={[styles.botaoIdiomaTopo, ativo && styles.botaoIdiomaTopoAtivo]}
              >
                <Text style={[styles.textoIdiomaTopo, ativo && styles.textoIdiomaTopoAtivo]}>
                  {sigla.toUpperCase()}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>

      <Modal
        visible={modalRecuperacaoVisivel}
        transparent
        animationType="fade"
        onRequestClose={fecharModalRecuperacao}
      >
        <View style={styles.modalFundo}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitulo}>{t('cliqueRedefina')}</Text>
            <Text style={styles.modalDescricao}>
              {etapaRecuperacao === 'email'
                ? t('emailPlaceholder')
                : `${emailRecuperacao.trim()}`}
            </Text>

            {etapaRecuperacao === 'email' ? (
              <>
                <View style={styles.inputBox}>
                  <Ionicons name="mail-outline" size={20} color={COLORS.azulMarinho} />
                  <TextInput
                    style={styles.input}
                    placeholder={t('emailPlaceholder')}
                    placeholderTextColor="#8A94A6"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={emailRecuperacao}
                    onChangeText={setEmailRecuperacao}
                  />
                </View>

                <TouchableOpacity
                  style={styles.botaoModalPrincipal}
                  onPress={handleSolicitarCodigo}
                  disabled={enviandoRecuperacao}
                >
                  {enviandoRecuperacao ? (
                    <ActivityIndicator color="#FFF" />
                  ) : (
                    <Text style={styles.textoBotaoModal}>OK</Text>
                  )}
                </TouchableOpacity>
              </>
            ) : (
              <>
                <View style={styles.inputBox}>
                  <Ionicons name="key-outline" size={20} color={COLORS.azulMarinho} />
                  <TextInput
                    style={styles.input}
                    placeholder="000000"
                    placeholderTextColor="#8A94A6"
                    keyboardType="number-pad"
                    maxLength={6}
                    value={codigoRecuperacao}
                    onChangeText={setCodigoRecuperacao}
                  />
                </View>

                <View style={styles.inputBox}>
                  <Ionicons name="lock-closed-outline" size={20} color={COLORS.azulMarinho} />
                  <TextInput
                    style={styles.input}
                    placeholder={t('senhaPlaceholder')}
                    placeholderTextColor="#8A94A6"
                    secureTextEntry
                    value={novaSenha}
                    onChangeText={setNovaSenha}
                  />
                </View>

                <TouchableOpacity
                  style={styles.botaoModalPrincipal}
                  onPress={handleRedefinirSenha}
                  disabled={enviandoRecuperacao}
                >
                  {enviandoRecuperacao ? (
                    <ActivityIndicator color="#FFF" />
                  ) : (
                    <Text style={styles.textoBotaoModal}>{t('finalizarCadastro')}</Text>
                  )}
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.botaoVoltarEtapa}
                  onPress={() => setEtapaRecuperacao('email')}
                  disabled={enviandoRecuperacao}
                >
                  <Text style={styles.textoVoltarEtapa}>{t('emailPlaceholder')}</Text>
                </TouchableOpacity>
              </>
            )}

            <TouchableOpacity
              style={styles.botaoFecharModal}
              onPress={fecharModalRecuperacao}
              disabled={enviandoRecuperacao}
            >
              <Text style={styles.textoBotaoFechar}>{t('cancelar')}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: COLORS.areia || '#F7F4EC',
  },
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingTop: 48,
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  barraIdiomaInferior: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 6,
    marginTop: 20,
  },
  blocoPrincipal: {
    width: '100%',
  },

  botaoIdiomaTopo: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
  },
  botaoIdiomaTopoAtivo: {
    backgroundColor: COLORS.azulMarinho || '#12355B',
  },
  textoIdiomaTopo: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
  },
  textoIdiomaTopoAtivo: {
    color: '#FFFFFF',
  },
  logo: {
    width: 100,
    height: 100,
    alignSelf: 'center',
    marginBottom: 6,
  },
  titulo: {
    fontSize: 24,
    fontWeight: '800',
    textAlign: 'center',
    color: COLORS.azulMarinho || '#12355B',
    letterSpacing: 1,
  },
  subtitulo: {
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'center',
    color: '#64748B',
    letterSpacing: 2,
    marginBottom: 8,
  },
  descricao: {
    fontSize: 14,
    textAlign: 'center',
    color: '#475569',
    marginBottom: 20,
    lineHeight: 20,
  },
  formulario: {
    gap: 14,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 50,
    gap: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: '#0F172A',
  },
  avisoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FEF3C7',
    borderWidth: 1,
    borderColor: '#F59E0B',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  avisoTexto: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
    color: '#92400E',
    lineHeight: 18,
  },
  botaoEntrar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.azulMarinho || '#12355B',
    height: 52,
    borderRadius: 12,
    gap: 8,
    marginTop: 4,
  },
  textoBotaoEntrar: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  linhaRecuperacao: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginTop: 4,
  },
  textoRecuperacao: {
    fontSize: 14,
    color: '#475569',
  },
  linkRecuperacao: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.azulMarinho || '#12355B',
  },
  botaoCadastro: {
    marginTop: 8,
    alignItems: 'center',
  },
  textoSecundario: {
    fontSize: 14,
    color: '#475569',
  },
  linkCadastro: {
    fontWeight: '700',
    color: COLORS.azulMarinho || '#12355B',
  },
  modalFundo: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    padding: 20,
  },
  modalCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    gap: 12,
  },
  modalTitulo: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.azulMarinho || '#12355B',
  },
  modalDescricao: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
  },
  botaoModalPrincipal: {
    backgroundColor: COLORS.azulMarinho || '#12355B',
    height: 48,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  textoBotaoModal: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  botaoVoltarEtapa: {
    alignItems: 'center',
    paddingVertical: 4,
  },
  textoVoltarEtapa: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.azulMarinho || '#12355B',
  },
  botaoFecharModal: {
    alignItems: 'center',
    paddingVertical: 6,
  },
  textoBotaoFechar: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '600',
  },
});