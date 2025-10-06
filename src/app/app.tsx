'use client'

import { Provider } from 'react-redux'
import { store } from '@/store/store'
import Header from '@/components/header'
import { PacketUiProvider } from '@/contexts/packetUiContext'

export default function App({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <PacketUiProvider>
      <Header />
      <main className="max-w-[1152px] mx-auto px-6">
        {children}
      </main>
      </PacketUiProvider>
    </Provider>
  )
}
