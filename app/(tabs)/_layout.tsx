import type { ComponentProps } from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '@/src/theme/colors';
import { useLanguage } from '@/src/context/LanguageContext';

type IconName = ComponentProps<typeof Ionicons>['name'];

const ICONES: Record<string, [IconName, IconName]> = {
  index: ['compass', 'compass-outline'],
  favoritos: ['heart', 'heart-outline'],
  perfil: ['person', 'person-outline'],
};

const TITULOS_ABAS = {
  pt: { index: 'Explora', favoritos: 'Favoritos', perfil: 'Perfil' },
  en: { index: 'Explore', favoritos: 'Favorites', perfil: 'Profile' },
  es: { index: 'Explorar', favoritos: 'Favoritos', perfil: 'Perfil' },
} as const;

export default function TabsLayout() {
  const lang = typeof useLanguage === 'function' ? (useLanguage() as any) ?? {} : {};
  const idioma: 'pt' | 'en' | 'es' = lang.idioma ?? 'pt';
  const titulos = TITULOS_ABAS[idioma] ?? TITULOS_ABAS.pt;

  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: COLORS.azulMarinho,
        tabBarInactiveTintColor: COLORS.textoSuave,
        tabBarStyle: { backgroundColor: COLORS.branco, borderTopColor: COLORS.borda },
        tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
        tabBarIcon: ({ focused, color, size }) => {
          const [ativo, inativo] = ICONES[route.name] ?? ['ellipse', 'ellipse-outline'];
          return <Ionicons name={focused ? ativo : inativo} size={size} color={color} />;
        },
      })}
    >
      <Tabs.Screen name="index" options={{ title: titulos.index }} />
      <Tabs.Screen name="favoritos" options={{ title: titulos.favoritos }} />
      <Tabs.Screen name="perfil" options={{ title: titulos.perfil }} />
    </Tabs>
  );
}