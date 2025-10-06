'use client'
import React from 'react'
import { useAppSelector } from '@/store/hooks'
import ShoppingIcon from '../../public/icons/shoppingIcon'
import UserIcon from '../../public/icons/userIcon'
import RightArrowIcon from '../../public/icons/rightArrow'

const navLinks = ['Ürünler', 'Biz Kimiz?', 'Bağış Kültürü', 'Biz Önerelim']

export default function Header() {
  const orderCount = useAppSelector((s) => s.cart.orderCount)

  return (
    <header className="sticky top-0 z-50 bg-[#F5F5F5] py-5">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-8">
          <div className="flex-shrink-0">
            <img src="/logo.webp" alt="Logo" className="h-7" />
          </div>
          <nav className="hidden md:flex items-center gap-9">
            {navLinks.map((label) => (
              <a
                key={label}
                href="#"
                className="text-[18px] font-normal tracking-[-0.01em] text-[rgba(0,0,0,0.9)]
                           transition duration-300 leading-[26px] cursor-pointer
                           border-b border-transparent whitespace-nowrap"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button
            className="
              relative box-border cursor-pointer select-none align-middle
              min-w-[64px] h-10 px-[15px] pt-[10px] pb-[8px]
              text-[16px] leading-[171%] tracking-[-0.01em]
              font-gordita font-semibold text-[rgb(52,49,49)]
              bg-transparent outline-none
              border border-[rgba(52,49,49,0.5)] rounded-[64px]
              transition-colors duration-[250ms] ease-[cubic-bezier(0.4,0,0.2,1)]
              inline-flex items-center justify-center
            "
          >
            <span className="mr-2">Kendi Paketini Oluştur</span>
            <RightArrowIcon />
          </button>

          <div className="relative w-14 h-10 rounded-[64px] bg-[#E7E7E7] flex items-center justify-center p-1">
            <ShoppingIcon className="w-5 h-5" />
            {orderCount > 0 && (
              <div
                className="
                  absolute -top-1 -right-1
                  w-5 h-5 bg-[#2E7D32] text-white text-[12px]
                  font-semibold flex items-center justify-center
                  rounded-full
                "
              >
                {orderCount}
              </div>
            )}
          </div>

          <div className="w-14 h-10 rounded-[64px] bg-[#E7E7E7] flex items-center justify-center p-1">
            <UserIcon className="w-5 h-5" />
          </div>
        </div>

        <div className="md:hidden">
          <div className="w-8 h-8 bg-white" />
        </div>
      </div>
    </header>
  )
}
