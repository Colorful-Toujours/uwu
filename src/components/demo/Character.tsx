'use client'

import { motion } from 'framer-motion'
import type { Character as CharacterType } from '@/store/useSceneStore'
import { SpeechBubble } from './SpeechBubble'

const animationMap = {
  idle: {
    y: [0, -4, 0],
    transition: {
      duration: 1.8,
      repeat: Infinity,
      ease: 'easeInOut' as const,
    },
  },
  happy: {
    scale: [1, 1.08, 1],
    y: [0, -6, 0],
    transition: {
      duration: 0.5,
      repeat: 2,
    },
  },
  sleepy: {
    opacity: [1, 0.75, 1],
    y: [0, 2, 0],
    transition: {
      duration: 1.2,
      repeat: 1,
    },
  },
  crazy: {
    rotate: [0, -8, 8, -8, 0],
    scale: [1, 1.1, 0.95, 1],
    transition: {
      duration: 0.6,
      repeat: 2,
    },
  },
  move: {
    scale: [1, 1.03, 1],
    transition: {
      duration: 0.4,
      repeat: 1,
    },
  },
}

interface Props {
  character: CharacterType
}

export function Character({ character }: Props) {
  const isUser = character.type === 'user'

  return (
    <>
    <motion.div
      animate={{
        left: character.x,
        top: character.y,
        ...animationMap[character.state],
      }}
      transition={{ duration: 0.5 }}
      className="absolute"
      style={{ position: 'absolute' }}
    >
      <div className="relative flex flex-col items-center">
        {character.message ? <SpeechBubble text={character.message} /> : null}
       
        <div
          className={[
            'flex items-center justify-center rounded-3xl border text-sm font-medium shadow-md',
            isUser
              ? 'h-24 w-20 bg-pink-100 border-pink-200'
              : 'h-20 w-20 rounded-full bg-yellow-100 border-yellow-200',
          ].join(' ')}
        >
          {isUser ? '用户IP' : '宠物IP'}
        </div>

        <div className="mt-2 text-xs text-neutral-600">{character.name}</div>
      </div>
    </motion.div>
 </>
    
  )
}