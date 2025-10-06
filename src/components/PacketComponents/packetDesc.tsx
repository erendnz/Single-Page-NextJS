export default function PacketDesc() {
  return (
    <div className="flex flex-col space-y-6">
      <div className="flex justify-between items-center gap-1.5">
        <span className="m-0 font-extrabold text-[1.75rem] leading-[130%]">Kendi Paketini Oluştur</span>
        <span className="cursor-pointer m-0 font-normal text-[1rem] leading-[120%] tracking-[-0.03em] text-[rgb(52,49,49)]">
          Nasıl Çalışır?
        </span>
      </div>
      <span className="m-0 font-normal text-[1rem] leading-[1.625rem] text-[rgba(0,0,0,0.6)]">
        Tercih ve ihtiyaçların doğrultusunda seçeceğin ürünlerden ve miktarlardan, sana özel bir paket oluşturalım.
      </span>
    </div>
  )
}
