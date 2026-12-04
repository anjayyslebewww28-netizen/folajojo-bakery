import {useState} from 'react';
import {Check, Copy, MessageCircle, Minus, Plus, Trash2} from 'lucide-react';
import {STORE_INFO} from '../config/bakeryConfig';
import {
  buildWhatsAppOrderText,
  buildWhatsAppUrl,
  formatRupiah,
  OrderSummary,
} from '../utils/whatsapp';

interface OrderSummaryPanelProps {
  summary: OrderSummary;
  customerName: string;
  onCustomerNameChange: (val: string) => void;
  notes: string;
  onNotesChange: (val: string) => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onClearCart: () => void;
  compact?: boolean;
}

export function OrderSummaryPanel({
  summary,
  customerName,
  onCustomerNameChange,
  notes,
  onNotesChange,
  onUpdateQuantity,
  onClearCart,
  compact = false,
}: OrderSummaryPanelProps) {
  const [copied, setCopied] = useState(false);

  const whatsappText = buildWhatsAppOrderText({
    summary,
    customerName,
    notes,
  });
  const whatsappUrl = buildWhatsAppUrl(whatsappText);

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(whatsappText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Abaikan jika clipboard diblokir browser
    }
  };

  return (
    <div className="flex flex-col gap-5">
      {summary.totalItems === 0 ? (
        <div className="rounded-xl border border-dashed border-[#D8CEC0] bg-[#FAF7F2] p-6 text-center">
          <p className="text-base font-semibold text-[#231814]">
            Belum ada roti yang dipilih
          </p>
          <p className="mt-1.5 text-sm text-[#66564E]">
            Ketuk tombol tambah pada menu roti untuk menghitung jumlah dan
            estimasi harga otomatis.
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#D8CEC0] bg-white px-4 py-2.5 text-sm font-semibold text-[#231814] transition-colors hover:bg-[#F2ECE3]"
          >
            <MessageCircle
              className="h-4 w-4 text-[#C8232C]"
              aria-hidden="true"
            />
            <span>Atau Langsung Tanya Admin</span>
          </a>
        </div>
      ) : (
        <>
          {/* Daftar item terpilih */}
          <ul className="divide-y divide-[#E5DDD2] border-y border-[#E5DDD2]">
            {summary.entries.map(({item, quantity, lineSubtotal}) => (
              <li
                key={item.id}
                className="flex items-center justify-between gap-3 py-3.5"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-[#231814] sm:text-base">
                    {item.name}
                  </p>
                  <p className="tabular-nums text-xs text-[#66564E] sm:text-sm">
                    {item.priceType === 'fixed' && lineSubtotal !== null && (
                      <>
                        {item.priceLabel} × {quantity} ={' '}
                        <span className="font-semibold text-[#231814]">
                          {formatRupiah(lineSubtotal)}
                        </span>
                      </>
                    )}
                    {item.priceType === 'starting' && lineSubtotal !== null && (
                      <>
                        {item.priceLabel} × {quantity} ={' '}
                        <span className="font-semibold text-[#231814]">
                          mulai {formatRupiah(lineSubtotal)}
                        </span>
                      </>
                    )}
                    {item.priceType === 'contact' && (
                      <span>{quantity}× · Harga dikonfirmasi Admin</span>
                    )}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => onUpdateQuantity(item.id, -1)}
                    aria-label={`Kurangi ${item.name}`}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5DDD2] bg-[#FAF7F2] text-[#231814] transition-colors hover:bg-[#F2ECE3] cursor-pointer"
                  >
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span className="tabular-nums w-7 text-center text-sm font-bold text-[#231814]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => onUpdateQuantity(item.id, 1)}
                    aria-label={`Tambah ${item.name}`}
                    className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#C8232C] text-white transition-colors hover:bg-[#A81B23] cursor-pointer"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </li>
            ))}
          </ul>

          {/* Catatan opsional untuk admin */}
          <div
            className={`grid gap-3 ${
              compact ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'
            }`}
          >
            <div>
              <label
                htmlFor={compact ? 'drawer-name' : 'inline-name'}
                className="block text-xs font-medium text-[#66564E]"
              >
                Nama Pemesan (opsional)
              </label>
              <input
                id={compact ? 'drawer-name' : 'inline-name'}
                type="text"
                value={customerName}
                onChange={(e) => onCustomerNameChange(e.target.value)}
                placeholder="Mis. Ibu Rina"
                className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D8CEC0] bg-[#FAF7F2] px-3.5 py-2 text-sm text-[#231814] placeholder:text-[#9A8B82] focus:border-[#C8232C] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor={compact ? 'drawer-notes' : 'inline-notes'}
                className="block text-xs font-medium text-[#66564E]"
              >
                Catatan Rasa / Jam Ambil (opsional)
              </label>
              <input
                id={compact ? 'drawer-notes' : 'inline-notes'}
                type="text"
                value={notes}
                onChange={(e) => onNotesChange(e.target.value)}
                placeholder="Mis. Sobek coklat keju, ambil jam 4"
                className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D8CEC0] bg-[#FAF7F2] px-3.5 py-2 text-sm text-[#231814] placeholder:text-[#9A8B82] focus:border-[#C8232C] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* Ringkasan Kalkulator */}
          <div className="space-y-2 rounded-xl bg-[#F2ECE3] p-4">
            <div className="flex items-center justify-between text-sm text-[#66564E]">
              <span>Total Item</span>
              <span className="tabular-nums font-semibold text-[#231814]">
                {summary.totalItems} item
              </span>
            </div>

            {summary.hasFixedItems && (
              <div className="flex items-center justify-between text-sm text-[#66564E]">
                <span>Subtotal Harga Tetap</span>
                <span className="tabular-nums font-semibold text-[#231814]">
                  {formatRupiah(summary.fixedSubtotal)}
                </span>
              </div>
            )}

            {summary.hasStartingPriceItems && (
              <div className="flex items-center justify-between text-sm text-[#66564E]">
                <span>Roti Manis Satuan (mulai Rp3.500)</span>
                <span className="tabular-nums font-semibold text-[#231814]">
                  mulai {formatRupiah(summary.startingEstimateTotal)}
                </span>
              </div>
            )}

            <div className="flex items-baseline justify-between border-t border-[#DFD4C5] pt-2.5">
              <span className="text-sm font-semibold text-[#231814]">
                {summary.hasStartingPriceItems
                  ? 'Estimasi Total (Mulai)'
                  : 'Estimasi Total'}
              </span>
              <span className="tabular-nums text-xl font-bold text-[#C8232C]">
                {summary.combinedMinimumTotal > 0
                  ? formatRupiah(summary.combinedMinimumTotal)
                  : 'Via Admin'}
              </span>
            </div>

            {(summary.hasStartingPriceItems || summary.hasContactPriceItems) && (
              <p className="text-xs leading-relaxed text-[#66564E]">
                {summary.hasStartingPriceItems &&
                  'Harga Roti Manis Satuan menyesuaikan varian pilihan. '}
                {summary.hasContactPriceItems &&
                  'Harga dan stok Bolen akan dikonfirmasi langsung oleh Admin di WhatsApp.'}
              </p>
            )}
          </div>

          {/* Tombol Pesan via WhatsApp & Aksi Pendukung */}
          <div className="flex flex-col gap-2.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#C8232C] px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-[#A81B23] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8232C]"
            >
              <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Pesan via WhatsApp</span>
            </a>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleCopyText}
                className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#D8CEC0] bg-white px-3 py-2 text-sm font-medium text-[#231814] transition-colors hover:bg-[#FAF7F2] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check
                      className="h-4 w-4 text-[#231814]"
                      aria-hidden="true"
                    />
                    <span>Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Salin Pesanan</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onClearCart}
                className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#D8CEC0] bg-white px-3 py-2 text-sm font-medium text-[#66564E] transition-colors hover:text-[#C8232C] hover:bg-[#FDF1F1] cursor-pointer"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                <span>Kosongkan</span>
              </button>
            </div>

            <p className="text-center text-xs text-[#66564E]">
              Nomor WhatsApp Admin saat ini: {STORE_INFO.whatsappDisplay}
            </p>
          </div>
        </>
      )}
    </div>
  );
}
