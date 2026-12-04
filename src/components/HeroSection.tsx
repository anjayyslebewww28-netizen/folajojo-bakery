import {ArrowDownRight, Clock, MapPin, MessageCircle} from 'lucide-react';
import {MEDIA_SLOTS, STORE_INFO} from '../config/bakeryConfig';
import {buildWhatsAppUrl} from '../utils/whatsapp';
import {BakeryImage} from './BakeryImage';

export function HeroSection() {
  const quickChatUrl = buildWhatsAppUrl(
    `Halo Admin ${STORE_INFO.brandName}, saya mau tanya menu roti yang tersedia hari ini.`,
  );

  return (
    <section id="top" className="border-b border-[#E5DDD2] bg-[#FAF7F2]">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Kolom kiri: Headline & informasi inti */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-6">
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#C8232C]">
                {STORE_INFO.landmark} · Dok IV, Jayapura
              </p>

              <h1 className="font-display text-3xl font-bold leading-[1.15] tracking-tight text-[#231814] sm:text-4xl lg:text-[2.75rem]">
                Roti hangat setiap hari dari kios kontainer merah kami
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[#66564E] sm:text-[17px]">
                Mampir ke {STORE_INFO.brandName} untuk menikmati roti sobek susu yang
                lembut, roti manis satuan buat bekal, sampai bolen panggang pilihan.
                Hitung estimasi pesananmu di bawah lalu kirim langsung ke WhatsApp admin.
              </p>
            </div>

            {/* Info jam & lokasi ringkas tanpa pill/kotak bersarang */}
            <div className="grid grid-cols-1 gap-4 border-y border-[#E5DDD2] py-4 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <Clock
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#C8232C]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-[#66564E]">Jam Buka</p>
                  <p className="text-sm font-semibold text-[#231814]">
                    {STORE_INFO.openHours}
                  </p>
                  <p className="text-xs text-[#66564E]">{STORE_INFO.closedNote}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#C8232C]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-[#66564E]">Alamat Kios</p>
                  <p className="text-sm font-semibold text-[#231814]">
                    {STORE_INFO.address}
                  </p>
                  <p className="text-xs text-[#66564E]">
                    Patokan: {STORE_INFO.landmark}
                  </p>
                </div>
              </div>
            </div>

            {/* Tombol CTA besar ramah jempol di HP */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#menu"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#C8232C] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#A81B23] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8232C] whitespace-nowrap"
              >
                <span>Lihat Menu & Hitung Pesanan</span>
                <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={quickChatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#D8CEC0] bg-white px-5 py-3 text-base font-semibold text-[#231814] transition-colors hover:bg-[#F2ECE3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231814] whitespace-nowrap"
              >
                <MessageCircle
                  className="h-4 w-4 shrink-0 text-[#C8232C]"
                  aria-hidden="true"
                />
                <span>Chat Admin WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Kolom kanan: Slot Foto Kios Kontainer Merah */}
          <div className="flex flex-col lg:col-span-6">
            <div className="relative flex-1 overflow-hidden rounded-2xl border border-[#E5DDD2] bg-[#F2ECE3] aspect-[4/3] lg:aspect-auto lg:min-h-[360px]">
              <BakeryImage
                src={MEDIA_SLOTS.kiosk.src}
                alt={MEDIA_SLOTS.kiosk.alt}
                fallbackFilename={MEDIA_SLOTS.kiosk.fallbackFilename}
                fallbackLabel={MEDIA_SLOTS.kiosk.fallbackLabel}
                variant="kiosk"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mt-2.5 text-xs text-[#66564E]">
              Patokan lokasi: {STORE_INFO.landmark} di {STORE_INFO.address}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
