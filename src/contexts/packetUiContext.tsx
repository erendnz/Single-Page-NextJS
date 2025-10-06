import React, { createContext, useContext, useState, ReactNode } from 'react'

type PacketUiState = {
  activeTab: string
  setActiveTab: (t: string) => void
  openDropdownKey: string | null
  setOpenDropdownKey: (k: string | null) => void
}

const PacketUiContext = createContext<PacketUiState | undefined>(undefined)

export function PacketUiProvider({ children }: { children: ReactNode }) {
  const [activeTab, setActiveTab] = useState<string>('menstrüel')
  const [openDropdownKey, setOpenDropdownKey] = useState<string | null>(null)

  return (
    <PacketUiContext.Provider value={{ activeTab, setActiveTab, openDropdownKey, setOpenDropdownKey }}>
      {children}
    </PacketUiContext.Provider>
  )
}

export function usePacketUi() {
  const c = useContext(PacketUiContext)
  if (!c) throw new Error('usePacketUi must be used within PacketUiProvider')
  return c
}
