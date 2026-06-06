import logoUrl from '../assets/logo.png'
import AudioNavigator from './AudioNavigator'
import styles from '../styles/Fallback.module.css'

export default function Fallback() {
  return (
    <div className={styles.fallback}>
      <img src={logoUrl} alt="La Chaza Radio" className={styles.logo} />
      <p className={styles.message}>
        La cámara no está disponible. Escucha las piezas:
      </p>
      <AudioNavigator />
    </div>
  )
}
