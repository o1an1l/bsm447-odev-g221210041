
import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';

import GameCard from '../components/games/GameCard';
import EmptyState from '../components/common/EmptyState';
import AppText from '../components/common/AppText';

import colors from '../constants/colors';
import spacing from '../constants/spacing';

import { useFavorites } from '../context/FavoritesContext';

// Kullanıcının favoriye eklediği oyunları gösteren ekran.
export default function FavoritesScreen({ navigation }) {
  // Favori listesine ve yüklenme durumuna erişiyoruz.
  const { favorites, isLoaded } = useFavorites();

  // Kayıtlı favoriler yüklenirken bekleme mesajı gösteriyoruz.
  if (!isLoaded) {
    return (
      <View style={styles.center}>
        <AppText variant="body">Kaydedilen oyunlar yükleniyor...</AppText>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <AppText variant="heading" style={styles.title}>
        Kaydedilen Oyunlar ({favorites.length})
      </AppText>

      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <GameCard
            game={item}
            onPress={() =>
              navigation.navigate('GameDetail', { game: item })
            }
          />
        )}
        ListEmptyComponent={
          <EmptyState
            title="Henüz favorin yok"
            message="Beğendiğin oyunları kalp simgesine basarak buraya ekleyebilirsin."
          />
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.medium,
  },
  center: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    marginBottom: spacing.medium,
  },
});
