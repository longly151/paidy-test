import React, { useState } from 'react';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { Text, View } from '@/components';
import { useTodoStore, useAuthStore } from '@/containers/store';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export interface HomeProps {}

const ListEmptyComponent = () => {
  const { t } = useTranslation();
  return (
    <View className="flex-1 justify-center items-center mb-4">
      <Text className="text-lg text-center text-grey2">{t('main.noTodo')}</Text>
    </View>
  );
};

const Home: React.FC<HomeProps> = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const [inputText, setInputText] = useState('');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const { todos, addTodo, removeTodo, updateTodo } = useTodoStore();
  const { logout } = useAuthStore();

  const handleAddTodo = () => {
    if (inputText.trim()) {
      addTodo(inputText.trim());
      setInputText('');
    }
  };

  const handleUpdateTodo = () => {
    if (selectedIndex !== null && inputText.trim()) {
      updateTodo(selectedIndex, inputText.trim());
      setSelectedIndex(null);
      setInputText('');
    }
  };

  const handleClearEdit = () => {
    setSelectedIndex(null);
    setInputText('');
  };

  const handleTodoOnPress = (index: number, text: string) => {
    if (selectedIndex === index) {
      handleClearEdit();
    } else {
      setSelectedIndex(index);
      setInputText(text);
    }
  };

  const handleDeleteTodo = (index: number) => {
    removeTodo(index);
    if (selectedIndex === index) {
      handleClearEdit();
    } else if (selectedIndex !== null && selectedIndex > index) {
      // Adjust editing index if an item before it was deleted
      setSelectedIndex(selectedIndex - 1);
    }
  };

  const renderItem = ({ item, index }: { item: string; index: number }) => {
    const isSelected = selectedIndex === index;

    return (
      <TouchableOpacity
        className={`my-1.5 rounded-3xl px-4 py-3 bg-card border ${
          isSelected ? 'border-primary' : 'border-card'
        }`}
        onPress={() => handleTodoOnPress(index, item)}
        activeOpacity={0.7}
      >
        <View className="flex-row items-center">
          <View className="w-5 h-5 bg-primary rounded-full mr-3" />
          <Text className="flex-1 text-base text-grey0">{item}</Text>
          <TouchableOpacity
            className="p-2"
            onPress={() => {
              handleDeleteTodo(index);
            }}
          >
            <Text className="uppercase text-grey2">{t('common.remove')}</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  const isUpdateMode = selectedIndex !== null;

  return (
    <SafeAreaView className="flex-1">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <View className="flex-row justify-between items-center mx mt-4 mb-2">
          <Text className="text-2xl font-bold text-primary">
            {`${t('main.todo')}:`}
          </Text>
          <TouchableOpacity
            onPress={logout}
            className="px-4 py-3 rounded-lg bg-card"
          >
            <Text className="font-semibold">{t('auth.logout')}</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={todos}
          renderItem={renderItem}
          keyExtractor={(_, index) => index.toString()}
          contentContainerClassName="mx flex-1"
          className="flex-1"
          ListEmptyComponent={ListEmptyComponent}
        />
        <View className="flex-row p-4 mx-4 my-2 rounded-3xl bg-card">
          <TextInput
            className="flex-1 text-base px-3 border-b border-grey6 rounded-lg mr-2 color-text"
            value={inputText}
            onChangeText={setInputText}
            placeholder={t('main.enterHere')}
            placeholderTextColor={theme.colors.grey3}
            onSubmitEditing={isUpdateMode ? handleUpdateTodo : handleAddTodo}
          />
          <TouchableOpacity
            className="px-6 py-4 rounded-3xl justify-center items-center"
            style={{ backgroundColor: theme.colors.primary }}
            onPress={isUpdateMode ? handleUpdateTodo : handleAddTodo}
            disabled={!inputText.trim()}
          >
            <Text className="color-white font-bold text-base uppercase">
              {isUpdateMode ? t('common.update') : t('common.add')}
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default Home;
