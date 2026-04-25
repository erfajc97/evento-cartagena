// All sources are 100%-reliable placeholder services with deterministic seeds.
// Picsum.photos for landscapes, randomuser.me for portraits.
// Easy to swap for real Cartagena art-direction later.

const picsum = (seed: string, w = 1600, h = 1000) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const cartagena = {
  amurallada: picsum("ctg-walls-sunset", 2000, 1200),
  rooftops: picsum("ctg-rooftops", 1800, 1100),
  callesColor: picsum("ctg-streets-color", 1400, 1700),
  bahia: picsum("ctg-bay-sunset", 2000, 1200),
  patio: picsum("ctg-courtyard", 1400, 1700),
  cena: picsum("ctg-dinner-table", 1400, 900),
  velas: picsum("ctg-candles", 1400, 1700),
  cocktail: picsum("ctg-cocktail", 1400, 1700),
  vistaNoche: picsum("ctg-night-view", 1800, 1100),
  hotelLobby: picsum("ctg-sofitel-lobby", 1800, 1100),
  arches: picsum("ctg-arches", 1400, 1700),
  beach: picsum("ctg-caribbean", 1800, 900),
  fountain: picsum("ctg-fountain", 1200, 1500),
  doors: picsum("ctg-colonial-doors", 1200, 1500),
  flowers: picsum("ctg-bougainvillea", 1200, 1500),
};

export const pic = picsum;

// pravatar.cc returns 800x800 portraits — much sharper than randomuser's 128px.
export const portrait = (id: number, size = 800) =>
  `https://i.pravatar.cc/${size}?img=${id}`;
