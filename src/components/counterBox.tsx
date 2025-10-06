'use client'

import { MinusIcon, PlusIcon } from '@heroicons/react/24/outline'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { increment, decrement } from '@/store/cartSlice'
import { CounterBoxProps } from '@/types/counterBoxProps'

export default function CounterBox({ id, max, step = 1 }: CounterBoxProps) {
  const dispatch = useAppDispatch()
  const quantity = useAppSelector(s => s.cart.items[id] ?? 0)

  const canDecrement = quantity > 0
  const canIncrement = max === undefined ? true : quantity + step <= max

  return (
    <div className="flex items-center h-12 gap-4 border border-[rgba(0,0,0,0.54)] rounded-[33px]">
      <button
        onClick={() => dispatch(decrement({ id, step }))}
        className={`w-12 h-12 flex items-center justify-center rounded-full transition-colors ${canDecrement ? 'hover:bg-[rgba(0,0,0,0.04)]' : ''}`}
      >
        <MinusIcon
          stroke="currentColor"
          fill="none"
          className={`w-6 h-6 stroke-[2] ${canDecrement ? 'text-[rgb(52,49,49)] cursor-pointer' : 'text-[rgba(0,0,0,0.26)]'}`}
        />
      </button>

      <span className="text-[18px] font-normal text-[rgb(52,49,49)]">{quantity}</span>

      <button
        onClick={() => canIncrement && dispatch(increment({ id, step, limit: max }))}
        className={`w-12 h-12 flex items-center justify-center rounded-full transition-colors ${canIncrement ? 'hover:bg-[rgba(0,0,0,0.04)]' : ''}`}
      >
        <PlusIcon
          stroke="currentColor"
          fill="none"
          className={`w-6 h-6 stroke-[2] ${canIncrement ? 'text-[rgb(52,49,49)] cursor-pointer' : 'text-[rgba(0,0,0,0.26)]'}`}
        />
      </button>
    </div>
  )
}
