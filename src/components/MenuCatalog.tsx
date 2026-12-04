import {Minus, Plus} from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategory,
  MenuItem,
} from '../config/bakeryConfig';
import {CartState} from '../utils/whatsapp';
import {BakeryImage} from './BakeryImage';

interface MenuCatalogProps {
  selectedCategory: MenuCategory;
  onSelectCategory: (category: MenuCategory) => void;
  cart: CartState;
  onUpdateQuantity: (itemId: string, delta: number) => void;
}

export function MenuCatalog({
  selectedCategory,
  onSelectCategory,
  cart,
  onUpdateQuantity,
}: MenuCatalogProps) {
  const filteredItems =
    selectedCategory === 'Semua'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section id="menu" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2">
          <p className="text-xs font-semibold tracking-wide text-[#C8232C]">
            Katalog Menu Harian
          </p>
          <h2 className="font-display text-2xl font-bold text-[#231814] sm:text-3xl">
            Pilih Roti Favoritmu
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-[#66564E] sm:text-base">
            Ketuk tombol tambah di tiap menu untuk menghitung estimasi pesanan
            otomatis sebelum kirim ke WhatsApp.
          </p>
        </div>

        {/* Segmented filter kategori ramah jempol */}
        <div
          role="tablist"
          aria-label="Filter kategori menu"
          className="flex flex-wrap gap-1.5 rounded-xl border border-[#E5DDD2] bg-[#F2ECE3] p-1.5"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(category)}
                className={`min-h-[40px] flex-1 sm:flex-initial rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8232C] ${
                  isActive
                    ? 'bg-white text-[#231814] shadow-xs'
                    : 'text-[#66564E] hover:text-[#231814]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid Kartu Menu */}
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {filteredItems.map((item) => (
          <MenuCard
            key={item.id}
            item={item}
            quantity={cart[item.id] ?? 0}
            onUpdateQuantity={onUpdateQuantity}
          />
        ))}
      </div>
    </section>
  );
}

interface MenuCardProps {
  item: MenuItem;
  quantity: number;
  onUpdateQuantity: (itemId: string, delta: number) => void;
}

function MenuCard({item, quantity, onUpdateQuantity}: MenuCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5DDD2] bg-white transition-transform duration-150 hover:-translate-y-0.5">
      {/* Foto Menu 4:3 */}
      <div className="aspect-[4/3] w-full overflow-hidden bg-[#F2ECE3]">
        <BakeryImage
          src={item.imageSrc}
          alt={item.name}
          fallbackFilename={item.fallbackFilename}
          fallbackLabel={item.name}
          variant="menu"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>

      {/* Konten Kartu */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <p className="text-xs font-medium text-[#66564E]">
            {item.category} · {item.unitLabel}
          </p>

          <h3 className="mt-1 font-display text-lg font-bold leading-snug text-[#231814]">
            {item.name}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-[#66564E]">
            {item.description}
          </p>
        </div>

        <div className="mt-5 border-t border-[#F2ECE3] pt-4">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs font-medium text-[#66564E]">Harga</span>
            <span className="tabular-nums text-lg font-bold text-[#231814]">
              {item.priceLabel}
            </span>
          </div>

          <div className="mt-3">
            {quantity === 0 ? (
              <button
                type="button"
                onClick={() => onUpdateQuantity(item.id, 1)}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#C8232C] bg-[#FDF1F1] px-4 py-2.5 text-sm font-semibold text-[#C8232C] transition-colors hover:bg-[#C8232C] hover:text-white active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8232C] cursor-pointer whitespace-nowrap"
              >
                <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {item.priceType === 'contact'
                    ? 'Masukkan Daftar Tanya'
                    : 'Tambah ke Pesanan'}
                </span>
              </button>
            ) : (
              <div className="flex min-h-[44px] items-center justify-between rounded-xl border border-[#E5DDD2] bg-[#FAF7F2] p-1">
                <button
                  type="button"
                  onClick={() => onUpdateQuantity(item.id, -1)}
                  aria-label={`Kurangi jumlah ${item.name}`}
                  className="flex h-10 w-11 items-center justify-center rounded-lg bg-white text-[#231814] border border-[#E5DDD2] transition-colors hover:bg-[#F2ECE3] active:scale-95 cursor-pointer"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>

                <span className="tabular-nums px-3 text-base font-bold text-[#231814]">
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={() => onUpdateQuantity(item.id, 1)}
                  aria-label={`Tambah jumlah ${item.name}`}
                  className="flex h-10 w-11 items-center justify-center rounded-lg bg-[#C8232C] text-white transition-colors hover:bg-[#A81B23] active:scale-95 cursor-pointer"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
