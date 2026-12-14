
import React from 'react';
import {
  View,
  Image,
  StyleSheet,
  Pressable,
} from 'react-native';

import AppText from '../common/AppText';
import PlatformBadge from './PlatformBadge';

import colors from '../../constants/colors';
import spacing from '../../constants/spacing';

import { useFavorites } from '../../context/FavoritesContext';

// Oyun kartını oluşturan bileşen.
export default function GameCard({ game, onPress }) {
  // Favori işlemlerine erişiyoruz.
  const { isFavorite, toggleFavorite } = useFavorites();

  // Oyunun favorilerde olup olmadığını kontrol ediyoruz.
  const favorite = isFavorite(game.id);

  return (
    <View style={styles.card}>
      <Pressable onPress={onPress}>
        <Image
          source={{ uri: game.thumbnail }}
          style={styles.image}
          resizeMode="cover"
        />

        <View style={styles.info}>
          <AppText variant="heading" numberOfLines={1}>
            {game.title}
          </AppText>

          <AppText variant="small" color={colors.secondaryText}>
            {game.genre}
          </AppText>

          <PlatformBadge platform={game.platform} />
        </View>
      </Pressable>

      {/* Favori ekleme ve çıkarma butonu. */}
      <Pressable
        style={styles.favoriteButton}
        onPress={() => toggleFavorite(game)}
        hitSlop={8}
      >
        <AppText style={styles.favoriteIcon}>
          {favorite ? '♥' : '♡'}
        </AppText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: spacing.medium,
  },
  image: {
    width: '100%',
    height: 180,
  },
  info: {
    padding: spacing.medium,
    gap: spacing.small,
  },
  favoriteButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  favoriteIcon: {
    color: '#FFFFFF',
    fontSize: 28,
    lineHeight: 32,
  },
});
