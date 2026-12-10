import { useEffect } from 'react'
import Icon from '../components/Icon'
import { useProfilDesa } from '../hooks/useProfilDesa'
import styles from './ProfilDesa.module.css'

const formatAngka = (value) => new Intl.NumberFormat('id-ID').format(value)

const BELUM_TERSEDIA = 'Belum tersedia'

function FotoOrang({ orang, besar = false }) {
  if (orang.photoUrl) {
    return (
      <img
        className={besar ? styles.fotoBesar : styles.foto}
        src={orang.photoUrl}
        alt={`Foto ${orang.nama}`}
        loading="lazy"
      />
    )
  }

  return (
    <span
      className={besar ? styles.fotoKosongBesar : styles.fotoKosong}
      aria-hidden="true"
    >
      <Icon name="user" size={besar ? 38 : 30} strokeWidth={1.5} />
    </span>
  )
}

export default function ProfilDesa() {
  useEffect(() => {
    document.title = 'Profil Desa — Desa Sabah Balau'
  }, [])

  const profilDesa = useProfilDesa()
  const { demografi, geografis } = profilDesa
  const { pimpinan, perangkat } = profilDesa.struktur

  return (
    <>
      {/* ============ KEPALA HALAMAN ============ */}
      <section className={styles.head}>
        <div className={styles.container}>
          <h1>Profil Desa Sabah Balau</h1>
          <p className={styles.headLead}>{profilDesa.ringkasan}</p>

          <ul className={styles.headStats}>
            <li className={styles.headStat}>
              <span className={styles.headStatIcon}>
                <Icon name="layers" size={22} />
              </span>
              <div>
                <p className={styles.headStatLabel}>Luas Wilayah</p>
                <p className={styles.headStatValue}>
                  {geografis.luas ?? BELUM_TERSEDIA}
                </p>
              </div>
            </li>
            <li className={styles.headStat}>
              <span className={styles.headStatIcon}>
                <Icon name="users" size={22} />
              </span>
              <div>
                <p className={styles.headStatLabel}>Jumlah Penduduk</p>
                <p className={styles.headStatValue}>
                  {demografi.jumlahPenduduk != null
                    ? `${formatAngka(demografi.jumlahPenduduk)} Jiwa`
                    : BELUM_TERSEDIA}
                </p>
              </div>
            </li>
            <li className={styles.headStat}>
              <span className={styles.headStatIcon}>
                <Icon name="mapPin" size={22} />
              </span>
              <div>
                <p className={styles.headStatLabel}>Dusun</p>
                <p className={styles.headStatValue}>
                  {geografis.jumlahDusun != null
                    ? `${geografis.jumlahDusun} Dusun`
                    : BELUM_TERSEDIA}
                </p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* ============ STRUKTUR ORGANISASI ============ */}
      <section
        className={styles.struktur}
        id="struktur"
        aria-labelledby="judul-struktur"
      >
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <h2 id="judul-struktur">
              Struktur Organisasi Pemerintahan Desa Sabah Balau
            </h2>
            {profilDesa.periode && (
              <p className={styles.masaBakti}>
                Masa Bakti :<span>Periode {profilDesa.periode}</span>
              </p>
            )}
          </div>

          <div className={styles.pimpinanGrid}>
            <article className={`${styles.personCard} ${styles.leadCard}`}>
              <div className={styles.leadProfile}>
                <FotoOrang orang={pimpinan} besar />
                <div>
                  <span className={styles.unitBadge}>{pimpinan.unit}</span>
                  <h3>{pimpinan.nama}</h3>
                  <p className={styles.personRole}>{pimpinan.jabatan}</p>
                  <p className={styles.leadDesc}>{pimpinan.deskripsi}</p>
                </div>
              </div>

              {pimpinan.email && (
                <a
                  className={styles.emailBar}
                  href={`mailto:${pimpinan.email}`}
                >
                  <Icon name="mail" size={15} />
                  {pimpinan.email}
                </a>
              )}
            </article>

            {perangkat.slice(0, 2).map((orang) => (
              <article className={styles.personCard} key={orang.jabatan}>
                <div className={styles.photoWrap}>
                  <FotoOrang orang={orang} />
                  <span className={styles.unitTag}>{orang.unit}</span>
                </div>
                <h3>{orang.nama}</h3>
                <p className={styles.personRole}>{orang.jabatan}</p>
                <p className={styles.personDesc}>{orang.deskripsi}</p>
              </article>
            ))}
          </div>

          <div className={styles.staffGrid}>
            {perangkat.slice(2).map((orang) => (
              <article className={styles.personCard} key={orang.jabatan}>
                <div className={styles.photoWrap}>
                  <FotoOrang orang={orang} />
                  <span className={styles.unitTag}>{orang.unit}</span>
                </div>
                <h3>{orang.nama}</h3>
                <p className={styles.personRole}>{orang.jabatan}</p>
                <p className={styles.personDesc}>{orang.deskripsi}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PETA & DEMOGRAFI ============ */}
      <section
        className={styles.peta}
        id="peta"
        aria-labelledby="judul-peta"
      >
        <div className={styles.container}>
          <h2 className={styles.petaTitle} id="judul-peta">
            Peta Wilayah Desa Sabah Balau
          </h2>

          <div className={styles.petaGrid}>
            <div className={styles.mapCard}>
              {/* Peta Google Maps: pencarian nama desa menampilkan garis batas wilayah desa. */}
              <iframe
                title="Peta wilayah Desa Sabah Balau"
                src="https://maps.google.com/maps?q=Sabah+Balau,+Tanjung+Bintang,+Lampung+Selatan&z=13&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <span className={styles.mapTag}>
                <Icon name="mapPin" size={15} />
                Desa Sabah Balau · 18.01.05.2008
              </span>
              <a
                className={styles.mapAction}
                href="https://www.google.com/maps/search/?api=1&query=Sabah+Balau+Tanjung+Bintang+Lampung+Selatan"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Buka peta wilayah Desa Sabah Balau di Google Maps"
              >
                <Icon name="search" size={14} />
                Buka di Google Maps
              </a>
              {geografis.luas && (
                <span className={styles.mapInfo}>
                  Luas wilayah {geografis.luas}
                  {geografis.jumlahDusun != null && ` · ${geografis.jumlahDusun} dusun`}
                  <small>Sumber: BPS, Kecamatan Tanjung Bintang Dalam Angka 2025</small>
                </span>
              )}
            </div>

            <div className={`${styles.demografiCard} ${styles.totalCard}`}>
              <h3>Jumlah Penduduk</h3>
              <p className={styles.totalValue}>
                {demografi.jumlahPenduduk != null
                  ? `${formatAngka(demografi.jumlahPenduduk)} Jiwa`
                  : BELUM_TERSEDIA}
              </p>
              {demografi.jumlahPenduduk != null && (
                <p className={styles.totalSumber}>
                  Estimasi pertengahan 2024. Sumber: BPS, Kecamatan Tanjung Bintang
                  Dalam Angka 2025
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
