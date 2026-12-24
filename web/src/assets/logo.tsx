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
import { type SVGProps } from 'react'

import { cn } from '@/lib/utils'

export function Logo({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      id='hoya-logo'
      viewBox='0 0 64 64'
      xmlns='http://www.w3.org/2000/svg'
      height='24'
      width='24'
      fill='none'
      className={cn('size-6', className)}
      {...props}
    >
      <title>HOYA API</title>
      <defs>
        <linearGradient id='hoya-gold' x1='0' y1='0' x2='1' y2='1'>
          <stop offset='0' stopColor='#F3DCA8' />
          <stop offset='1' stopColor='#C08F3E' />
        </linearGradient>
      </defs>
      <rect width='64' height='64' rx='18' fill='#0B1322' />
      <circle cx='32' cy='32' r='17' fill='url(#hoya-gold)' />
      <circle cx='39' cy='26' r='14' fill='#0B1322' />
      <circle cx='45' cy='18' r='2.6' fill='#F3DCA8' />
    </svg>
  )
}
