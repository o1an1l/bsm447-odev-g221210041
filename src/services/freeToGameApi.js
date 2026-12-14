
// FreeToGame API adresini tek bir yerde tutuyoruz.
const API_URL = 'https://www.freetogame.com/api/games?category=shooter';

// API üzerinden nişancı oyunlarını getiriyoruz.
export async function getShooterGames() {
  const response = await fetch(API_URL);

  // API isteği başarısızsa hata oluşturuyoruz.
  if (!response.ok) {
    throw new Error('Oyunlar alınırken bir sorun oluştu.');
  }

  // API'den gelen JSON verisini JavaScript'e dönüştürüyoruz.
  const games = await response.json();


  // Beklenmeyen bir veri gelirse hata veriyoruz.
  if (!Array.isArray(games)) {
    throw new Error('API geçerli bir oyun listesi döndürmedi.');
  }

  return games;
}
