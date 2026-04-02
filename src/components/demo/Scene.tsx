'use client'

import { useSceneStore } from '@/store/useSceneStore'
import { Character } from './Character'

export function Scene() {
  const user = useSceneStore((s) => s.user)
  const pet = useSceneStore((s) => s.pet)
  const time = useSceneStore((s) => s.time)
  const weather = useSceneStore((s) => s.weather)

  const sceneBg =
    time === 'day'
      ? 'bg-gradient-to-b from-sky-100 to-orange-50'
      : 'bg-gradient-to-b from-slate-800 to-slate-900'

  return (
    <div className={`relative h-[420px] overflow-hidden rounded-3xl border ${sceneBg}`}>
      <div className="absolute left-8 top-8 text-sm">
        <div className={time === 'day' ? 'text-neutral-700' : 'text-white'}>
          {time === 'day' ? '白天房间' : '夜晚房间'} · {weather === 'sunny' ? '晴天' : '雨天'}
        </div>
      </div>

      <div className="absolute bottom-0 h-28 w-full bg-white/40 backdrop-blur-sm" />

      <div className="absolute left-[70px] bottom-[70px] h-24 w-32 rounded-2xl bg-white/60 shadow">
        <div className="p-3 text-xs text-neutral-600">沙发</div>
      </div>
      <div className="absolute left-[220px] bottom-[70px] h-24 w-32 rounded-2xl bg-white/60 shadow">
        <div className="p-3 text-xs text-neutral-600">小狗床</div>
      </div>

      <div className="absolute right-[90px] bottom-[80px] h-16 w-16 rounded-full bg-emerald-100 shadow">
        <div className="flex h-full items-center justify-center text-xs text-neutral-700">
          食盆
        </div>
      </div>

      {weather === 'rainy' ? (
        <div className="absolute right-8 top-10 text-3xl opacity-70">🌧️</div>
      ) : (
        <div className="absolute right-8 top-10 text-3xl opacity-70">
          {time === 'day' ? '☀️' : '🌙'}
        </div>
      )}

      <Character character={user} />
      <Character character={pet} />
    </div>
  )
}