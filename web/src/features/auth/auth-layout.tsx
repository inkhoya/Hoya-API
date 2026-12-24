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
import { useTranslation } from 'react-i18next'

import { Skeleton } from '@/components/ui/skeleton'
import { useSystemConfig } from '@/hooks/use-system-config'

type AuthLayoutProps = {
  children: React.ReactNode
}

/**
 * Editorial split screen: a quiet night-scene narrative on the left and a
 * single glass card carrying whichever auth flow is active on the right.
 * Every auth page (sign in / sign up / OTP / reset / passkey) inherits it.
 */
export function AuthLayout({ children }: AuthLayoutProps) {
  const { t } = useTranslation()
  const { systemName, logo, loading } = useSystemConfig()

  return (
    <div className='auth-shell'>
      <div className='auth-stage'>
        <div className='auth-stage-inner'>
          <Link to='/' className='auth-brand'>
            <span className='auth-brand-mark'>
              {loading ? (
                <Skeleton className='absolute inset-0 rounded-full' />
              ) : (
                <img src={logo} alt={t('Logo')} className='size-full' />
              )}
            </span>
            <span className='auth-brand-name'>{systemName}</span>
          </Link>

          <div className='auth-stage-copy'>
            <span className='auth-eyebrow'>HOYA API / ACCESS</span>
            <p className='auth-statement'>
              一面玻璃，
              <br />
              照见所有模型。
            </p>
            <p className='auth-lede'>
              深墨夜景里，玻璃只借光、不带色。把注意力留给数据本身，也留给每一次安静的进入。
            </p>
          </div>

          <div className='auth-stage-foot'>
            <span>01 / 统一接入</span>
            <span>02 / 从容计量</span>
            <span>03 / 光的方向</span>
          </div>
        </div>
      </div>

      <div className='auth-panel'>
        <div className='auth-card'>
          <span className='auth-card-eyebrow'>CONTROL ROOM / 2026</span>
          {children}
        </div>
      </div>
    </div>
  )
}
