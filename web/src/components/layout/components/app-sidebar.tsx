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
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

import { Sidebar, SidebarContent, SidebarRail } from '@/components/ui/sidebar'
import { useSidebarView } from '@/hooks/use-sidebar-view'
import { useIsMobile } from '@/hooks/use-mobile'
import { MOTION_TRANSITION, MOTION_VARIANTS } from '@/lib/motion'

import { IndexRail } from './index-rail'
import { NavGroup } from './nav-group'
import { SidebarViewHeader } from './sidebar-view-header'

/**
 * Application navigation.
 *
 * Two presentations of the same navigation model:
 *   - Desktop: a numbered {@link IndexRail} — sections sit on the rail
 *     as two-digit index numbers, and their links open in a glass panel.
 *   - Mobile: a full-height sheet with the complete link tree.
 *
 * Both adopt the Vercel / Cloudflare "drill-in" pattern: the URL drives
 * which navigation *view* is rendered. Entering a workspace such as
 * `System Settings` swaps the rail to that workspace's sections instead
 * of stacking sub-navigation inside the root tree.
 *
 * Architecture:
 *   - View resolution + filtering: {@link useSidebarView}
 *   - View registry: `layout/lib/sidebar-view-registry.ts`
 *   - Desktop rail: {@link IndexRail}
 */
export function AppSidebar() {
  const isMobile = useIsMobile()
  const { key, view, navGroups } = useSidebarView()
  const shouldReduce = useReducedMotion()

  if (!isMobile) {
    return <IndexRail view={view} navGroups={navGroups} />
  }

  return (
    <Sidebar collapsible='offcanvas' variant='sidebar'>
      {view && <SidebarViewHeader view={view} />}

      <SidebarContent className='py-2'>
        <AnimatePresence mode='wait' initial={false}>
          <motion.div
            key={key}
            initial={
              shouldReduce ? false : MOTION_VARIANTS.sidebarSlide.initial
            }
            animate={MOTION_VARIANTS.sidebarSlide.animate}
            exit={shouldReduce ? undefined : MOTION_VARIANTS.sidebarSlide.exit}
            transition={MOTION_TRANSITION.fast}
            className='flex flex-col'
          >
            {navGroups.map((props) => (
              <NavGroup key={props.id || props.title} {...props} />
            ))}
          </motion.div>
        </AnimatePresence>
      </SidebarContent>

      <SidebarRail />
    </Sidebar>
  )
}
