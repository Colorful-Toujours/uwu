'use client'

import { useSceneStore, type SceneAction } from '@/store/useSceneStore'

const actions: { label: string; value: SceneAction }[] = [
  { label: '摸摸它', value: 'PET' },
  { label: '喂食', value: 'FEED' },
  { label: '一起发癫', value: 'DANCE' },
  { label: '睡觉', value: 'SLEEP' },
  { label: '召唤宠物', value: 'CALL_PET' },
]

export function ActionPanel() {
  const triggerAction = useSceneStore((s) => s.triggerAction)
  const time = useSceneStore((s) => s.time)
  const weather = useSceneStore((s) => s.weather)
  const setTime = useSceneStore((s) => s.setTime)
  const setWeather = useSceneStore((s) => s.setWeather)

  return (
    <div className="space-y-4 rounded-2xl border bg-white p-4 shadow-sm">
      <div>
        <div className="mb-2 text-sm font-semibold">互动动作</div>
        <div className="flex flex-wrap gap-2">
          {actions.map((item) => (
            <button
              key={item.value}
              onClick={() => triggerAction(item.value)}
              className="rounded-xl bg-black px-3 py-2 text-sm text-white"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="mb-2 text-sm font-semibold">场景状态</div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setTime(time === 'day' ? 'night' : 'day')}
            className="rounded-xl border px-3 py-2 text-sm"
          >
            时间：{time}
          </button>
          <button
            onClick={() => setWeather(weather === 'sunny' ? 'rainy' : 'sunny')}
            className="rounded-xl border px-3 py-2 text-sm"
          >
            天气：{weather}
          </button>
        </div>
      </div>
    </div>
  )
}