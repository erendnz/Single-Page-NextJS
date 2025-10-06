import { FC } from "react"
import { DropdownItem } from "./dropdownItemType"

export interface DropdownProps {
  title: string
  Icon: FC<{ className?: string }>
  description?: { text: string }
  items: DropdownItem[]
  colors?: string[]
}