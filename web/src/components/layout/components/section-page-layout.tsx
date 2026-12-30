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
import {
  Children,
  isValidElement,
  useState,
  type ReactElement,
  type ReactNode,
} from 'react'
import { useTranslation } from 'react-i18next'

import { Main } from './main'
import { PageFooterProvider } from './page-footer'

type SlotProps = { children?: ReactNode }

function SectionPageLayoutTitle(_props: SlotProps) {
  return null
}
SectionPageLayoutTitle.displayName = 'SectionPageLayout.Title'

function SectionPageLayoutActions(_props: SlotProps) {
  return null
}
SectionPageLayoutActions.displayName = 'SectionPageLayout.Actions'

function SectionPageLayoutContent(_props: SlotProps) {
  return null
}
SectionPageLayoutContent.displayName = 'SectionPageLayout.Content'

function SectionPageLayoutBreadcrumb(_props: SlotProps) {
  return null
}
SectionPageLayoutBreadcrumb.displayName = 'SectionPageLayout.Breadcrumb'

export type SectionPageLayoutProps = {
  children: ReactNode
  fixedContent?: boolean
  stackActionsOnMobile?: boolean
}

export function SectionPageLayout(props: SectionPageLayoutProps) {
  const { t } = useTranslation()
  const [footerContainer, setFooterContainer] = useState<HTMLDivElement | null>(
    null
  )

  let title: ReactNode = null
  let actions: ReactNode = null
  let content: ReactNode = null
  let breadcrumb: ReactNode = null

  Children.forEach(props.children, (node) => {
    if (!isValidElement(node)) return
    const child = node as ReactElement<SlotProps>
    if (child.type === SectionPageLayoutTitle) title = child.props.children
    else if (child.type === SectionPageLayoutActions) {
      actions = child.props.children
    } else if (child.type === SectionPageLayoutContent) {
      content = child.props.children
    } else if (child.type === SectionPageLayoutBreadcrumb) {
      breadcrumb = child.props.children
    }
  })

  return (
    <PageFooterProvider container={footerContainer}>
      <Main>
        <div data-slot='section-page-head' className='shrink-0 px-3 sm:px-5'>
          <div className='mb-3 min-h-4 sm:mb-4'>
            {breadcrumb != null ? (
              breadcrumb
            ) : (
              <span data-slot='section-page-eyebrow'>
                HOYA API / {t('Control room')}
              </span>
            )}
          </div>
          <div className='flex flex-wrap items-end justify-between gap-x-4 gap-y-3 pb-4'>
            <div
              className={
                props.stackActionsOnMobile
                  ? 'min-w-0 flex-1 max-sm:basis-full'
                  : 'min-w-0 flex-1'
              }
            >
              <h2 data-slot='section-page-title' className='truncate'>
                {title}
              </h2>
            </div>
            {actions != null && (
              <div
                data-slot='section-page-actions'
                className='flex max-w-full shrink-0 flex-wrap items-center justify-end gap-2 sm:gap-3'
              >
                {actions}
              </div>
            )}
          </div>
        </div>

        <div
          data-slot='section-page-content'
          className={
            props.fixedContent
              ? 'min-h-0 flex-1 overflow-hidden px-3 pt-4 pb-4 sm:px-5 sm:pt-5 sm:pb-5'
              : 'min-h-0 flex-1 overflow-auto px-3 pt-4 pb-4 sm:px-5 sm:pt-5 sm:pb-5'
          }
        >
          {content}
        </div>

        <div
          ref={setFooterContainer}
          data-slot='page-footer'
          className='shrink-0 border-t px-3 py-2.5 empty:hidden sm:px-5 sm:py-3'
        />
      </Main>
    </PageFooterProvider>
  )
}

SectionPageLayout.Title = SectionPageLayoutTitle
SectionPageLayout.Actions = SectionPageLayoutActions
SectionPageLayout.Content = SectionPageLayoutContent
SectionPageLayout.Breadcrumb = SectionPageLayoutBreadcrumb
