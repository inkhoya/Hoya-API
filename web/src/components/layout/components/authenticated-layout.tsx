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
import { CommandMenu } from '@/components/command-menu'
import { AnimatedOutlet } from '@/components/page-transition'
import { SkipToMain } from '@/components/skip-to-main'
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar'
import { SearchProvider } from '@/context/search-provider'
import { cn } from '@/lib/utils'
import { useAuthStore } from '@/stores/auth-store'

import { AppHeader } from './app-header'
import { AppSidebar } from './app-sidebar'

type AuthenticatedLayoutProps = {
  children?: React.ReactNode
}

export function AuthenticatedLayout(props: AuthenticatedLayoutProps) {
  const signedIn = useAuthStore((s) => !!s.auth.user)
  // Unmount pages on sign-out, otherwise their queries refetch and toast "Session expired!" / "invalid access token"
  if (!signedIn) return null

  return (
    <SearchProvider>
      <SidebarProvider
        defaultOpen
        className='flex min-h-svh w-full flex-col'
      >
        <SkipToMain />
        <AppHeader />
        {/*
         * Shell measure: header capsule and content share the same
         * centred column so the rail, capsule and cards align on one
         * grid line at any viewport width. The page scrolls as one
         * document — the sidebar rides along instead of scrolling inside.
         */}
        <div className='nocturne-shell relative mx-auto flex w-full max-w-[1680px] flex-1 px-3 pb-3 sm:px-5 sm:pb-4'>
          <AppSidebar />
          <SidebarInset
            id='content'
            className={cn('@container/content min-w-0 flex-1')}
          >
            {props.children ?? <AnimatedOutlet />}
          </SidebarInset>
        </div>
      </SidebarProvider>
      <CommandMenu />
    </SearchProvider>
  )
}
