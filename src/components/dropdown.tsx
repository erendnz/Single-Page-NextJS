'use client'

import { useState } from 'react'
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline'
import { HeartIcon } from '@heroicons/react/24/solid'
import CounterBox from './counterBox'
import { DropdownProps } from '@/types/dropdownPropsType'
import { useAppSelector } from '@/store/hooks'

export default function Dropdown({
  title,
  Icon,
  description,
  items,
}: DropdownProps) {
  const [open, setOpen] = useState(false)

  const cartItems = useAppSelector(s => s.cart.items)

  const selectedItems = items
    .map(item => {
      const qty = cartItems[item.id] ?? 0
      return qty > 0 ? { title: item.title, qty } : null
    })
    .filter(Boolean)

  return (
    <div className="w-full bg-white rounded-[12px] overflow-hidden">

      <button
        onClick={() => setOpen(open => !open)}
        className="w-full h-[64px] flex justify-between items-center px-4 cursor-pointer">

        <div className="flex items-center gap-3">
          <Icon className="w-5 h-5 text-[rgb(52,49,49)]" />
          <span className="text-[20px] font-black">{title}</span>
        </div>

        <div className="flex items-center gap-3">
          {selectedItems.length > 0 && (
            <div className="font-medium text-sm whitespace-nowrap">
              {selectedItems.map((i, idx) => (
                <span key={idx}>
                  {i?.qty} adet {i?.title}
                  {idx < selectedItems.length - 1 && ', '}
                </span>
              ))}
            </div>
          )}
          {open ? (
            <ChevronUpIcon className="w-5 h-5 text-[rgb(52,49,49)]" />
          ) : (
            <ChevronDownIcon className="w-5 h-5 text-[rgb(52,49,49)]" />
          )}
        </div>
      </button>

      <div
        className={`overflow-hidden transition-[max-height,opacity] duration-300 ease-out
          ${open ? 'max-h-[1000px] opacity-100 pb-2' : 'max-h-0 opacity-0'}`}>
        {description && (
          <div className='px-3 py-4'>
            <div
              className="
              bg-[rgb(236,241,207)] rounded-lg px-4 py-5">
              <div className="flex gap-3 items-start">
                <HeartIcon className="w-7 h-7 text-[#B9D54D] flex-shrink-0 mt-0" />
                <span className="m-0 font-gordita font-medium text-base leading-[1.5rem] text-[rgb(52,49,49)]">
                  {description.text}
                </span>
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-col gap-y-6">
          {items.map((item) => (
            <div key={item.id} className="flex items-center h-12 pr-3 justify-between">
              <div className="min-w-[60px] h-[24px] flex items-center pl-7 rounded-r-sm" style={{ backgroundColor: item.bgColor }}>
                <item.Icon className="w-6 h-6 text-white" />
              </div>

              <span className="flex-1 ml-4 text-[1rem] leading-6 font-bold">{item.title}</span>

              <div className="rounded-[4px] overflow-hidden">
                <CounterBox id={item.id} max={item.maxQuantity} step={item.step ?? 1} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
