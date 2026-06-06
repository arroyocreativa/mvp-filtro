import { useAudioPlayer } from '../hooks/useAudioPlayer'
import sangreUrl from '../assets/PROMOSangreFeySustancia.mp3'
import bienesUrl from '../assets/PROMOentreBIENESyRAICES.mp3'
import salaUrl from '../assets/PROMOlaSalaenlaRadio.mp3'
import styles from '../styles/AudioNavigator.module.css'

const TRACKS = [
  { title: 'Sangre, Fe y Sustancia', src: sangreUrl },
  { title: 'Entre Bienes y Raíces', src: bienesUrl },
  { title: 'La Sala en la Radio', src: salaUrl },
]

export default function AudioNavigator() {
  const { tracks, currentTrack, playbackState, play, pause, selectTrack } = useAudioPlayer(TRACKS)

  const handlePlayPause = () => {
    if (playbackState === 'playing') {
      pause()
    } else {
      play(currentTrack)
    }
  }

  const handleTrackClick = (index: number) => {
    if (index === currentTrack) {
      handlePlayPause()
    } else {
      selectTrack(index)
      play(index)
    }
  }

  return (
    <div className={styles.navigator}>
      <ul className={styles.trackList}>
        {tracks.map((track, i) => (
          <li
            key={i}
            className={`${styles.trackItem} ${i === currentTrack ? styles.active : ''}`}
            onClick={() => handleTrackClick(i)}
          >
            {track.title}
          </li>
        ))}
      </ul>
      <div className={styles.controls}>
        <button
          className={styles.playButton}
          onClick={handlePlayPause}
          disabled={playbackState === 'loading'}
        >
          {playbackState === 'playing' ? 'Pausa' : 'Play'}
        </button>
        {playbackState === 'loading' && (
          <span className={styles.status}>Cargando...</span>
        )}
      </div>
    </div>
  )
}
