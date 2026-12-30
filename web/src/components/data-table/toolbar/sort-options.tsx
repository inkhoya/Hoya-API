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
import type { Table } from '@tanstack/react-table'
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

type DataTableSortOptionsProps<TData> = {
  table: Table<TData>
}

/**
 * Toolbar stand-in for the desktop table header's sort affordance. Cards have
 * no header row, so the same sorting state is driven from here instead.
 */
export function DataTableSortOptions<TData>({
  table,
}: DataTableSortOptionsProps<TData>) {
  const { t } = useTranslation()

  const sortableColumns = table.getAllColumns().filter((column) =>
    column.getCanSort()
  )
  if (sortableColumns.length === 0) return null

  const activeSort = table.getState().sorting[0]

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger
        render={
          <Button
            variant='outline'
            className='shrink-0'
            aria-label={t('Sort')}
          />
        }
      >
        {t('Sort')}
      </DropdownMenuTrigger>
      <DropdownMenuContent align='end' className='w-[180px]'>
        <DropdownMenuGroup>
          <DropdownMenuLabel>{t('Sort by')}</DropdownMenuLabel>
          {sortableColumns.map((column) => {
            const isActive = activeSort?.id === column.id
            let Icon = ArrowUpDown
            if (isActive) {
              Icon = activeSort.desc ? ArrowDown : ArrowUp
            }
            const label =
              typeof column.columnDef.header === 'string'
                ? column.columnDef.header
                : (column.columnDef.meta?.label ?? column.id)
            return (
              <DropdownMenuItem
                key={column.id}
                onSelect={() => {
                  if (!isActive) {
                    table.setSorting([{ id: column.id, desc: true }])
                  } else if (activeSort.desc) {
                    table.setSorting([{ id: column.id, desc: false }])
                  } else {
                    table.setSorting([])
                  }
                }}
              >
                <Icon className='size-3.5 shrink-0' />
                <span className='truncate'>{label}</span>
              </DropdownMenuItem>
            )
          })}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
