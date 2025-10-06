import { tabData } from '@/data/tabData'
import { DropdownItem } from '@/types/dropdownItemType'

export function getCatalog(): DropdownItem[] {
  return Object.values(tabData).flatMap(group => group.flatMap(d => d.items))
}

