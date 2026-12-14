
import React, { useEffect, useState } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Pressable,
} from 'react-native';

import GameCard from '../components/games/GameCard';
import GameSearch from '../components/games/GameSearch';
import EmptyState from '../components/common/EmptyState';
import AppText from '../components/common/AppText';

import colors from '../constants/colors';
import spacing from '../constants/spacing';

import { getShooterGames } from '../services/freeToGameApi';

// Arama metnini karşılaştırmaya uygun hâle getiriyoruz.
const normalizeText = (value) => {
  return (value || '').toLocaleLowerCase('tr-TR').trim();
};

// Nişancı oyunlarının listelendiği ana ekran.
export default function GamesScreen({ navigation }) {
  const [games, setGames] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // API'den oyunları getiriyoruz.
  const loadGames = async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await getShooterGames();

      // Oyunları çıkış tarihine göre yeniden eskiye sıralıyoruz.
      const sortedGames = [...data].sort((a, b) => {
        const dateA = new Date(a.release_date).getTime();
        const dateB = new Date(b.release_date).getTime();

        // Tarih bilgisi eksikse oyunu listenin sonuna alıyoruz.
        if (Number.isNaN(dateA)) return 1;
        if (Number.isNaN(dateB)) return -1;

        return dateB - dateA;
      });

      setGames(sortedGames);
    } catch (err) {
      setError('Oyunlar yüklenirken bir sorun oluştu.');
    } finally {
      setLoading(false);
    }
  };

  // Ekran ilk açıldığında oyunları yüklüyoruz.
  useEffect(() => {
    loadGames();
  }, []);

  // Oyun adı, yayıncı ve türe göre arama yapıyoruz.
  const filteredGames = games.filter((game) => {
    const search = normalizeText(searchText);

    const title = normalizeText(game.title);
    const publisher = normalizeText(game.publisher);
    const genre = normalizeText(game.genre);

    return (
      title.includes(search) ||
      publisher.includes(search) ||
      genre.includes(search)
    );
  });

  // İlk yükleme sırasında gösterilen ekran.
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.primary} />
        <AppText>Oyunlar yükleniyor...</AppText>
      </View>
    );
  }

  // Oyunlar yüklenemezse hata ekranını gösteriyoruz.
  if (error) {
    return (
      <View style={styles.center}>
        <AppText variant="heading">Bir sorun oluştu</AppText>
        <AppText color={colors.secondaryText}>{error}</AppText>

        <Pressable style={styles.retryButton} onPress={loadGames}>
          <AppText>Tekrar dene</AppText>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <GameSearch
        value={searchText}
        onChangeText={setSearchText}
      />

      <AppText variant="small" color={colors.secondaryText}>
        {filteredGames.length} oyun bulundu
      </AppText>

      <FlatList
        data={filteredGames}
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
            title="Sonuç bulunamadı"
            message="Oyun adı, yayıncı veya oyun türünü kontrol ederek tekrar deneyin."
          />
        }
        ListFooterComponent={
          <AppText
            variant="small"
            color={colors.secondaryText}
            style={styles.attribution}
          >
            Veri: FreeToGame.com
          </AppText>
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
    padding: spacing.large,
    gap: spacing.medium,
  },
  retryButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.large,
    paddingVertical: spacing.medium,
    borderRadius: 10,
  },
  attribution: {
    textAlign: 'center',
    marginVertical: spacing.medium,
  },
});
