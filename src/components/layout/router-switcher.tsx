import { useState } from 'react'
import { Server, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

const routers = [
  { id: '1', name: 'MikroTik-Main' },
  { id: '2', name: 'MikroTik-Branch' },
  { id: '3', name: 'MikroTik-Remote' },
]

export function RouterSwitcher() {
  const [activeRouter, setActiveRouter] = useState(routers[0])

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button variant='outline' size='sm' className='h-7 gap-1 px-1.5 text-xs sm:h-8 sm:gap-1.5 sm:px-3 sm:text-sm'>
          <Server className='size-3 sm:size-4' />
          <span className='hidden sm:inline'>{activeRouter.name}</span>
          <ChevronDown className='size-2.5 opacity-60 sm:size-3' />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align='end'>
        {routers.map((router) => (
          <DropdownMenuItem
            key={router.id}
            onSelect={() => setActiveRouter(router)}
            className='gap-2'
          >
            <Server className='size-4' />
            {router.name}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
