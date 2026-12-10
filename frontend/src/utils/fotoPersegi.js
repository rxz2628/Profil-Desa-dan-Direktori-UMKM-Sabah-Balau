// Memotong foto menjadi persegi (1:1, dari tengah) dan mengecilkannya, langsung di browser.
// Hasilnya Blob JPEG, siap diunggah. Foto besar dari HP jadi jauh lebih ringan.
export async function fotoPersegi(file, ukuran = 512) {
  if (!file || !file.type?.startsWith('image/')) {
    throw new Error('File harus berupa gambar (JPG, PNG, atau WebP).')
  }

  const gambar = await bacaGambar(file)
  const sisi = Math.min(gambar.width, gambar.height)
  const sx = (gambar.width - sisi) / 2
  const sy = (gambar.height - sisi) / 2
  const target = Math.min(ukuran, sisi)

  const canvas = document.createElement('canvas')
  canvas.width = target
  canvas.height = target
  const ctx = canvas.getContext('2d')
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(gambar, sx, sy, sisi, sisi, 0, 0, target, target)

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error('Foto gagal diproses.'))),
      'image/jpeg',
      0.88,
    )
  })
}

function bacaGambar(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      URL.revokeObjectURL(url)
      resolve(img)
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('File gambar tidak bisa dibaca.'))
    }
    img.src = url
  })
}

export function blobKeDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = () => reject(new Error('Foto gagal dibaca.'))
    reader.readAsDataURL(blob)
  })
}
