import TangaPedIcon from '../../public/icons/tangaPed'
import SuperPedIcon from '../../public/icons/superPed'
import PedIcon from '../../public/icons/ped'
import DailyPedIcon from '../../public/icons/dailyPed'
import HeatTapeIcon from '../../public/icons/heatTape'
import EsssentialsIcon from '../../public/icons/essentials'
import EsssentialsBlackIcon from '../../public/icons/essentialsBlack'
import HeatTapeBlackIcon from '../../public/icons/heatTapeBlackIcon'
import PedBlackIcon from '../../public/icons/pedBlackIcon'
import DailyPedBlackIcon from '../../public/icons/dailyPedBlackIcon'
import TamponBlackIcon from '../../public/icons/tamponBlackIcon'
import { TabKey } from '@/types/tabKeyType'
import { DropdownProps } from '@/types/dropdownPropsType'

export const tabData: Record<
    TabKey,
    Array<DropdownProps & { key: string }>
> = {
    menstrüel: [
        {
            key: 'ped',
            title: 'beije Ped',
            Icon: PedBlackIcon,
            description: {
                text: 'Çoğu beije kullanıcısı normal yoğunlukta bir regl dönemi için abonelik paketinde 20 Standart, 20 Süper Ped tercih ediyor.'
            },
            items: [
                {
                    id: '1',
                    title: 'Standart Ped',
                    Icon: PedIcon,
                    bgColor: '#EF4E25',
                    price: 95.08,
                    maxQuantity: 60,
                    step: 10,
                    parentKey: 'Ped'
                },
                {
                    id: '2',
                    title: 'Süper Ped',
                    Icon: SuperPedIcon,
                    bgColor: '#B52129',
                    price: 106.15,
                    maxQuantity: 60,
                    step: 10,
                    parentKey: 'Ped'
                },
                {
                    id: '3',
                    title: 'Süper+ Ped',
                    Icon: SuperPedIcon,
                    bgColor: '#610D00',
                    price: 114.89,
                    maxQuantity: 60,
                    step: 10,
                    parentKey: 'Ped'
                },
            ]
        },
        {
            key: 'gunluk-ped',
            title: 'beije Günlük Ped',
            Icon: DailyPedBlackIcon,
            description: {
                text: "Kullanıcılarımızın %68'i akıntıları olan günlerde Standart Günlük Ped'i, regllerinin son günlerinde veya daha yoğun akıntıları olan günlerde ise Süper Günlük Ped'i tercih ediyor."
            },
            items: [
                {
                    id: '4',
                    title: 'Günlük',
                    Icon: DailyPedIcon,
                    bgColor: '#F68C1E',
                    price: 55.13,
                    maxQuantity: 100,
                    step: 10,
                    parentKey: 'Günlük Ped'
                },
                {
                    id: '5',
                    title: 'Süper Günlük',
                    Icon: DailyPedIcon,
                    bgColor: '#CE7328',
                    price: 63.89,
                    maxQuantity: 100,
                    step: 10,
                    parentKey: 'Günlük Ped'
                },
                {
                    id: '6',
                    title: 'Tanga',
                    Icon: TangaPedIcon,
                    bgColor: '#F5BA18',
                    price: 41.46,
                    maxQuantity: 100,
                    step: 10,
                    parentKey: 'Günlük Ped'
                },
            ]
        },
        {
            key: 'tampon',
            title: 'beije Tampon',
            Icon: TamponBlackIcon,
            items: [
                {
                    id: '7',
                    title: 'Mini Tampon',
                    Icon: TangaPedIcon,
                    bgColor: '#A2557C',
                    price: 98.65,
                    maxQuantity: 60,
                    step: 10,
                    parentKey: 'Tampon'
                },
                {
                    id: '8',
                    title: 'Standart Tampon',
                    Icon: TangaPedIcon,
                    bgColor: '#693566',
                    price: 204.42,
                    maxQuantity: 60,
                    step: 10,
                    parentKey: 'Tampon'
                },
                {
                    id: '9',
                    title: 'Süper Tampon',
                    Icon: TangaPedIcon,
                    bgColor: '#3C223C',
                    price: 113.45,
                    maxQuantity: 60,
                    step: 10,
                    parentKey: 'Tampon'
                },
            ]
        },
    ],
    destekleyici: [
        {
            key: 'ısı bandı',
            title: 'Isı Bandı',
            Icon: HeatTapeBlackIcon,
            description: {
                text: "Isı Bandı'nı hem kas ağrıların hem de regl ağrıların için kullanabilirsin!"
            },
            items: [
                {
                    id: '10',
                    title: "2’li Paket Isı Bandı",
                    Icon: HeatTapeIcon,
                    bgColor: '#F68C1E',
                    price: 99.58,
                    maxQuantity: 4,
                    parentKey: 'Isı Bandı'
                },
                {
                    id: '11',
                    title: "4’lü Paket Isı Bandı",
                    Icon: HeatTapeIcon,
                    bgColor: '#F68C1E',
                    price: 187.55,
                    maxQuantity: 8,
                    parentKey: 'Isı Bandı'
                },
            ]
        },
        {
            key: 'cycle essentials',
            title: 'Beije Cycle Essentials',
            Icon: EsssentialsBlackIcon,
            description: {
                text: "Cycle Essentials'ın bir şişesi, iki aylık döngüne yetecek miktarda, 32 kapsül içerir."
            },
            items: [
                {
                    id: '12',
                    title: "Beije Cycle Essentials",
                    Icon: EsssentialsIcon,
                    bgColor: '#CE7328',
                    price: 440.00,
                    maxQuantity: 2,
                    parentKey: 'Cycle Essentials'
                },
            ]
        },
        {
            key: 'cranberry essentials',
            title: 'Beije Cranberry Essentials',
            Icon: EsssentialsBlackIcon,
            description: {
                text: "Cranberry Essentials'ın bir şişesi, tamamı vegan bileşenlerden oluşan 30 kapsül içerir."
            },
            items: [
                {
                    id: '13',
                    title: "Beije Cranberry Essentials",
                    Icon: EsssentialsIcon,
                    bgColor: '#693566',
                    price: 345.00,
                    maxQuantity: 2,
                    parentKey: 'Cranberry Essentials'
                },
            ]
        },
    ],
}