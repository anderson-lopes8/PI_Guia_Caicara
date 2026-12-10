import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { cadastrarUsuario } from '@/src/services/api';
import { COLORS } from '@/src/theme/colors';
import { useLanguage } from '@/src/context/LanguageContext';

const TEXTOS_CADASTRO = {
  pt: {
    tituloHeader: 'Criar conta',
    titulo: 'Criar sua conta',
    subtitulo: 'Cadastre-se para salvar suas atrações favoritas na Baixada Santista.',
    nomeCompleto: 'Nome completo',
    usuario: 'Nome de usuário',
    email: 'E-mail',
    senha: 'Senha',
    confirmarSenha: 'Confirmar senha',
    botaoSalvar: 'Finalizar cadastro',
    voltarLogin: 'Já tenho conta — Voltar para o login',
    atencao: 'Atenção',
    preenchaCampos: 'Preencha todos os campos para criar sua conta.',
    senhasDiferentes: 'As senhas não coincidem. Digite a mesma senha nos dois campos.',
    contaCriadaTitulo: 'Conta criada!',
    contaCriadaMensagem: 'Agora faça login com seu usuário e senha.',
    irParaLogin: 'Ir para o login',
    erroCadastroTitulo: 'Erro no cadastro',
    erroPadrao: 'Não foi possível concluir o cadastro. Tente novamente.',
  },
  en: {
    tituloHeader: 'Create account',
    titulo: 'Create your account',
    subtitulo: 'Sign up to save your favorite attractions in Baixada Santista.',
    nomeCompleto: 'Full name',
    usuario: 'Username',
    email: 'Email',
    senha: 'Password',
    confirmarSenha: 'Confirm password',
    botaoSalvar: 'Complete sign up',
    voltarLogin: 'Already have an account — Back to login',
    atencao: 'Warning',
    preenchaCampos: 'Please fill in all fields to create your account.',
    senhasDiferentes: 'Passwords do not match. Enter the same password in both fields.',
    contaCriadaTitulo: 'Account created!',
    contaCriadaMensagem: 'Now sign in with your username and password.',
    irParaLogin: 'Go to login',
    erroCadastroTitulo: 'Sign up error',
    erroPadrao: 'Could not complete sign up. Please try again.',
  },
  es: {
    tituloHeader: 'Crear cuenta',
    titulo: 'Crear tu cuenta',
    subtitulo: 'Regístrate para guardar tus atracciones favoritas en la Baixada Santista.',
    nomeCompleto: 'Nombre completo',
    usuario: 'Nombre de usuario',
    email: 'Correo electrónico',
    senha: 'Contraseña',
    confirmarSenha: 'Confirmar contraseña',
    botaoSalvar: 'Finalizar registro',
    voltarLogin: 'Ya tengo cuenta — Volver al inicio de sesión',
    atencao: 'Atención',
    preenchaCampos: 'Completa todos los campos para crear tu cuenta.',
    senhasDiferentes: 'Las contraseñas no coinciden. Escribe la misma contraseña en ambos campos.',
    contaCriadaTitulo: '¡Cuenta creada!',
    contaCriadaMensagem: 'Ahora inicia sesión con tu usuario y contraseña.',
    irParaLogin: 'Ir al inicio de sesión',
    erroCadastroTitulo: 'Error en el registro',
    erroPadrao: 'No se pudo completar el registro. Inténtalo de nuevo.',
  },
} as const;

