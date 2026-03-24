import { AnimatePresence, motion } from 'framer-motion'
import { LeftPanel } from './LeftPanel'
import { CenterPanel } from './CenterPanel'
import { RightPanel } from './RightPanel'
import { useAppStore } from '../../store/useAppStore'

export function AppShell() {
  const canvasVisible = useAppStore(s => s.canvasVisible)

  return (
    <div style={{ display: 'flex', width: '100%', height: '100vh', background: '#0d1117', overflow: 'hidden' }}>
      <LeftPanel />
      <div style={{ flex: 1, display: 'flex', minWidth: 0 }}>
        <CenterPanel />
        <AnimatePresence>
          {canvasVisible && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 420, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: 'easeInOut' }}
              style={{ overflow: 'hidden', flexShrink: 0 }}
            >
              <RightPanel />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
