export async function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

/** Turns a `data:` URL (e.g. a pending avatar restored from storage) back into an uploadable File. */
export async function dataUrlToFile(dataUrl: string, filename = "avatar"): Promise<File> {
  const res = await fetch(dataUrl);
  const blob = await res.blob();
  const ext = blob.type.split("/")[1] ?? "png";
  return new File([blob], `${filename}.${ext}`, { type: blob.type });
}
