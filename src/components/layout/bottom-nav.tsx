import { Link, useLocation } from '@tanstack/react-router'
import { cn } from '@/lib/utils'
import { sidebarData } from '@/components/layout/data/sidebar-data'
import { type NavLink } from '@/components/layout/types'

function isNavLink(item: unknown): item is NavLink {
  return typeof item === 'object' && item !== null && 'url' in item && !('items' in item)
}

const navItems = sidebarData.navGroups[0].items
  .filter(isNavLink)
  .slice(0, 5)

export function BottomNav() {
  const location = useLocation()

  return (
    <nav className='fixed inset-x-0 bottom-0 z-50 flex h-14 items-center justify-around border-t bg-sidebar md:hidden'>
      {navItems.map((item) => {
        const isActive = location.pathname === item.url
        const Icon = item.icon
        return (
          <Link
            key={item.url}
            to={item.url}
            className={cn(
              'flex flex-col items-center gap-0.5 px-2 py-1.5 text-[10px] leading-tight transition-colors',
              isActive
                ? 'text-sidebar-primary'
                : 'text-sidebar-foreground/60 hover:text-sidebar-foreground'
            )}
          >
            {Icon && <Icon className='size-4' />}
            <span>{item.title}</span>
          </Link>
        )
      })}
    </nav>
  )
}
