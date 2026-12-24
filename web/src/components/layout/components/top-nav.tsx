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
import { Link, useLocation } from '@tanstack/react-router'
import { Menu } from 'lucide-react'
import { useMemo } from 'react'

import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'

import { type TopNavLink } from '../types'

type TopNavProps = React.HTMLAttributes<HTMLElement> & {
  links: TopNavLink[]
  /** Intercepts a click before navigation (e.g. gating links behind sign-in). */
  onLinkClick?: (
    event: React.MouseEvent<HTMLAnchorElement>,
    link: TopNavLink
  ) => void
  /** Small-screen dropdown. Disable when the surrounding shell owns the menu. */
  showMobileMenu?: boolean
}

/** Links without a real destination render as inert labels. */
function isPlaceholder(href: string) {
  return !href || href === '#'
}

/** Resolve whether a top-level link matches the current location. */
function isLinkActive(pathname: string, href: string) {
  if (isPlaceholder(href) || /^https?:\/\//i.test(href)) return false
  const target = href.split('?')[0].replace(/\/+$/, '') || '/'
  if (target === '/') return pathname === '/'
  return pathname === target || pathname.startsWith(`${target}/`)
}

/**
 * 全站共用的顶部导航组件
 * 大屏幕显示为编辑式文字索引（细下划线延展），小屏幕可选下拉菜单
 */
export function TopNav({
  className,
  links,
  onLinkClick,
  showMobileMenu = true,
  ...props
}: TopNavProps) {
  const pathname = useLocation({ select: (location) => location.pathname })

  // 规范化链接，确保所有可选属性都有默认值
  const normalizedLinks = useMemo(
    () =>
      links.map((link) => ({
        isActive: false,
        disabled: false,
        external: false,
        ...link,
      })),
    [links]
  )

  return (
    <>
      {/* 移动端下拉菜单 */}
      {showMobileMenu && (
        <div className='lg:hidden'>
          <DropdownMenu modal={false}>
            <DropdownMenuTrigger
              render={<Button size='icon' variant='outline' className='size-7' />}
            >
              <Menu />
            </DropdownMenuTrigger>
            <DropdownMenuContent side='bottom' align='start'>
              {normalizedLinks.map((link) => {
                const { title, href, isActive, disabled, external } = link
                if (isPlaceholder(href)) {
                  return (
                    <DropdownMenuItem
                      key={`${title}-${href}`}
                      className='text-muted-foreground'
                    >
                      {title}
                    </DropdownMenuItem>
                  )
                }
                return (
                  <DropdownMenuItem
                    key={`${title}-${href}`}
                    render={
                      external ? (
                        <a
                          href={href}
                          target='_blank'
                          rel='noopener noreferrer'
                          className={!isActive ? 'text-muted-foreground' : ''}
                          onClick={(event) => onLinkClick?.(event, link)}
                        >
                          {title}
                        </a>
                      ) : (
                        <Link
                          to={href}
                          className={!isActive ? 'text-muted-foreground' : ''}
                          disabled={disabled}
                          onClick={(event) => onLinkClick?.(event, link)}
                        >
                          {title}
                        </Link>
                      )
                    }
                  ></DropdownMenuItem>
                )
              })}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      )}

      {/* 桌面端水平导航 */}
      <nav
        className={cn('hidden items-center gap-5 lg:flex xl:gap-7', className)}
        {...props}
      >
        {normalizedLinks.map((link) => {
          const { title, href, isActive, disabled, external } = link
          const active = isActive || isLinkActive(pathname, href)
          const linkClassName = cn(
            'top-nav-link',
            active && 'is-active',
            disabled && 'pointer-events-none opacity-50'
          )
          if (isPlaceholder(href)) {
            return (
              <span
                key={`${title}-${href}`}
                className={linkClassName}
                aria-disabled='true'
              >
                {title}
              </span>
            )
          }
          return external ? (
            <a
              key={`${title}-${href}`}
              href={href}
              target='_blank'
              rel='noopener noreferrer'
              className={linkClassName}
              onClick={(event) => onLinkClick?.(event, link)}
            >
              {title}
            </a>
          ) : (
            <Link
              key={`${title}-${href}`}
              to={href}
              disabled={disabled}
              className={linkClassName}
              onClick={(event) => onLinkClick?.(event, link)}
            >
              {title}
            </Link>
          )
        })}
      </nav>
    </>
  )
}
