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
import { Link, useNavigate, useRouterState } from '@tanstack/react-router'
import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

import { Dialog } from '@/components/dialog'
import { LanguageSwitcher } from '@/components/language-switcher'
import { NotificationPopover } from '@/components/notification-popover'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { useNotifications } from '@/hooks/use-notifications'
import { useTopNavLinks } from '@/hooks/use-top-nav-links'
import { cn } from '@/lib/utils'
import { useAuthStore } from '@/stores/auth-store'

import { defaultTopNavLinks } from '../config/top-nav.config'
import type { TopNavLink } from '../types'
import { Header } from './header'
import { SystemBrand } from './system-brand'
import { TopNav } from './top-nav'

const AUTH_PROMPT_SECONDS = 5

type AuthPromptTarget = {
  title: string
  href: string
}

export interface PublicHeaderProps {
  navLinks?: TopNavLink[]
  showLanguageSwitcher?: boolean
  showAuthButtons?: boolean
  showNotifications?: boolean
  className?: string
}

/**
 * 公共页顶部导航。
 * 与控制台共用 Header（玻璃胶囊）、SystemBrand 与 TopNav（编辑式索引），
 * 仅保留公共页特有的登录引导与移动端索引浮层。
 */
export function PublicHeader(props: PublicHeaderProps) {
  const {
    navLinks = defaultTopNavLinks,
    showLanguageSwitcher = true,
    showAuthButtons = true,
    showNotifications = true,
    className,
  } = props

  const { t } = useTranslation()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [authPromptTarget, setAuthPromptTarget] =
    useState<AuthPromptTarget | null>(null)
  const [authPromptSecondsLeft, setAuthPromptSecondsLeft] =
    useState(AUTH_PROMPT_SECONDS)
  const { auth } = useAuthStore()
  const dynamicLinks = useTopNavLinks()
  const notifications = useNotifications()
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })

  const isAuthenticated = !!auth.user
  const links = dynamicLinks.length > 0 ? dynamicLinks : navLinks

  let authContent: ReactNode = (
    <Button size='sm' render={<Link to='/sign-in' />}>
      {t('Sign in')}
    </Button>
  )
  if (isAuthenticated) authContent = <ProfileDropdown />
  if (!dynamicLinks.length && !navLinks.length) {
    authContent = <Skeleton className='h-8 w-20 rounded-lg' />
  }

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  useEffect(() => {
    if (!authPromptTarget) return

    const intervalId = window.setInterval(() => {
      setAuthPromptSecondsLeft((seconds) => Math.max(seconds - 1, 0))
    }, 1000)

    const timeoutId = window.setTimeout(() => {
      const redirect = authPromptTarget.href
      setAuthPromptTarget(null)
      navigate({ to: '/sign-in', search: { redirect } })
    }, AUTH_PROMPT_SECONDS * 1000)

    return () => {
      window.clearInterval(intervalId)
      window.clearTimeout(timeoutId)
    }
  }, [authPromptTarget, navigate])

  const closeAuthPrompt = useCallback(() => {
    setAuthPromptTarget(null)
    setAuthPromptSecondsLeft(AUTH_PROMPT_SECONDS)
  }, [])

  const navigateToSignIn = useCallback(() => {
    const redirect = authPromptTarget?.href || '/'
    setAuthPromptTarget(null)
    navigate({ to: '/sign-in', search: { redirect } })
  }, [authPromptTarget?.href, navigate])

  const handleNavLinkClick = useCallback(
    (
      event: React.MouseEvent<HTMLAnchorElement>,
      link: TopNavLink,
      closeMobile = false
    ) => {
      if (link.disabled) {
        event.preventDefault()
        return
      }

      if (link.requiresAuth) {
        event.preventDefault()
        if (closeMobile) setMobileOpen(false)
        setAuthPromptSecondsLeft(AUTH_PROMPT_SECONDS)
        setAuthPromptTarget({ title: link.title, href: link.href })
        return
      }

      if (closeMobile) setMobileOpen(false)
    },
    []
  )

  return (
    <>
      <Header
        className={cn('pointer-events-none fixed inset-x-0 top-0 z-50', className)}
        capsuleClassName='pointer-events-auto'
        showSidebarTrigger={false}
      >
        <div className='@container/system-brand flex w-[9.5rem] shrink-0 items-center gap-1 sm:w-[11.75rem] sm:gap-1.5'>
          <SystemBrand variant='inline' />
        </div>

        <div className='ms-3 hidden min-w-0 flex-1 lg:flex xl:ms-6'>
          <TopNav
            links={links}
            showMobileMenu={false}
            onLinkClick={(event, link) => handleNavLinkClick(event, link)}
          />
        </div>

        <div className='ms-auto flex shrink-0 items-center gap-1 sm:gap-2'>
          {showNotifications && (
            <NotificationPopover
              open={notifications.popoverOpen}
              onOpenChange={notifications.setPopoverOpen}
              unreadCount={notifications.unreadCount}
              activeTab={notifications.activeTab}
              onTabChange={notifications.setActiveTab}
              notice={notifications.notice}
              announcements={notifications.announcements}
              loading={notifications.loading}
            />
          )}
          {showLanguageSwitcher && <LanguageSwitcher />}
          {showAuthButtons && (
            <>
              <div className='bg-border/40 mx-1 hidden h-4 w-px lg:block' />
              <div className='hidden lg:block'>{authContent}</div>
            </>
          )}
          {showAuthButtons && isAuthenticated && (
            <div className='lg:hidden'>
              <ProfileDropdown />
            </div>
          )}

          {/* Mobile: index overlay trigger */}
          <Button
            type='button'
            variant='ghost'
            size='icon'
            className='size-8 lg:hidden'
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={t('Toggle navigation menu')}
          >
            <div className='relative size-4'>
              <span
                className={cn(
                  'absolute inset-x-0 block h-[1.5px] origin-center rounded-full bg-current transition-all duration-300',
                  mobileOpen ? 'top-[7px] rotate-45' : 'top-[3px]'
                )}
              />
              <span
                className={cn(
                  'absolute inset-x-0 top-[7px] block h-[1.5px] rounded-full bg-current transition-all duration-300',
                  mobileOpen ? 'scale-x-0 opacity-0' : 'opacity-100'
                )}
              />
              <span
                className={cn(
                  'absolute inset-x-0 block h-[1.5px] origin-center rounded-full bg-current transition-all duration-300',
                  mobileOpen ? 'top-[7px] -rotate-45' : 'top-[11px]'
                )}
              />
            </div>
          </Button>
        </div>
      </Header>

      {/* Mobile full-screen index overlay */}
      <div
        className={cn(
          'bg-background/98 fixed inset-0 z-40 backdrop-blur-2xl transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:pointer-events-none lg:hidden',
          mobileOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        )}
      >
        <div className='flex h-full flex-col justify-between px-8 pt-28 pb-10'>
          <nav className='flex flex-col gap-1'>
            {links.map((link, i) => {
              const isActive = pathname === link.href
              const linkClassName = cn(
                'flex items-center gap-4 py-3 text-base font-medium tracking-tight transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
                mobileOpen
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-4 opacity-0',
                isActive ? 'text-foreground' : 'text-muted-foreground',
                link.disabled && 'pointer-events-none opacity-50'
              )
              const transitionStyle = {
                transitionDelay: mobileOpen ? `${100 + i * 50}ms` : '0ms',
              }
              const content = (
                <>
                  <span className='text-primary w-6 shrink-0 text-[11px] font-normal tracking-[0.2em]'>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{link.title}</span>
                </>
              )
              if (!link.href || link.href === '#') {
                return (
                  <span
                    key={`${link.title}:${link.href}`}
                    className={linkClassName}
                    style={transitionStyle}
                    aria-disabled='true'
                  >
                    {content}
                  </span>
                )
              }
              if (link.external) {
                return (
                  <a
                    key={`${link.title}:${link.href}`}
                    href={link.href}
                    target='_blank'
                    rel='noopener noreferrer'
                    aria-disabled={link.disabled}
                    tabIndex={link.disabled ? -1 : undefined}
                    onClick={(event) =>
                      handleNavLinkClick(event, link, true)
                    }
                    className={linkClassName}
                    style={transitionStyle}
                  >
                    {content}
                  </a>
                )
              }
              return (
                <Link
                  key={`${link.title}:${link.href}`}
                  to={link.href}
                  disabled={link.disabled}
                  onClick={(event) => handleNavLinkClick(event, link, true)}
                  className={linkClassName}
                  style={transitionStyle}
                >
                  {content}
                </Link>
              )
            })}
          </nav>

          <div
            className={cn(
              'flex flex-col gap-3 transition-all duration-500',
              mobileOpen
                ? 'translate-y-0 opacity-100'
                : 'translate-y-4 opacity-0'
            )}
            style={{ transitionDelay: mobileOpen ? '250ms' : '0ms' }}
          >
            {showAuthButtons && (
              <Button
                render={
                  <Link
                    to={isAuthenticated ? '/dashboard' : '/sign-in'}
                    onClick={() => setMobileOpen(false)}
                  />
                }
              >
                {isAuthenticated ? t('Go to Dashboard') : t('Sign in')}
              </Button>
            )}
          </div>
        </div>
      </div>

      <Dialog
        open={!!authPromptTarget}
        onOpenChange={(open) => {
          if (!open) closeAuthPrompt()
        }}
        title={t('Sign in required')}
        description={t('Please sign in to view {{module}}.', {
          module: authPromptTarget?.title || '',
        })}
        contentClassName='sm:max-w-md'
        contentHeight='auto'
        footer={
          <>
            <Button variant='outline' onClick={closeAuthPrompt}>
              {t('Cancel')}
            </Button>
            <Button onClick={navigateToSignIn}>{t('Sign in now')}</Button>
          </>
        }
      >
        <div className='bg-muted/40 text-muted-foreground rounded-lg px-3 py-2 text-sm'>
          {t('Redirecting to sign in in {{seconds}} seconds.', {
            seconds: authPromptSecondsLeft,
          })}
        </div>
      </Dialog>
    </>
  )
}
