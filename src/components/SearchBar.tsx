import { StyleSheet, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '@/src/theme/colors';
import { useLanguage } from '@/src/context/LanguageContext';

interface SearchBarProps {
  value: string;
  onChangeText: (texto: string) => void;
}

export default function SearchBar({ value, onChangeText }: SearchBarProps) {
  const { t } = useLanguage();

  return (
    <View style={styles.container}>
      <Ionicons name="search" size={18} color={COLORS.textoSuave} />
      <TextInput
        style={styles.input}
        placeholder={t('buscarPlaceholder')}
        placeholderTextColor={COLORS.textoSuave}
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.branco,
    marginHorizontal: 20,
    marginBottom: 14,
    paddingHorizontal: 14,
    height: 46,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.borda,
    gap: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: COLORS.texto,
  },
});