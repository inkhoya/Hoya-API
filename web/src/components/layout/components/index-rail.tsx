/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See
the GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import { Link, useLocation } from '@tanstack/react-router'
import { ChevronLeft } from 'lucide-react'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'

import { CURRENT_YEAR } from '@/lib/constants'

import type {
  NavCollapsible,
  NavGroup as NavGroupModel,
  NavLink as NavLinkModel,
  SidebarView,
} from '../types'
import { checkIsActive } from '../lib/url-utils'
import { NavGroup } from './nav-group'

type RailEntry = {
  key: string
  label: string
  active: boolean
} & (
  | { kind: 'group'; group: NavGroupModel }
  | { kind: 'collapsible'; links: NavCollapsible['items'] }
  | { kind: 'link'; link: NavLinkModel }
)

type IndexRailProps = {
  view: SidebarView | null
  navGroups: NavGroupModel[]
}

/**
 * Desktop navigation as an always-expanded editorial index.
 *
 * Each navigation section is a two-digit number above its full link tree;
 * panels never collapse into a hover flyout. Nested workspaces (e.g. System
 * Settings) expose their own sections directly on the rail, with a back
 * affordance at the top.
 */
export function IndexRail(props: IndexRailProps) {
  const { t } = useTranslation()
  const href = useLocation({ select: (l) => l.href })

  const entries = useMemo<RailEntry[]>(() => {
    if (!props.view) {
      return props.navGroups.map((group, index) => ({
        key: group.id ?? `${group.title}-${index}`,
        label: group.title,
        active: group.items.some((item) => checkIsActive(href, item)),
        kind: 'group' as const,
        group,
      }))
    }

    // A drill-in workspace (e.g. System Settings) lists its own sections
    // on the rail so every destination stays visible.
    const workspace: RailEntry[] = []
    for (const group of props.navGroups) {
      group.items.forEach((item, index) => {
        const key = `${group.id ?? group.title}-${index}`
        if ('items' in item && item.items) {
          workspace.push({
            key,
            label: item.title,
            active: checkIsActive(href, item),
            kind: 'collapsible',
            links: item.items,
          })
        } else if ('url' in item && item.url) {
          workspace.push({
            key,
            label: item.title,
            active: checkIsActive(href, item),
            kind: 'link',
            link: item as NavLinkModel,
          })
        }
      })
    }
    return workspace
  }, [props.view, props.navGroups, href])

  return (
    <aside className='index-rail' aria-label={t('Sidebar')}>
      {props.view && (
        <Link
          to={props.view.parent.to}
          className='index-rail-back'
          aria-label={t(props.view.parent.label)}
          title={t(props.view.parent.label)}
        >
          <ChevronLeft className='size-4' aria-hidden='true' />
        </Link>
      )}

      <div className='index-rail-line' aria-hidden='true' />

      <nav className='index-rail-list'>
        {entries.map((entry, index) => {
          const number = String(index + 1).padStart(2, '0')

          return (
            <section
              key={entry.key}
              className='index-rail-section'
              data-active={entry.active ? '' : undefined}
            >
              <div className='index-rail-section-head'>
                <span className='index-rail-num'>{number}</span>
                <span className='index-rail-section-title'>{entry.label}</span>
              </div>

              {entry.kind === 'group' && (
                <NavGroup title={entry.group.title} items={entry.group.items} />
              )}
              {entry.kind === 'collapsible' && (
                <RailLinkList links={entry.links} href={href} />
              )}
              {entry.kind === 'link' && (
                <RailLinkList links={[entry.link]} href={href} />
              )}
            </section>
          )
        })}
      </nav>

      <span className='index-rail-folio' aria-hidden='true'>
        {t('Index')} / {CURRENT_YEAR}
      </span>
    </aside>
  )
}

function RailLinkList(props: {
  links: NavCollapsible['items']
  href: string
}) {
  return (
    <ul className='index-rail-panel-list'>
      {props.links.map((link) => {
        const active = checkIsActive(props.href, link as NavLinkModel)
        return (
          <li key={`${link.title}-${String(link.url)}`}>
            <Link
              to={link.url}
              className='index-rail-panel-link'
              data-active={active ? '' : undefined}
            >
              {link.icon && <link.icon className='size-4 shrink-0' />}
              <span className='min-w-0 flex-1 truncate'>{link.title}</span>
              {link.badge && (
                <span className='index-rail-panel-badge'>{link.badge}</span>
              )}
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
