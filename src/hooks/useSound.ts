import { useCallback } from 'react'
import { useProgress } from './useProgress'

// Generate simple tones using Web Audio API instead of mp3 files
function createTone(frequency: number, duration: number, type: OscillatorType = 'sine', volume = 0.3): () => void {
  return () => {
    try {
      const ctx = new AudioContext()
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = type
      osc.frequency.setValueAtTime(frequency, ctx.currentTime)
      gain.gain.setValueAtTime(volume, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start()
      osc.stop(ctx.currentTime + duration)
    } catch { /* AudioContext not available */ }
  }
}

function playCorrectSound() {
  try {
    const ctx = new AudioContext()
    const now = ctx.currentTime
    // Two-note ascending chime
    for (const [freq, time] of [[523, 0], [659, 0.1]] as const) {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, now + time)
      gain.gain.setValueAtTime(0.25, now + time)
      gain.gain.exponentialRampToValueAtTime(0.001, now + time + 0.2)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now + time)
      osc.stop(now + time + 0.3)
    }
  } catch { /* ignore */ }
}

function playWrongSound() {
  try {
    const ctx = new AudioContext()
    const now = ctx.currentTime
    // Low buzz
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'square'
    osc.frequency.setValueAtTime(150, now)
    gain.gain.setValueAtTime(0.15, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start()
    osc.stop(now + 0.3)
  } catch { /* ignore */ }
}

function playCompleteSound() {
  try {
    const ctx = new AudioContext()
    const now = ctx.currentTime
    // Three-note ascending fanfare
    for (const [freq, time] of [[523, 0], [659, 0.12], [784, 0.24]] as const) {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, now + time)
      gain.gain.setValueAtTime(0.2, now + time)
      gain.gain.exponentialRampToValueAtTime(0.001, now + time + 0.4)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now + time)
      osc.stop(now + time + 0.5)
    }
  } catch { /* ignore */ }
}

const SOUNDS: Record<string, () => void> = {
  click: createTone(800, 0.08, 'sine', 0.15),
  correct: playCorrectSound,
  wrong: playWrongSound,
  flip: createTone(600, 0.1, 'sine', 0.1),
  complete: playCompleteSound,
  levelup: playCompleteSound,
}

type SoundName = keyof typeof SOUNDS

export function useSound() {
  const { state } = useProgress()

  const play = useCallback((name: SoundName) => {
    if (!state.settings.soundEnabled) return
    SOUNDS[name]?.()
  }, [state.settings.soundEnabled])

  return { play }
}
