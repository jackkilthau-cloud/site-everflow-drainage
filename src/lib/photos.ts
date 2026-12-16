const photos = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.jpg', { eager: true });
export const ph = (name: string) => {
  const m = photos[`../assets/photos/${name}.jpg`];
  if (!m) throw new Error(`Missing photo: ${name}`);
  return m.default;
};
