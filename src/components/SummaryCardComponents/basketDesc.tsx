export default function BasketDesc() {
    return (
        <>
            <div className="flex justify-between items-center">
                <span className="font-black text-[1.75rem] leading-[130%]">
                    Özel Paketin
                </span>
                <div
                    className="bg-[#D2E7E0] rounded-[6px] flex items-center py-3 h-7">
                    <div className="w-3 h-3 rounded-full bg-[#0EB9B3] ml-2" />
                    <span className="text-[14px] font-black leading-[120%] px-3">
                        2 ayda bir gönderim
                    </span>
                </div>
            </div>
            <span className="font-medium text-[14px] leading-[22px]">
                Kişisel ihtiyacına yönelik istediğin miktarda Ped, Günlük Ped, Tampon veya destekleyici ürünler ekleyerek kendine özel bir paket oluşturabilirsin.
            </span>
        </>
    )
}




