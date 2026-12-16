import { LazyMotion, MotionConfig, domMax } from 'framer-motion'
import { Route, Routes } from 'react-router-dom'
import { ToastProvider } from './components/ui'
import { Editor } from './pages/Editor'
import { PublicPage } from './pages/PublicPage'

export default function App() {
  return (
    <LazyMotion features={domMax}>
      <MotionConfig reducedMotion="user">
        <ToastProvider>
          <Routes>
            <Route path="/p/*" element={<PublicPage />} />
            <Route path="*" element={<Editor />} />
          </Routes>
        </ToastProvider>
      </MotionConfig>
    </LazyMotion>
  )
}
