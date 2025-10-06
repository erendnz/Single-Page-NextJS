'use client'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { formatTL } from '@/utils/calculate'
import { getCatalog } from '@/utils/catalog'
import { placeOrder, setQuantity } from '@/store/cartSlice'
import DeleteIcon from '../../../public/icons/deleteIcon'
import BasketDesc from './basketDesc'

export default function SummaryCard() {
  const dispatch = useAppDispatch()
  const catalog = getCatalog()
  const cartItems = useAppSelector((s) => s.cart.items)

  const total = Object.entries(cartItems).reduce((sum, [id, qty]) => {
    const item = catalog.find((i) => i.id === id)
    if (!item) return sum
    const step = item.step ?? 1
    const multiplier = step === 10 ? qty / 10 : qty
    return sum + item.price * multiplier
  }, 0)

  const hasItems = Object.keys(cartItems).length > 0

  const grouped = Object.entries(cartItems).reduce<
    Record<string, { id: string; item: any; qty: number }[]>
  >((acc, [id, qty]) => {
    const item = catalog.find((i) => i.id === id)
    if (!item) return acc
    const key = item.parentKey!
    if (!acc[key]) acc[key] = []
    acc[key].push({ id, item, qty })
    return acc
  }, {})

  return (
    <div className="w-[466px] bg-white rounded-[16px] p-8 flex flex-col gap-6 self-start">
      <BasketDesc />

      {Object.entries(grouped).map(([parentKey, entries]) => {
        return (
          <div
            key={parentKey}
            className="w-full border border-[#E0E0E0] rounded-[8px] p-6 select-none"
          >
            <div className="flex justify-between items-center mb-3">
              <span className="font-bold text-[18px] leading-[140%]">
                {parentKey} Paketleri
              </span>
              <button
                className="w-6 h-6 flex items-center justify-center text-[rgb(52,49,49)] hover:text-red-500"
                onClick={() => {
                  entries.forEach((e) =>
                    dispatch(setQuantity({ id: e.id, quantity: 0 }))
                  )
                }}
              >
                <DeleteIcon />
              </button>
            </div>

            <div className="flex flex-col gap-3">
              {entries.map(({ id, item, qty }) => {
                const step = item.step ?? 1
                const multiplier = step === 10 ? qty / 10 : qty
                const itemTotal = item.price * multiplier

                return (
                  <div
                    key={id}
                    className="flex justify-between items-center"
                  >
                    <div className="font-medium text-sm text-[rgba(0,0,0,0.6)]">
                      {qty} x {item.title}
                    </div>
                    <div className="text-sm font-bold text-[rgba(0,0,0,0.6)]">
                      {formatTL(itemTotal)}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )
      })}

      <button
        onClick={() => dispatch(placeOrder())}
        className={`
          w-full px-6 py-[12px] font-semibold text-[18px] leading-[120%] rounded-[32px]
          transition duration-200 mt-8
          ${hasItems
            ? 'bg-black text-white cursor-pointer'
            : 'bg-[rgba(0,0,0,0.12)] text-[rgba(0,0,0,0.26)]'}
        `}
      >
        Sepete Ekle ({formatTL(total)})
      </button>
    </div>
  )
}
