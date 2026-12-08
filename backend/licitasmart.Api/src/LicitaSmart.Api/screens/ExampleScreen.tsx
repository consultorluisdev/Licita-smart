import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Card } from '../components/Card';
import { THEME, TYPEOF_THEME, setTheme, getCurrentTheme } from '../react-native-theme';

export const ExampleScreen: React.FC = () => {
  const [themeName, setThemeName] = useState<'light' | 'dark'>('light');
  const [searchTerm, setSearchTerm] = useState('');
  const [items, setItems] = useState<
    Array<{
      id: string;
      title: string;
      description: string;
      value: string;
    }>
  >([
    {
      id: '1',
      title: 'Licitação 001',
      description: 'Processo licitatório para aquisição de materiais',
      value: 'R$ 50.000,00',
    },
    {
      id: '2',
      title: 'Licitação 002',
      description: 'Contratação de serviços de engenharia',
      value: 'R$ 120.000,00',
    },
    {
      id: '3',
      title: 'Licitação 003',
      description: 'Aquisição de equipamentos de TI',
      value: 'R$ 30.000,00',
    },
  ]);

  const toggleTheme = () => {
    const newTheme = themeName === 'light' ? 'dark' : 'light';
    setThemeName(newTheme);
    setTheme(newTheme);
  };

  const theme = TYPEOF_THEME();

  return (
    <View style={styles.screen}>
      {/* Header com tema */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>LicitaSmart Mobile</Text>
        <Text style={styles.headerSubtitle}>Gerencie licitações</Text>
        <Button
          title={themeName === 'light' ? 'Dark' : 'Light'}
          type="text"
          onPress={toggleTheme}
          width={80}
        />
      </View>

      {/* Conteúdo principal */}
      <ScrollView contentContainerStyle={styles.content}>
        {/* Barra de busca */}
        <Card style={styles.card}>
          <Input
            label="Buscar licitação"
            placeholder="Digite o número do processo ou objeto..."
            value={searchTerm}
            onChangeText={setSearchTerm}
            type="text"
            disabled={false}
          />
        </Card>

        {/* Lista de licitações */}
        {items.map((item) => (
          <Card key={item.id} style={styles.card} elevation="md">
            <View style={styles.itemContent}>
              <Text style={styles.itemTitle}>{item.title}</Text>
              <Text style={styles.itemDescription}>
                {item.description}
              </Text>
              <View style={styles.itemActions}>
                <Text style={styles.itemValue}>Valor: {item.value}</Text>
                {/* Botões de ação poderiam ir aqui */}
              </View>
            </View>
          </Card>
        ))}

        {/* Estado vazio */}
        {items.length === 0 && (
          <Text style={styles.emptyState}>
            Nenhuma licitação encontrada
          </Text>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: THEME.colors.background,
  },
  header: {
    padding: 16,
    backgroundColor: THEME.colors.cardBackground,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border,
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: THEME.typography.fontSize.xl,
    fontWeight: THEME.typography.fontWeight.bold,
    color: THEME.colors.textPrimary,
  },
  headerSubtitle: {
    fontSize: THEME.typography.fontSize.sm,
    color: THEME.colors.textSecondary,
  },
  content: {
    padding: 16,
    flexGrow: 1,
  },
  card: {
    marginBottom: 12,
  },
  itemContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemTitle: {
    fontSize: THEME.typography.fontSize.md,
    fontWeight: THEME.typography.fontWeight.medium,
    color: THEME.colors.textPrimary,
  },
  itemDescription: {
    fontSize: THEME.typography.fontSize.sm,
    color: THEME.colors.textSecondary,
    marginVertical: 4,
  },
  itemActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemValue: {
    fontSize: THEME.typography.fontSize.sm,
    color: THEME.colors.success,
    fontWeight: THEME.typography.fontWeight.medium,
  },
  emptyState: {
    padding: 24,
    textAlign: 'center',
    color: THEME.colors.textDisabled,
    marginTop: 40,
  },
});

export default ExampleScreen;