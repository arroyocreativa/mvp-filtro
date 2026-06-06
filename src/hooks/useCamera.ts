import { useRef, useState, useEffect } from 'react'

type CameraPermission = 'idle' | 'pending' | 'granted' | 'denied'

interface UseCameraReturn {
  videoRef: React.RefObject<HTMLVideoElement>
  permission: CameraPermission
  startCamera: () => Promise<'granted' | 'denied'>
}

export function useCamera(autoStart = false): UseCameraReturn {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [permission, setPermission] = useState<CameraPermission>('idle')
  const streamRef = useRef<MediaStream | null>(null)

  const startCamera = async (): Promise<'granted' | 'denied'> => {
    setPermission('pending')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 1280, height: 720, facingMode: 'user' },
        audio: false,
      })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        await videoRef.current.play()
      }
      setPermission('granted')
      return 'granted'
    } catch {
      setPermission('denied')
      return 'denied'
    }
  }

  useEffect(() => {
    if (autoStart) {
      startCamera()
    }
    return () => {
      streamRef.current?.getTracks().forEach(t => t.stop())
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoStart])

  return { videoRef, permission, startCamera }
}
