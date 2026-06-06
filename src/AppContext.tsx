import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'

type Screen = 'landing' | 'experience' | 'fallback'

interface AppState {
  screen: Screen
  setScreen: (s: Screen) => void
}

const AppContext = createContext<AppState | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [screen, setScreen] = useState<Screen>('landing')
  return (
    <AppContext.Provider value={{ screen, setScreen }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp(): AppState {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
