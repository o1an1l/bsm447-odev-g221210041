
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';

import {
  getFavorites,
  saveFavorites,
} from '../storage/favoriteStorage';

// Favori bilgilerini ekranlar arasında paylaşacağımız yapıyı oluşturuyoruz.
const FavoritesContext = createContext();

// Uygulamadaki favori işlemlerini yöneten bileşen.
export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Uygulama açıldığında kayıtlı favorileri yüklüyoruz.
  useEffect(() => {
    const loadFavorites = async () => {
      const storedFavorites = await getFavorites();

      setFavorites(storedFavorites);
      setIsLoaded(true);
    };

    loadFavorites();
  }, []);

  // Favori listesini değiştirdiğimizde telefona kaydediyoruz.
  useEffect(() => {
    if (isLoaded) {
      saveFavorites(favorites);
    }
  }, [favorites, isLoaded]);

  // Bir oyunun favorilerde olup olmadığını kontrol ediyoruz.
  const isFavorite = (gameId) => {
    return favorites.some((game) => game.id === gameId);
  };

  // Oyunu favorilere ekliyor veya favorilerden çıkarıyoruz.
  const toggleFavorite = (game) => {
    setFavorites((currentFavorites) => {
      const alreadyFavorite = currentFavorites.some(
        (favorite) => favorite.id === game.id
      );

      if (alreadyFavorite) {
        return currentFavorites.filter(
          (favorite) => favorite.id !== game.id
        );
      }

      return [...currentFavorites, game];
    });
  };

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        isLoaded,
        isFavorite,
        toggleFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

// Favori bilgilerine ekranlardan kolayca ulaşmamızı sağlıyoruz.
export function useFavorites() {
  return useContext(FavoritesContext);
}
