const MAX_IMAGE_EDGE_PX = 1280;
const JPEG_QUALITY = 0.85;

interface EncodedImage {
  base64: string;
  mimeType: string;
}

export async function fileToBase64Image(file: File): Promise<EncodedImage> {
  const image = await createImageBitmap(file);
  const longestEdge = Math.max(image.width, image.height);
  const scale = Math.min(1, MAX_IMAGE_EDGE_PX / longestEdge);

  const canvas = document.createElement('canvas');
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);
  canvas.getContext('2d')?.drawImage(image, 0, 0, canvas.width, canvas.height);

  const mimeType = 'image/jpeg';
  const dataUrl = canvas.toDataURL(mimeType, JPEG_QUALITY);
  return { base64: dataUrl.split(',')[1] ?? '', mimeType };
}
