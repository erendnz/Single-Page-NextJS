import { FC } from "react"

export interface DropdownItem {
  id: string
  title: string
  Icon: FC<{ className?: string }>
  bgColor?: string
  price: number
  maxQuantity?: number
  step?: number  
  parentKey: string
}