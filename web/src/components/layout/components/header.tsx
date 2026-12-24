/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import { SidebarTrigger } from '@/components/ui/sidebar'
import { cn } from '@/lib/utils'

type HeaderProps = React.HTMLAttributes<HTMLElement> & {
  /** Extra classes for the glass capsule (e.g. shrink on scroll). */
  capsuleClassName?: string
  /** The trigger requires a SidebarProvider; public shells opt out. */
  showSidebarTrigger?: boolean
}

export function Header({
  className,
  capsuleClassName,
  showSidebarTrigger = true,
  children,
  ...props
}: HeaderProps) {
  return (
    <header
      className={cn('app-shell-header w-full shrink-0 px-3 pt-3 sm:px-5', className)}
      {...props}
    >
      <div
        className={cn(
          'app-capsule mx-auto flex h-[calc(var(--app-header-height,4.5rem)-0.75rem)] w-full max-w-[1680px] items-center gap-1.5 rounded-[1.15rem] px-2 sm:gap-2 sm:px-3.5',
          capsuleClassName
        )}
      >
        {showSidebarTrigger && (
          <SidebarTrigger variant='ghost' className='size-8 md:hidden' />
        )}
        {children}
      </div>
    </header>
  )
}
