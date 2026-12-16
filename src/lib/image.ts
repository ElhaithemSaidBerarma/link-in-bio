/** Centre-crops and downsizes a photo to a 128 px JPEG so it fits in a share link. */
export async function fileToAvatar(file: File): Promise<string> {
  if (!/^image\/(png|jpeg|webp|gif)$/.test(file.type)) throw new Error('type')
  if (file.size > 8 * 1024 * 1024) throw new Error('size')
  const url = URL.createObjectURL(file)
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const i = new Image()
      i.onload = () => resolve(i)
      i.onerror = () => reject(new Error('type'))
      i.src = url
    })
    const side = Math.min(img.width, img.height)
    const c = document.createElement('canvas')
    c.width = c.height = 128
    c.getContext('2d')?.drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, 128, 128)
    return c.toDataURL('image/jpeg', 0.72)
  } finally {
    URL.revokeObjectURL(url)
  }
}
