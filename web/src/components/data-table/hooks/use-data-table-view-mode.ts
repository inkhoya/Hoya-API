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
export const DATA_TABLE_VIEW_MODES = {
  TABLE: 'table',
  CARD: 'card',
} as const

export type DataTableViewMode =
  (typeof DATA_TABLE_VIEW_MODES)[keyof typeof DATA_TABLE_VIEW_MODES]

type UseDataTableViewModeOptions = {
  /**
   * localStorage key for persisting the selected view mode. When omitted the
   * selection lives only in memory (resets on reload).
   */
  storageKey?: string
  /** Initial mode used when nothing is persisted. Defaults to `'table'`. */
  defaultMode?: DataTableViewMode
}

/**
 * HOYA API uses one list layout: the Bento card flow. The hook is kept as a
 * stable API surface for the few consumers that read a view mode, but the
 * table/card switch no longer exists — every table resolves to `card`.
 */
export function useDataTableViewMode(
  _options: UseDataTableViewModeOptions = {}
): [DataTableViewMode, (mode: DataTableViewMode) => void] {
  return [DATA_TABLE_VIEW_MODES.CARD, () => null]
}
