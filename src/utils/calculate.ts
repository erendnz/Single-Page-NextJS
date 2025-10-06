import { DropdownItem } from "@/types/dropdownItemType"

export function formatTL(n: number) {
  return n.toLocaleString('tr-TR', { style: 'currency', currency: 'TRY' })
}

export function calcItemTotal(item: DropdownItem, qty: number) {
  const step = item.step ?? 1
  const multiplier = step === 10 ? qty / 10 : qty
  return item.price * multiplier
}