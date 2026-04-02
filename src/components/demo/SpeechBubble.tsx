'use client'

interface Props {
  text: string
}

export function SpeechBubble({ text }: Props) {
  return (
    <div className="absolute -top-14 whitespace-nowrap rounded-full bg-white px-3 py-1 text-xs text-neutral-800 shadow">
      {text}
    </div>
  )
}