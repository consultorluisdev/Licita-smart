# LicitaSmart Design System

Design System unificado para conectar o backend .NET com o frontend React Native.

## Visão Geral

Este design system fornece uma linguagem de design consistente entre o backend (C#/.NET) e o frontend (React Native), garantindo:
- ✅ Experiência visual unificada
- ✅ Manutenção facilitada
- ✅ Componentes reutilizáveis
- ✅ Tema claro/escuro
- ✅ Acessibilidade

## Estrutura de Arquivos

```
design-system/
├─ design-system.json          ← Definição central do design system
├─ react-native-theme.ts      ← Tema React Native
├─ components/               ← Componentes React Native
│  ├─ Button.tsx
│  ├─ Input.tsx
│  └─ Card.tsx
└─ screens/                  ← Telas de exemplo
   └─ ExampleScreen.tsx
```

## Como Usar

### 1. Instalação

```bash
# No seu projeto React Native
npm install @react-navigation/native react-native-paper
# ou com expo
expo install @react-navigation/native react-native-paper
```

### 2. Configuração do Tema

```tsx
import { ThemeProvider } from '@react-navigation/native';
import { LIGHT_THEME, DARK_THEME, setTheme, getCurrentTheme } from './src/LicitaSmart.Api/react-native-theme';

// No App.tsx
import React, { useState } from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { LIGHT_THEME, DARK_THEME } from './src/LicitaSmart.Api/react-native-theme';

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  return (
    <ThemeProvider
      theme={theme === 'light' ? LIGHT_THEME : DARK_THEME}
      dark={theme === 'dark'}
    >
      <NavigationContainer>
        {/* Rotas aqui */}
      </NavigationContainer>
    </ThemeProvider>
  );
}
```

### 3. Usando Componentes

#### Botão

```tsx
import { Button } from './src/LicitaSmart.Api/components/Button';

<Button
  title="Salvar"
  type="default" // ou 'text' ou 'outline'
  onPress={salvar}
  disabled={isLoading}
/>
```

#### Input

```tsx
import { Input } from './src/LicitaSmart.Api/components/Input';

<Input
  label="Nome da Licitação"
  placeholder="Digite o nome..."
  value={nome}
  onChangeText={setNome}
  type="text"
/>
```

#### Card

```tsx
import { Card } from './src/LicitaSmart.Api/components/Card';

<Card elevation="md">
  <Text>Conteúdo do card</Text>
</Card>
```

### 4. Mudando Tema em Tempo Real

```tsx
import { setTheme, getCurrentTheme } from './src/LicitaSmart.Api/react-native-theme';

// Mudar para dark
setTheme('dark');

// Obter tema atual
const current = getCurrentTheme();
```

## Paleta de Cores

| Cor | Hex | Uso |
|-----|-----|-----|
| Primary | `#1A73E8` | Botões principais, links |
| Secondary | `#34A853` | Ações secundárias, status sucesso |
| Dark | `#0D1B2A` | fundo de tela (dark mode) |
| Light | `#F8F9FA` | fundo de tela (light mode) |
| Success | `#34A853` | Estados positivos |
| Error | `#FF1744` | Estados de erro |
| Warning | `#FF8F00` | Avisos e warning |
| Info | `#1E88E5` | Informações |

## Sistema de Tipografia

- **Família**: System (nativo do dispositivo)
- **Tamanhos**: xs(12) → 3xl(40)
- **Pesos**: regular(400), medium(500), bold(700)
- **Line-height**: tight(1.25), normal(1.5), relaxed(1.75)

## Espaçamento

Escala de 0 a 24:
- `0`: sem espaço
- `1`: 4px
- `2`: 8px
- `3`: 12px
- `4`: 16px (padrão)
- `5`: 20px
- `6`: 24px
- `8`: 32px

## Breakpoints Responsivos

| Quebra | Largura Mínima |
|--------|----------------|
| xs | 0px (phones) |
| sm | 640px |
| md | 768px (tablets) |
| lg | 1024px |
| xl | 1280px |
| 2xl | 1536px |

## Tema Claro/Escuro

O design system já vem com temas prontos:

```tsx
// Light mode (padrão)
<ThemeProvider theme={LIGHT_THEME} dark={false} />

// Dark mode
<ThemeProvider theme={DARK_THEME} dark={true} />
```

## Customização

Para adicionar novas cores ou modificar existentes:

1. Edite o `design-system.json`
2. Recompile ou atualize o `react-native-theme.ts`
3. Os componentes usarão as novas cores automaticamente

## Integração com Backend .NET

O design system foi criado para ser consistente com o backend LicitaSmart:

- Cores primárias correspondem ao palette do .NET
- Componentes seguem a mesma hierarquia visual
- Tipografia usa SystemFont para consistência entre plataformas

## Desenvolvimento

Para adicionar um novo componente:

1. Crie um novo arquivo em `components/`
2. Importe `THEME` e `TYPEOF_THEME` do theme
3. Use as constantes de espaço, cores e tipografia do theme
4. Exporte o componente para uso em telas

Exemplo de novo componente:

```tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { THEME } from './react-native-theme';

export const NewComponent = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Conteúdo</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: THEME.spacing[4],
    backgroundColor: THEME.colors.cardBackground,
  },
  text: {
    fontSize: THEME.typography.fontSize.md,
    color: THEME.colors.textPrimary,
  },
});
```

## Licença

Este design system é parte do projeto LicitaSmart e segue os mesmos termos do backend.