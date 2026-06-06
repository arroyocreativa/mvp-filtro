import { useRef, useState } from 'react'

type PlaybackState = 'idle' | 'loading' | 'playing' | 'paused'

export interface Track {
  title: string
  src: string
}

interface UseAudioPlayerReturn {
  tracks: Track[]
  currentTrack: number
  playbackState: PlaybackState
  play: (trackIndex?: number) => void
  pause: () => void
  selectTrack: (index: number) => void
}

export function useAudioPlayer(tracks: Track[]): UseAudioPlayerReturn {
  const ctxRef = useRef<AudioContext | null>(null)
  const buffersRef = useRef<(AudioBuffer | null)[]>(tracks.map(() => null))
  const sourceRef = useRef<AudioBufferSourceNode | null>(null)
  const startTimeRef = useRef<number>(0)
  const pauseOffsetRef = useRef<number>(0)

  const [currentTrack, setCurrentTrack] = useState(0)
  const [playbackState, setPlaybackState] = useState<PlaybackState>('idle')

  const getOrCreateContext = (): AudioContext => {
    if (!ctxRef.current) ctxRef.current = new AudioContext()
    if (ctxRef.current.state === 'suspended') ctxRef.current.resume()
    return ctxRef.current
  }

  const stopCurrent = () => {
    try { sourceRef.current?.stop() } catch { /* already stopped */ }
    sourceRef.current = null
  }

  const play = async (trackIndex = currentTrack) => {
    const ctx = getOrCreateContext()
    const offset = trackIndex === currentTrack ? pauseOffsetRef.current : 0
    setPlaybackState('loading')

    if (!buffersRef.current[trackIndex]) {
      try {
        const res = await fetch(tracks[trackIndex].src)
        const ab = await res.arrayBuffer()
        buffersRef.current[trackIndex] = await ctx.decodeAudioData(ab)
      } catch {
        setPlaybackState('idle')
        return
      }
    }

    stopCurrent()

    const source = ctx.createBufferSource()
    source.buffer = buffersRef.current[trackIndex]!
    source.connect(ctx.destination)
    source.onended = () => {
      // Only reset if this source is still the active one
      if (sourceRef.current === source) {
        sourceRef.current = null
        pauseOffsetRef.current = 0
        setPlaybackState('idle')
      }
    }
    source.start(0, offset)
    sourceRef.current = source
    startTimeRef.current = ctx.currentTime - offset
    pauseOffsetRef.current = offset
    setCurrentTrack(trackIndex)
    setPlaybackState('playing')
  }

  const pause = () => {
    if (!ctxRef.current || !sourceRef.current) return
    pauseOffsetRef.current = ctxRef.current.currentTime - startTimeRef.current
    stopCurrent()
    setPlaybackState('paused')
  }

  const selectTrack = (index: number) => {
    stopCurrent()
    setCurrentTrack(index)
    pauseOffsetRef.current = 0
    setPlaybackState('idle')
  }

  return { tracks, currentTrack, playbackState, play, pause, selectTrack }
}
