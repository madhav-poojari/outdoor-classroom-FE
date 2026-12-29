// preparePhoto: before upload, turns a chosen picture into a smaller JPEG (longest side 2000px).
// Drawing it again on a canvas also removes hidden details such as the GPS location.

const MAX_SIDE = 2000;
const TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_BYTES = 10 * 1024 * 1024;

export function scaledSize(width, height, max = MAX_SIDE) {
  const scale = Math.min(1, max / Math.max(width, height));
  return { width: Math.round(width * scale), height: Math.round(height * scale) };
}

export async function preparePhoto(file) {
  if (!TYPES.includes(file.type)) throw new Error("use a JPG, PNG or WebP picture");
  if (file.size > MAX_BYTES) throw new Error("the picture is larger than 10 MB");

  const bitmap = await createImageBitmap(file).catch(() => {
    throw new Error("this picture could not be opened");
  });
  const { width, height } = scaledSize(bitmap.width, bitmap.height);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  context.fillStyle = "#fff"; // JPEG has no see-through parts
  context.fillRect(0, 0, width, height);
  context.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();
  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("this picture could not be converted"))), "image/jpeg", 0.85)
  );
}
