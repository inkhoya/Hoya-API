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
import { Link } from '@tanstack/react-router'
import { ArrowRight, BookOpen } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { CURRENT_YEAR } from '@/lib/constants'


interface HeroProps {
  className?: string
  isAuthenticated?: boolean
}

export function Hero(props: HeroProps) {
  const { t } = useTranslation()

  // Documentation has no destination: the control stays as a quiet placeholder.
  const renderDocsButton = () => (
    <Button
      type='button'
      variant='outline'
      aria-disabled='true'
      className='group border-border/50 hover:border-border hover:bg-muted/50 inline-flex h-11 items-center gap-1.5 rounded-lg px-5 text-sm font-medium'
    >
      <BookOpen className='text-muted-foreground/80 group-hover:text-foreground size-4 transition-colors duration-200' />
      <span>{t('Docs')}</span>
    </Button>
  )

  return (
    <section className='home-hero'>
      <div className='home-hero-inner'>
        <div className='home-hero-main'>
          <span className='home-hero-eyebrow'>HOYA API / UNIFIED GATEWAY</span>
          <h1 className='home-hero-title'>
            {t('Unified API Gateway for')}
            <br />
            <span className='home-hero-title-accent'>
              {t('Vast Range of AI Models')}
            </span>
          </h1>
          <p className='home-hero-lede'>
            {t(
              'Access a vast selection of models via a standard, unified API protocol. Power AI applications, manage digital assets, and connect the Future.'
            )}
          </p>
          <div className='home-hero-actions'>
            {props.isAuthenticated ? (
              <>
                <Button
                  className='home-hero-primary'
                  render={<Link to='/dashboard' />}
                >
                  {t('Go to Dashboard')}
                  <ArrowRight className='size-4' />
                </Button>
                {renderDocsButton()}
              </>
            ) : (
              <>
                <Button
                  className='home-hero-primary'
                  render={<Link to='/sign-up' />}
                >
                  {t('Get Started')}
                  <ArrowRight className='size-4' />
                </Button>
                <Button variant='outline' render={<Link to='/pricing' />}>
                  {t('View Pricing')}
                </Button>
                {renderDocsButton()}
              </>
            )}
          </div>
        </div>

        <div className='home-hero-aside'>
          <span className='home-hero-aside-label'>INDEX / {CURRENT_YEAR}</span>
          <ol className='home-hero-index'>
            <li><span>01</span><span>{t('Unified access')}</span></li>
            <li><span>02</span><span>{t('Quiet metering')}</span></li>
            <li><span>03</span><span>{t('Direction of light')}</span></li>
          </ol>
          <p className='home-hero-quote'>
            {t('Light gives direction; depth comes from transparency.')}
          </p>
        </div>
      </div>
    </section>
  )
}
