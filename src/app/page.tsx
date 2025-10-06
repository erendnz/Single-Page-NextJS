import PacketDesc from '@/components/PacketComponents/packetDesc';
import Basket from '@/components/SummaryCardComponents/summaryCard';
import Tabs from '@/components/tabs';

export default function CustomPacketPage() {
  return (
    <div className="mx-auto pt-16 pb-[96px] grid md:grid-cols-2 gap-x-[7.625rem]">
      <div className="flex flex-col space-y-10">
        <PacketDesc />
        <Tabs />
      </div>
      <Basket />
    </div>
  )
}
