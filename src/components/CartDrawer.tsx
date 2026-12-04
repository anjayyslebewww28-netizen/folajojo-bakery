import {useEffect} from 'react';
import {X} from 'lucide-react';
import {OrderSummary} from '../utils/whatsapp';
import {OrderSummaryPanel} from './OrderSummaryPanel';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  summary: OrderSummary;
  customerName: string;
  onCustomerNameChange: (val: string) => void;
  notes: string;
  onNotesChange: (val: string) => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  summary,
  customerName,
  onCustomerNameChange,
  notes,
  onNotesChange,
  onUpdateQuantity,
  onClearCart,
}: CartDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#231814]/45 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-[#E5DDD2] px-5 py-4">
          <div>
            <h2
              id="cart-drawer-title"
              className="font-display text-xl font-bold text-[#231814]"
            >
              Ringkasan Pesanan
            </h2>
            <p className="text-xs text-[#66564E]">
              Atur jumlah roti lalu kirim ke WhatsApp Admin
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup keranjang pesanan"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5DDD2] bg-[#FAF7F2] text-[#231814] transition-colors hover:bg-[#F2ECE3] cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          <OrderSummaryPanel
            summary={summary}
            customerName={customerName}
            onCustomerNameChange={onCustomerNameChange}
            notes={notes}
            onNotesChange={onNotesChange}
            onUpdateQuantity={onUpdateQuantity}
            onClearCart={onClearCart}
            compact
          />
        </div>
      </div>
    </div>
  );
}
