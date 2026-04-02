'use client'

import { create } from 'zustand'

export type CharacterState = 'idle' | 'happy' | 'sleepy' | 'crazy' | 'move'

export type CharacterType = 'user' | 'pet'

export interface Character {
  id: string
  name: string
  type: CharacterType
  x: number
  y: number
  state: CharacterState
  message: string
}

export type SceneAction = 'PET' | 'FEED' | 'DANCE' | 'SLEEP' | 'CALL_PET'

interface SceneStore {
  user: Character
  pet: Character
  time: 'day' | 'night'
  weather: 'sunny' | 'rainy'
  triggerAction: (action: SceneAction) => void
  setTime: (time: 'day' | 'morning' | 'afternoon' | 'evening' | 'night') => void
  setWeather: (weather: 'sunny' | 'rainy' | 'cloudy' | 'snowy') => void
  clearMessage: (target: 'user' | 'pet') => void
}

export const useSceneStore = create<SceneStore>((set, get) => ({
  user: {
    id: 'user-1',
    name: 'self_ip',
    type: 'user',
    x: 120,
    y: 220,
    state: 'idle',
    message: '',
  },
  pet: {
    id: 'pet-1',
    name: '呼呼',
    type: 'pet',
    x: 380,
    y: 240,
    state: 'idle',
    message: '',
  },
  time: 'day',
  weather: 'sunny',

  setTime: (time) => set({ time }),
  setWeather: (weather) => set({ weather }),

  clearMessage: (target) => {
    const current = get()
    if (target === 'user') {
      set({ user: { ...current.user, message: '' } })
    } else {
      set({ pet: { ...current.pet, message: '' } })
    }
  },

  triggerAction: (action) => {
    const { user, pet } = get()

    switch (action) {
      case 'PET':
        set({
          pet: {
            ...pet,
            x: user.x + 120,
            state: 'happy',
            message: '嘿嘿，被摸到了！',
          },
          user: {
            ...user,
            state: 'happy',
            message: '好乖。',
          },
        })
        break

      case 'FEED':
        set({
          pet: {
            ...pet,
            x: 500,
            y: 250,
            state: 'happy',
            message: '开饭！！',
          },
          user: {
            ...user,
            state: 'idle',
            message: '慢点吃。',
          },
        })
        break

      case 'DANCE':
        set({
          user: {
            ...user,
            state: 'crazy',
            message: '开始发癫！',
          },
          pet: {
            ...pet,
            state: 'crazy',
            message: '汪汪汪！一起！',
          },
        })
        break

      case 'SLEEP':
        set({
          user: {
            ...user,
            state: 'sleepy',
            message: '困了...',
          },
          pet: {
            ...pet,
            state: 'sleepy',
            message: '我也困了...',
          },
          time: 'night',
        })
        break

      case 'CALL_PET':
        set({
          pet: {
            ...pet,
            x: user.x + 100,
            y: user.y + 20,
            state: 'move',
            message: '我来啦！',
          },
          user: {
            ...user,
            state: 'happy',
            message: '过来这边。',
          },
        })
        break
    }

    setTimeout(() => {
      const latest = get()
      set({
        user: { ...latest.user, state: 'idle', message: '' },
        pet: { ...latest.pet, state: 'idle', message: '' },
      })
    }, 1800)
  },
}))