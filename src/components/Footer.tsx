import {MEDIA_SLOTS, STORE_INFO} from '../config/bakeryConfig';
import {BakeryImage} from './BakeryImage';

export function Footer() {
  return (
    <footer className="border-t border-[#E5DDD2] bg-[#FAF7F2] pb-20 sm:pb-10">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3.5">
            <BakeryImage
              src={MEDIA_SLOTS.logo.src}
              alt={MEDIA_SLOTS.logo.alt}
              fallbackFilename={MEDIA_SLOTS.logo.fallbackFilename}
              fallbackLabel={MEDIA_SLOTS.logo.fallbackLabel}
              variant="logo"
              className="h-11 w-11 rounded-xl border border-[#E5DDD2] object-cover shrink-0"
            />
            <div>
              <p className="font-display text-lg font-bold text-[#231814]">
                {STORE_INFO.brandName}
              </p>
              <p className="text-xs text-[#66564E] sm:text-sm">
                {STORE_INFO.address} · {STORE_INFO.openHours}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-[#66564E]">
            <a href="#menu" className="hover:text-[#231814] transition-colors">
              Menu
            </a>
            <a href="#pesanan" className="hover:text-[#231814] transition-colors">
              Pesanan
            </a>
            <a href="#kalkulator" className="hover:text-[#231814] transition-colors">
              Kalkulator
            </a>
            <a href="#lokasi" className="hover:text-[#231814] transition-colors">
              Lokasi & Jam Buka
            </a>
          </div>
        </div>

        <div className="mt-6 border-t border-[#E5DDD2] pt-5 flex flex-col gap-2 text-xs text-[#66564E] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {STORE_INFO.brandName}. Kios Kontainer Merah
            Dok IV, Jayapura.
          </p>
          <p>Buka {STORE_INFO.openHours}</p>
        </div>
      </div>
    </footer>
  );
}
