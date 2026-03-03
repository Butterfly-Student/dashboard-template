import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const cardVariants = cva(
  'flex flex-col gap-2 rounded-lg border py-3 shadow-sm sm:gap-6 sm:rounded-xl sm:py-6',
  {
    variants: {
      color: {
        default: 'bg-card text-card-foreground',
        blue: 'border-transparent bg-gradient-to-br from-blue-400 to-blue-600 text-white',
        purple: 'border-transparent bg-gradient-to-br from-purple-400 to-purple-600 text-white',
        green: 'border-transparent bg-gradient-to-br from-emerald-400 to-emerald-600 text-white',
        orange: 'border-transparent bg-gradient-to-br from-orange-400 to-orange-500 text-white',
        yellow: 'border-transparent bg-gradient-to-br from-yellow-400 to-yellow-500 text-white',
        red: 'border-transparent bg-gradient-to-br from-red-400 to-red-600 text-white',
        pink: 'border-transparent bg-gradient-to-br from-pink-400 to-pink-600 text-white',
        cyan: 'border-transparent bg-gradient-to-br from-cyan-400 to-cyan-600 text-white',
        indigo: 'border-transparent bg-gradient-to-br from-indigo-400 to-indigo-600 text-white',
      },
    },
    defaultVariants: {
      color: 'default',
    },
  }
)

type CardProps = React.ComponentProps<'div'> & VariantProps<typeof cardVariants>

function Card({ className, color, ...props }: CardProps) {
  return (
    <div
      data-slot='card'
      className={cn(cardVariants({ color }), className)}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot='card-header'
      className={cn(
        '@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1 px-3 sm:gap-1.5 sm:px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-3 sm:[.border-b]:pb-6',
        className
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot='card-title'
      className={cn('text-sm leading-none font-semibold sm:text-base', className)}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot='card-description'
      className={cn('text-xs text-muted-foreground sm:text-sm', className)}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot='card-action'
      className={cn(
        'col-start-2 row-span-2 row-start-1 self-start justify-self-end',
        className
      )}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot='card-content'
      className={cn('px-3 sm:px-6', className)}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot='card-footer'
      className={cn('flex items-center px-3 sm:px-6 [.border-t]:pt-3 sm:[.border-t]:pt-6', className)}
      {...props}
    />
  )
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
}
