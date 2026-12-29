// Vite discovers files at build time. Keep each model's images independent.
const modules = import.meta.glob('../assets/showcase/*/*.{png,jpg,jpeg,webp,avif,PNG,JPG,JPEG,WEBP,AVIF}', {
  eager: true,
  import: 'default',
});

function collection(version) {
  return Object.entries(modules)
    .filter(([path]) => path.includes('/flanora-' + version + '/'))
    .sort(([a], [b]) => a.localeCompare(b, 'en', { numeric: true }))
    .map(([path, url]) => ({ id: path, url, title: path.split('/').pop() }));
}

export const v1Images = collection('v1');
// Reserve the cube preview outside the 60 gallery samples.
export const v2Images = collection('v2').filter(image => image.title !== '1bhk-12.png');
export const previewImages = collection('v2.1');

export function featured(images, filename, fallback) {
  if (!images.length) return undefined;
  return (images.find(image => image.title === filename) ?? images[fallback % images.length])?.url;
}
