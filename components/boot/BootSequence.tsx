'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { bootMessages } from '@/lib/data'

interface BootSequenceProps {
  onComplete: () => void
}

export default function BootSequence({ onComplete }: BootSequenceProps) {
  const [displayedText, setDisplayedText] = useState('')
  const [isComplete, setIsComplete] = useState(false)
  const cancelledRef = useRef(false)
  const completedRef = useRef(false)

  const finish = useCallback(() => {
    if (completedRef.current) return
    completedRef.current = true
    cancelledRef.current = true
    setIsComplete(true)
    setTimeout(() => {
      onComplete()
    }, 350)
  }, [onComplete])

  useEffect(() => {
    cancelledRef.current = false
    completedRef.current = false

    const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

    const run = async () => {
      let fullText = ''
      for (const message of bootMessages) {
        for (const char of message) {
          if (cancelledRef.current) return
          fullText += char
          setDisplayedText(fullText)
          await sleep(25)
        }
        if (cancelledRef.current) return
        fullText += '\n'
        setDisplayedText(fullText)
        await sleep(160)
      }

      if (cancelledRef.current) return
      await sleep(350)
      finish()
    }

    run()

    const handleKey = () => finish()
    window.addEventListener('keydown', handleKey)

    return () => {
      cancelledRef.current = true
      window.removeEventListener('keydown', handleKey)
    }
  }, [finish])

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={finish}
          className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center cursor-pointer select-none"
        >
          <div className="font-mono text-sm md:text-base lg:text-lg max-w-2xl px-8">
            <pre className="text-green-400 whitespace-pre-wrap">
              {displayedText}
              <span className="terminal-cursor">█</span>
            </pre>
          </div>
          <p className="absolute bottom-8 text-xs font-mono text-white/40">
            Click or press any key to skip
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
