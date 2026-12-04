import {useMemo, useState} from 'react';
import {ShoppingBag} from 'lucide-react';
import {CartDrawer} from './components/CartDrawer';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {LocationHoursSection} from './components/LocationHoursSection';
import {MenuCatalog} from './components/MenuCatalog';
import {OrderSummaryPanel} from './components/OrderSummaryPanel';
import {QuickCalculator} from './components/QuickCalculator';
import {MENU_ITEMS, MenuCategory} from './config/bakeryConfig';
import {
  buildWhatsAppOrderText,
  calculateOrderSummary,
  CartState,
  formatRupiah,
} from './utils/whatsapp';

export default function App() {
  const [selectedCategory, setSelectedCategory] =
    useState<MenuCategory>('Semua');
  const [cart, setCart] = useState<CartState>({});
  const [customerName, setCustomerName] = useState('');
  const [notes, setNotes] = useState('');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const summary = useMemo(
    () => calculateOrderSummary(cart, MENU_ITEMS),
    [cart],
  );

  const whatsappPreviewText = useMemo(
    () => buildWhatsAppOrderText({summary, customerName, notes}),
    [summary, customerName, notes],
  );

  const handleUpdateQuantity = (itemId: string, delta: number) => {
    setCart((prev) => {
      const nextQty = Math.max(0, (prev[itemId] ?? 0) + delta);
      if (nextQty === 0) {
        const rest = {...prev};
        delete rest[itemId];
        return rest;
      }
      return {...prev, [itemId]: nextQty};
    });
  };

  const handleClearCart = () => {
    setCart({});
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#231814]">
      <Header
        totalItems={summary.totalItems}
        onOpenCart={() => setIsDrawerOpen(true)}
      />

      <main>
        <HeroSection />

        <MenuCatalog
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          cart={cart}
          onUpdateQuantity={handleUpdateQuantity}
        />

        {/* Bagian Kalkulator Pesanan & Pratinjau WhatsApp */}
        <section
          id="pesanan"
          className="border-t border-[#E5DDD2] bg-white py-12 sm:py-16"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Kolom Kiri: Penjelasan & Pratinjau Teks WhatsApp */}
              <div className="flex flex-col justify-between gap-6 lg:col-span-5">
                <div className="space-y-3">
                  <p className="text-xs font-semibold tracking-wide text-[#C8232C]">
                    Kalkulator Pesanan
                  </p>
                  <h2 className="font-display text-2xl font-bold text-[#231814] sm:text-3xl">
                    Hitung Estimasi & Pesan via WhatsApp
                  </h2>
                  <p className="text-sm leading-relaxed text-[#66564E] sm:text-base">
                    Pesananmu otomatis dirangkum menjadi pesan WhatsApp yang
                    rapi. Kamu tinggal klik tombol kirim tanpa perlu mengetik
                    ulang daftar roti.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E5DDD2] bg-[#FAF7F2] p-4 sm:p-5">
                  <p className="text-xs font-semibold text-[#66564E]">
                    Pratinjau Pesan WhatsApp
                  </p>
                  <pre className="mt-2.5 whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#231814] sm:text-sm">
                    {whatsappPreviewText}
                  </pre>
                </div>
              </div>

              {/* Kolom Kanan: Kalkulator Interaktif */}
              <div className="lg:col-span-7">
                <div className="rounded-2xl border border-[#E5DDD2] bg-white p-5 sm:p-6">
                  <OrderSummaryPanel
                    summary={summary}
                    customerName={customerName}
                    onCustomerNameChange={setCustomerName}
                    notes={notes}
                    onNotesChange={setNotes}
                    onUpdateQuantity={handleUpdateQuantity}
                    onClearCart={handleClearCart}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <QuickCalculator cartTotal={summary.combinedMinimumTotal} />

        <LocationHoursSection />
      </main>

      <Footer />

      {/* Bilah ringkasan cepat di bawah layar khusus HP saat ada item dipilih (<= 9% tinggi layar) */}
      {summary.totalItems > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E5DDD2] bg-white/95 px-4 py-2 backdrop-blur-xs md:hidden">
          <button
            type="button"
            onClick={() => setIsDrawerOpen(true)}
            className="flex min-h-[44px] w-full items-center justify-between gap-3 rounded-xl bg-[#C8232C] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#A81B23] active:scale-[0.99] cursor-pointer"
          >
            <span className="inline-flex items-center gap-2 whitespace-nowrap">
              <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="tabular-nums">{summary.totalItems} Item</span>
            </span>

            <span className="tabular-nums truncate">
              {summary.combinedMinimumTotal > 0
                ? `${summary.hasStartingPriceItems ? 'Mulai ' : ''}${formatRupiah(summary.combinedMinimumTotal)}`
                : 'Konfirmasi Admin'}
            </span>

            <span className="whitespace-nowrap underline underline-offset-2">
              Lihat & Kirim
            </span>
          </button>
        </div>
      )}

      <CartDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        summary={summary}
        customerName={customerName}
        onCustomerNameChange={setCustomerName}
        notes={notes}
        onNotesChange={setNotes}
        onUpdateQuantity={handleUpdateQuantity}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
