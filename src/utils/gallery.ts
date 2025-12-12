export const galleryImages = {
  img1: require('../assets/images/gallery/pexels-pixabay-163351.jpg'),
  img2: require('../assets/images/gallery/pexels-pixabay-260447.jpg'),
  img3: require('../assets/images/gallery/pexels-scottwebb-136404.jpg'),
  img4: require('../assets/images/gallery/pexels-victorfreitas-841128.jpg'),
  img5: require('../assets/images/gallery/pexels-victorfreitas-1092878.jpg'),
} as any

export function gallery() {
  const keys = Object.keys(galleryImages);
  const random = Math.floor(Math.random() * keys.length);
  return galleryImages?.[keys[random]]
}
