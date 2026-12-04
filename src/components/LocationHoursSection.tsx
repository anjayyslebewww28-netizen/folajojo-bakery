import {Clock, ExternalLink, MapPin, MessageCircle} from 'lucide-react';
import {MEDIA_SLOTS, STORE_INFO} from '../config/bakeryConfig';
import {buildWhatsAppUrl} from '../utils/whatsapp';
import {BakeryImage} from './BakeryImage';

export function LocationHoursSection() {
  const askDirectionUrl = buildWhatsAppUrl(
    `Halo Admin ${STORE_INFO.brandName}, saya mau mampir ke kios di Jl. Soa Siu No. 17, Dok IV. Kiosnya buka ya hari ini?`,
  );

  return (
    <section
      id="lokasi"
      className="border-t border-[#E5DDD2] bg-[#F2ECE3]/60 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Foto Kios Kontainer Merah sebagai Patokan */}
          <div className="lg:col-span-6">
            <div className="h-full overflow-hidden rounded-2xl border border-[#E5DDD2] bg-white aspect-[4/3] lg:aspect-auto lg:min-h-[340px]">
              <BakeryImage
                src={MEDIA_SLOTS.kiosk.src}
                alt={MEDIA_SLOTS.kiosk.alt}
                fallbackFilename={MEDIA_SLOTS.kiosk.fallbackFilename}
                fallbackLabel={MEDIA_SLOTS.kiosk.fallbackLabel}
                variant="kiosk"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Informasi Lokasi & Jam Operasional */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-wide text-[#C8232C]">
                Lokasi & Jam Operasional
              </p>
              <h2 className="font-display text-2xl font-bold text-[#231814] sm:text-3xl">
                Mampir ke Kios Kontainer Merah di Dok IV
              </h2>
              <p className="text-sm leading-relaxed text-[#66564E] sm:text-base">
                Kios kami mudah dikenali dari kontainer berwarna merah di pinggir
                Jl. Soa Siu. Kamu bisa langsung datang membeli atau pesan dulu lewat
                WhatsApp supaya tinggal ambil.
              </p>
            </div>

            <div className="space-y-4 rounded-2xl border border-[#E5DDD2] bg-white p-5 sm:p-6">
              <div className="flex items-start gap-3.5">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#C8232C]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-[#66564E]">Alamat</p>
                  <p className="mt-0.5 text-base font-bold text-[#231814]">
                    {STORE_INFO.address}
                  </p>
                  <p className="mt-0.5 text-sm text-[#66564E]">
                    Patokan: {STORE_INFO.landmark}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#F2ECE3] pt-4 flex items-start gap-3.5">
                <Clock
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#C8232C]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-[#66564E]">
                    Jam Operasional
                  </p>
                  <p className="mt-0.5 text-base font-bold text-[#231814]">
                    {STORE_INFO.openHours}
                  </p>
                  <p className="mt-0.5 text-sm text-[#66564E]">
                    {STORE_INFO.closedNote}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={STORE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#231814] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#3A2923] whitespace-nowrap"
              >
                <span>Buka Petunjuk Maps</span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={askDirectionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl border border-[#D8CEC0] bg-white px-5 py-3 text-sm font-semibold text-[#231814] transition-colors hover:bg-[#FAF7F2] whitespace-nowrap"
              >
                <MessageCircle
                  className="h-4 w-4 shrink-0 text-[#C8232C]"
                  aria-hidden="true"
                />
                <span>Tanya Admin</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
