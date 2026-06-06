import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { useCamera } from '../hooks/useCamera'
import { useFaceMesh } from '../hooks/useFaceMesh'
import HeadphonesOverlay from './HeadphonesOverlay'
import AudioNavigator from './AudioNavigator'
import styles from '../styles/Experience.module.css'

export default function Experience() {
  const { videoRef } = useCamera(true)
  const { landmarksRef } = useFaceMesh(videoRef)

  return (
    <div className={styles.container}>
      <video
        ref={videoRef}
        className={styles.video}
        autoPlay
        muted
        playsInline
      />
      {/*
        Wrap Canvas in our own div so R3F's inline "position:relative" style
        doesn't override our "position:absolute" CSS class (inline > class specificity).
      */}
      <div className={styles.canvas}>
        <Canvas
          style={{ width: '100%', height: '100%' }}
          gl={{ alpha: true }}
          camera={{ fov: 60, near: 0.1, far: 100, position: [0, 0, 5] }}
        >
          {/* No <Environment> — it fetches CDN HDR which fails under COEP require-corp */}
          <ambientLight intensity={1.5} />
          <directionalLight position={[5, 5, 5]} intensity={2} />
          <directionalLight position={[-5, 5, 5]} intensity={1} />
          <Suspense fallback={null}>
            <HeadphonesOverlay landmarksRef={landmarksRef} />
          </Suspense>
        </Canvas>
      </div>
      <div className={styles.navigator}>
        <AudioNavigator />
      </div>
    </div>
  )
}
