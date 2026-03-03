import { Wifi } from 'lucide-react'
import { cn } from '@/lib/utils'

type PingDisplayProps = {
  ping?: number
  unit?: string
  className?: string
}

export function PingDisplay({ ping = 25, unit = 'ms', className }: PingDisplayProps) {
  const color =
    ping <= 50
      ? 'text-emerald-500 dark:text-emerald-400'
      : ping <= 150
        ? 'text-amber-500 dark:text-amber-400'
        : 'text-red-500 dark:text-red-400'

  return (
    <div className={cn('flex items-center gap-1 text-xs', color, className)}>
      <Wifi className='size-3.5 sm:size-4' />
      <span className='font-mono tabular-nums'>
        {ping}
        {unit}
      </span>
    </div>
  )
}