export default function CadastroScreen() {
  const router = useRouter();
  const { idioma } = useLanguage();
  const idiomaAtivo: 'pt' | 'en' | 'es' =
    idioma === 'en' || idioma === 'es' ? idioma : 'pt';
  const textos = TEXTOS_CADASTRO[idiomaAtivo];

  const [nome, setNome] = useState('');
  const [usuario, setUsuario] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [avisoCadastro, setAvisoCadastro] = useState('');

  const limparAviso = () => {
    if (avisoCadastro) setAvisoCadastro('');
  };

  const handleCadastro = async () => {
    if (!nome.trim() || !usuario.trim() || !email.trim() || !senha.trim() || !confirmarSenha.trim()) {
      setAvisoCadastro(textos.preenchaCampos);
      return;
    }

    if (senha !== confirmarSenha) {
      setAvisoCadastro(textos.senhasDiferentes);
      return;
    }

    setAvisoCadastro('');

    try {
      setCarregando(true);
      await cadastrarUsuario(nome.trim(), usuario.trim(), email.trim(), senha);
      Alert.alert(textos.contaCriadaTitulo, textos.contaCriadaMensagem, [
        { text: textos.irParaLogin, onPress: () => router.back() },
      ]);
    } catch (erro: any) {
      const mensagemErro =
        typeof erro?.message === 'string' && erro.message.trim()
          ? erro.message
          : textos.erroPadrao;
      setAvisoCadastro(mensagemErro);
    } finally {
      setCarregando(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Stack.Screen options={{ title: textos.tituloHeader, headerShadowVisible: false }} />
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.titulo}>{textos.titulo}</Text>
        <Text style={styles.subtitulo}>{textos.subtitulo}</Text>

        <View style={styles.formulario}>
          <View style={styles.inputBox}>
            <Ionicons name="id-card-outline" size={20} color={COLORS.azulMarinho} />
            <TextInput
              style={styles.input}
              placeholder={textos.nomeCompleto}
              placeholderTextColor="#8A94A6"
              value={nome}
              onChangeText={(texto) => {
                setNome(texto);
                limparAviso();
              }}
            />
          </View>

          <View style={styles.inputBox}>
            <Ionicons name="person-outline" size={20} color={COLORS.azulMarinho} />
            <TextInput
              style={styles.input}
              placeholder={textos.usuario}
              placeholderTextColor="#8A94A6"
              autoCapitalize="none"
              value={usuario}
              onChangeText={(texto) => {
                setUsuario(texto);
                limparAviso();
              }}
            />
          </View>

          <View style={styles.inputBox}>
            <Ionicons name="mail-outline" size={20} color={COLORS.azulMarinho} />
            <TextInput
              style={styles.input}
              placeholder={textos.email}
              placeholderTextColor="#8A94A6"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={(texto) => {
                setEmail(texto);
                limparAviso();
              }}
            />
          </View>

          <View style={styles.inputBox}>
            <Ionicons name="lock-closed-outline" size={20} color={COLORS.azulMarinho} />
            <TextInput
              style={styles.input}
              placeholder={textos.senha}
              placeholderTextColor="#8A94A6"
              secureTextEntry
              value={senha}
              onChangeText={(texto) => {
                setSenha(texto);
                limparAviso();
              }}
            />
          </View>

          <View style={styles.inputBox}>
            <Ionicons name="shield-checkmark-outline" size={20} color={COLORS.azulMarinho} />
            <TextInput
              style={styles.input}
              placeholder={textos.confirmarSenha}
              placeholderTextColor="#8A94A6"
              secureTextEntry
              value={confirmarSenha}
              onChangeText={(texto) => {
                setConfirmarSenha(texto);
                limparAviso();
              }}
            />
          </View>

          {avisoCadastro ? (
            <View style={styles.avisoBox}>
              <Ionicons name="alert-circle-outline" size={18} color="#B45309" />
              <Text style={styles.avisoTexto}>{avisoCadastro}</Text>
            </View>
          ) : null}

          <TouchableOpacity
            style={[styles.botaoSalvar, carregando && { opacity: 0.7 }]}
            onPress={handleCadastro}
            disabled={carregando}
            activeOpacity={0.85}
          >
            {carregando ? (
              <ActivityIndicator color="#FFF" />
            ) : (
              <Text style={styles.textoBotao}>{textos.botaoSalvar}</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity style={styles.botaoVoltar} onPress={() => router.back()}>
            <Text style={styles.textoVoltar}>{textos.voltarLogin}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: COLORS.areia },
  container: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  titulo: { fontSize: 26, fontWeight: '800', color: '#14213D' },
  subtitulo: { fontSize: 14, color: '#6C757D', marginTop: 6, marginBottom: 24 },
  formulario: { gap: 12 },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 52,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 10,
  },
  input: { flex: 1, fontSize: 15, color: COLORS.texto },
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
  botaoSalvar: {
    backgroundColor: COLORS.azulMarinho,
    height: 54,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  textoBotao: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  botaoVoltar: { marginTop: 12, alignItems: 'center', paddingVertical: 8 },
  textoVoltar: { color: COLORS.azulMarinho, fontWeight: '600', fontSize: 14 },
});