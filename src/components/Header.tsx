import {ShoppingBag} from 'lucide-react';
import {MEDIA_SLOTS, STORE_INFO} from '../config/bakeryConfig';
import {BakeryImage} from './BakeryImage';

interface HeaderProps {
  totalItems: number;
  onOpenCart: () => void;
}

export function Header({totalItems, onOpenCart}: HeaderProps) {
  return (
    <header className="border-b border-[#E5DDD2] bg-[#FAF7F2]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        {/* Zona 1: Brand lockup satu baris */}
        <a
          href="#top"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8232C] rounded-lg"
        >
          <BakeryImage
            src={MEDIA_SLOTS.logo.src}
            alt={MEDIA_SLOTS.logo.alt}
            fallbackFilename={MEDIA_SLOTS.logo.fallbackFilename}
            fallbackLabel={MEDIA_SLOTS.logo.fallbackLabel}
            variant="logo"
            className="h-10 w-10 rounded-xl border border-[#E5DDD2] object-cover shrink-0"
          />
          <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#231814] whitespace-nowrap shrink-0">
            {STORE_INFO.brandName}
          </span>
        </a>

        {/* Zona 2: Navigasi ringkas satu baris */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#66564E]"
        >
          <a
            href="#menu"
            className="hover:text-[#231814] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Menu Roti
          </a>
          <a
            href="#pesanan"
            className="hover:text-[#231814] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Pesanan
          </a>
          <a
            href="#kalkulator"
            className="hover:text-[#231814] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Kalkulator
          </a>
          <a
            href="#lokasi"
            className="hover:text-[#231814] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Lokasi & Jam Buka
          </a>
        </nav>

        {/* Zona 3: Satu tombol aksi utama */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#C8232C] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#A81B23] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8232C] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Pesanan</span>
            <span className="tabular-nums font-bold">({totalItems})</span>
          </button>
        </div>
      </div>
    </header>
  );
}
