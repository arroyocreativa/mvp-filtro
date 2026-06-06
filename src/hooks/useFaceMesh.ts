import { useRef, useEffect } from 'react'
import type { RefObject } from 'react'

export interface NormalizedLandmark {
  x: number
  y: number
  z: number
}

interface FaceMeshResults {
  multiFaceLandmarks?: NormalizedLandmark[][]
}

// @mediapipe/face_mesh is loaded via <script> tag in index.html.
// It sets window.FaceMesh as a side-effect.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const getWindowFaceMesh = (): any => (window as any).FaceMesh

interface UseFaceMeshReturn {
  landmarksRef: React.MutableRefObject<NormalizedLandmark[] | null>
}

export function useFaceMesh(videoRef: RefObject<HTMLVideoElement>): UseFaceMeshReturn {
  const landmarksRef = useRef<NormalizedLandmark[] | null>(null)
  const faceMeshRef = useRef<unknown>(null)
  const rafIdRef = useRef<number>(0)

  useEffect(() => {
    if (faceMeshRef.current) return // StrictMode guard

    let isSending = false
    let cancelled = false

    async function init() {
      const FaceMesh = getWindowFaceMesh()
      if (!FaceMesh) {
        console.error('window.FaceMesh not available — MediaPipe CDN script may still be loading.')
        return
      }

      if (cancelled) return

      const faceMesh = new FaceMesh({
        locateFile: (file: string) =>
          `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh@0.4.1633559619/${file}`,
      })

      faceMesh.setOptions({
        maxNumFaces: 1,
        refineLandmarks: false,
        minDetectionConfidence: 0.5,
        minTrackingConfidence: 0.5,
      })

      let _firstDetection = false
      faceMesh.onResults((results: FaceMeshResults) => {
        if (results.multiFaceLandmarks?.[0]) {
          if (!_firstDetection) {
            console.log('[useFaceMesh] Landmarks detected! Count:', results.multiFaceLandmarks[0].length)
            _firstDetection = true
          }
          landmarksRef.current = results.multiFaceLandmarks[0]
        } else {
          landmarksRef.current = null
        }
      })

      faceMeshRef.current = faceMesh

      const detect = async () => {
        if (cancelled) return
        const video = videoRef.current
        if (!isSending && video && video.readyState >= 2) {
          isSending = true
          try {
            await faceMesh.send({ image: video })
          } catch {
            // ignore transient errors during detection
          }
          isSending = false
        }
        rafIdRef.current = requestAnimationFrame(detect)
      }

      rafIdRef.current = requestAnimationFrame(detect)
    }

    init()

    return () => {
      cancelled = true
      cancelAnimationFrame(rafIdRef.current)
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ;(faceMeshRef.current as any)?.close?.()
      faceMeshRef.current = null
    }
  }, [videoRef])

  return { landmarksRef }
}
