
import AsyncStorage from '@react-native-async-storage/async-storage';

// Favori oyunları saklayacağımız kayıt anahtarı.
const FAVORITES_KEY = '@FreeShot:favorites';

// Kayıtlı favori oyunları getiriyoruz.
export async function getFavorites() {
  try {
    const storedFavorites = await AsyncStorage.getItem(FAVORITES_KEY);

    // Daha önce kayıt yapılmamışsa boş liste döndürüyoruz.
    return storedFavorites ? JSON.parse(storedFavorites) : [];
  } catch (error) {
    console.log('Favoriler alınırken hata oluştu:', error);
    return [];
  }
}

// Favori oyun listesini telefona kaydediyoruz.
export async function saveFavorites(favorites) {
  try {
    await AsyncStorage.setItem(
      FAVORITES_KEY,
      JSON.stringify(favorites)
    );
  } catch (error) {
    console.log('Favoriler kaydedilirken hata oluştu:', error);
  }
}
