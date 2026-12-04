import {MENU_ITEMS, MenuItem, STORE_INFO} from '../config/bakeryConfig';

export type CartState = Record<string, number>;

export interface OrderSummary {
  totalItems: number;
  fixedSubtotal: number;
  startingEstimateTotal: number;
  combinedMinimumTotal: number;
  hasFixedItems: boolean;
  hasStartingPriceItems: boolean;
  hasContactPriceItems: boolean;
  entries: Array<{
    item: MenuItem;
    quantity: number;
    lineSubtotal: number | null;
  }>;
}

export function formatRupiah(amount: number): string {
  return `Rp${amount.toLocaleString('id-ID')}`;
}

export function calculateOrderSummary(
  cart: CartState,
  items: MenuItem[] = MENU_ITEMS,
): OrderSummary {
  let totalItems = 0;
  let fixedSubtotal = 0;
  let startingEstimateTotal = 0;
  let hasFixedItems = false;
  let hasStartingPriceItems = false;
  let hasContactPriceItems = false;

  const entries: OrderSummary['entries'] = [];

  for (const item of items) {
    const quantity = cart[item.id] ?? 0;
    if (quantity <= 0) continue;

    totalItems += quantity;

    let lineSubtotal: number | null = null;
    if (item.priceType === 'fixed' && item.price !== null) {
      lineSubtotal = item.price * quantity;
      fixedSubtotal += lineSubtotal;
      hasFixedItems = true;
    } else if (item.priceType === 'starting' && item.price !== null) {
      lineSubtotal = item.price * quantity;
      startingEstimateTotal += lineSubtotal;
      hasStartingPriceItems = true;
    } else {
      hasContactPriceItems = true;
    }

    entries.push({
      item,
      quantity,
      lineSubtotal,
    });
  }

  return {
    totalItems,
    fixedSubtotal,
    startingEstimateTotal,
    combinedMinimumTotal: fixedSubtotal + startingEstimateTotal,
    hasFixedItems,
    hasStartingPriceItems,
    hasContactPriceItems,
    entries,
  };
}

export function buildWhatsAppOrderText(params: {
  summary: OrderSummary;
  customerName?: string;
  notes?: string;
}): string {
  const {summary, customerName, notes} = params;

  if (summary.totalItems === 0) {
    return [
      `Halo Admin ${STORE_INFO.brandName},`,
      'Saya mau tanya stok menu roti hari ini dan informasi pemesanan.',
      '',
      'Terima kasih!',
    ].join('\n');
  }

  const lines: string[] = [
    `Halo Admin ${STORE_INFO.brandName}, saya mau pesan:`,
    '',
  ];

  for (const {item, quantity, lineSubtotal} of summary.entries) {
    if (item.priceType === 'fixed' && lineSubtotal !== null) {
      lines.push(`- ${item.name} × ${quantity} (${formatRupiah(lineSubtotal)})`);
    } else if (item.priceType === 'starting' && lineSubtotal !== null) {
      lines.push(
        `- ${item.name} × ${quantity} (estimasi mulai ${formatRupiah(lineSubtotal)})`,
      );
    } else {
      lines.push(`- ${item.name} × ${quantity} (mohon info harga & stok)`);
    }
  }

  lines.push('');

  if (summary.combinedMinimumTotal > 0) {
    const estimatePrefix = summary.hasStartingPriceItems
      ? 'Estimasi total (mulai dari)'
      : 'Estimasi total';
    const extraSuffix = summary.hasContactPriceItems ? ' + Bolen (via Admin)' : '';
    lines.push(
      `${estimatePrefix}: ${formatRupiah(summary.combinedMinimumTotal)}${extraSuffix}`,
    );
  } else {
    lines.push('Total harga: Mohon info dari Admin');
  }

  if (customerName && customerName.trim().length > 0) {
    lines.push(`Nama pemesan: ${customerName.trim()}`);
  }

  if (notes && notes.trim().length > 0) {
    lines.push(`Catatan: ${notes.trim()}`);
  }

  lines.push('');
  lines.push(`Ambil di: ${STORE_INFO.landmark}, ${STORE_INFO.address}`);
  lines.push('Terima kasih!');

  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = STORE_INFO.whatsappNumber.replace(/[^\d]/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
