'use client'

import { tabData } from "@/data/tabData"
import { TabKey } from "@/types/tabKeyType"
import Dropdown from "./dropdown"
import { useState } from "react";

export default function Tabs() {

    const [activeTab, setActiveTab] = useState<TabKey>('menstrüel');

    return (
        <div>
            {/* Tab Labels */}
            <div className="flex">
                {(Object.keys(tabData) as Array<TabKey>).map((tab) => (
                    <div
                        key={tab}
                        onClick={(e) => {
                            setActiveTab(tab)
                            const target = e.currentTarget
                            const ripple = document.createElement('span')
                            ripple.className = 'tab-ripple'
                            ripple.style.left = `${e.nativeEvent.offsetX}px`
                            ripple.style.top = `${e.nativeEvent.offsetY}px`
                            target.appendChild(ripple)
                            setTimeout(() => ripple.remove(), 600)
                        }}
                        className={`relative flex-1 p-4 text-center font-semibold text-[1rem] cursor-pointer transition-colors duration-200
                            ${activeTab === tab ? 'text-black border-b-2 border-[rgb(52,49,49)]' : 'text-[rgb(52,49,49)]'}`}>
                        <span>{tab.charAt(0).toUpperCase() + tab.slice(1)} Ürünler</span>
                    </div>
                ))}
            </div>


            {/* Underline Separator */}
            <div className="h-[2px] bg-[rgba(0,0,0,0.12)] w-full mb-10" />

            {/* Tab Content */}
            <div className="space-y-6">
                {tabData[activeTab].map(({ key, title, Icon, items, description, colors }) => (
                    <Dropdown
                        key={key}
                        title={title}
                        Icon={Icon}
                        items={items}
                        description={description}
                        colors={colors}
                    />
                ))}
            </div>
        </div>
    )
}



