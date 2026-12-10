import { useEffect, useState } from 'react'
import { getProfil, profilDesaTampil } from '../api/profil.js'

// Profil desa untuk halaman publik (Beranda, Profil Desa, footer).
// Tampil langsung dengan isi bawaan, lalu diganti data dari backend
// (GET /api/profil) begitu sudah termuat, termasuk hasil edit admin.
export function useProfilDesa() {
  const [profil, setProfil] = useState(profilDesaTampil)

  useEffect(() => {
    let aktif = true
    getProfil()
      .then((data) => {
        if (aktif && data) setProfil(data)
      })
      .catch(() => {
        // Backend tidak bisa dihubungi: tetap pakai isi bawaan.
      })
    return () => {
      aktif = false
    }
  }, [])

  return profil
}
