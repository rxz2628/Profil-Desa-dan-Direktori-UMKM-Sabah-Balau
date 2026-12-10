import { Link } from 'react-router-dom'
import { useProfilDesa } from '../hooks/useProfilDesa'
import Icon from './Icon'
import styles from './Footer.module.css'

const menu = [
  { label: 'Beranda', to: '/' },
  { label: 'Profil Desa', to: '/profil' },
  { label: 'Direktori UMKM', to: '/umkm' },
]

const BELUM_TERSEDIA = 'Belum tersedia'

export default function Footer() {
  const { kontak } = useProfilDesa()
  const nomorTelepon = kontak.telepon ? kontak.telepon.replace(/[^\d+]/g, '') : null

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <p className={styles.brandName}>Desa Sabah Balau</p>
          <p className={styles.brandMeta}>Pemerintah Kabupaten Lampung Selatan</p>
          <address className={styles.address}>{kontak.alamat}</address>
        </div>

        <nav className={styles.column} aria-labelledby="footer-menu">
          <h2 className={styles.heading} id="footer-menu">
            Menu Cepat
          </h2>
          <ul className={styles.menu}>
            {menu.map((item) => (
              <li key={item.to}>
                <Link className={styles.menuLink} to={item.to}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.column}>
          <h2 className={styles.heading}>Kontak &amp; Layanan</h2>
          <ul className={styles.contact}>
            <li>
              <Icon name="mail" size={16} />
              {kontak.email ? (
                <a className={styles.contactLink} href={`mailto:${kontak.email}`}>
                  {kontak.email}
                </a>
              ) : (
                <span>Email: {BELUM_TERSEDIA}</span>
              )}
            </li>
            <li>
              <Icon name="phone" size={16} />
              {nomorTelepon ? (
                <a className={styles.contactLink} href={`tel:${nomorTelepon}`}>
                  {kontak.telepon}
                </a>
              ) : (
                <span>Telepon: {BELUM_TERSEDIA}</span>
              )}
            </li>
            <li className={styles.hours}>
              <Icon name="clock" size={16} />
              <span>
                <span className={styles.hoursLabel}>Jam Operasional:</span>
                {kontak.jamLayanan || BELUM_TERSEDIA}
              </span>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
