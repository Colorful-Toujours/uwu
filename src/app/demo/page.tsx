'use client'
import { ActionPanel } from '@/components/demo/ActionPanel'
import { Scene } from '@/components/demo/Scene'
import  ColorPicker  from '@/components/demo/ColorPicker'
import { useState } from 'react'
export default function DemoPage() {
  const [color, setColor] = useState<string | null>(null)
  return (
    <main className="min-h-screen bg-neutral-100 p-6">
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1fr_320px]">
        <section className="space-y-4">
          <div>
            <h1 className="text-2xl font-bold">虚拟 IP 场景 Demo</h1>
            <p className="mt-1 text-sm text-neutral-600">
              先把场景、角色、动作状态跑通，后面再接 AI 和真实素材。
            </p>
            <ColorPicker onChange={(color) => setColor(color)} /> 
          </div>
          <Scene color={color} />
        </section>
    {/* 开始 */}
        <aside>
          <ActionPanel />
        </aside>
      </div>
    </main>
  )
}