import {useState} from 'react';
import {Delete, RotateCcw} from 'lucide-react';
import {formatRupiah} from '../utils/whatsapp';

type Operator = '+' | '-' | '×' | '÷';

interface QuickCalculatorProps {
  cartTotal: number;
}

function computeResult(a: number, b: number, op: Operator): number | null {
  switch (op) {
    case '+':
      return a + b;
    case '-':
      return a - b;
    case '×':
      return a * b;
    case '÷':
      return b === 0 ? null : a / b;
  }
}

function formatDisplayNumber(raw: string): string {
  if (raw === 'Error') return 'Tidak bisa dibagi 0';
  if (raw.endsWith('.')) {
    const intPart = Number(raw.slice(0, -1));
    return Number.isFinite(intPart)
      ? `${intPart.toLocaleString('id-ID')},`
      : raw;
  }
  if (raw.includes('.')) {
    const [intStr, decStr] = raw.split('.');
    const intVal = Number(intStr);
    const formattedInt = Number.isFinite(intVal)
      ? intVal.toLocaleString('id-ID')
      : intStr;
    return `${formattedInt},${decStr}`;
  }
  const num = Number(raw);
  if (!Number.isFinite(num)) return raw;
  return num.toLocaleString('id-ID', {maximumFractionDigits: 4});
}

export function QuickCalculator({cartTotal}: QuickCalculatorProps) {
  const [display, setDisplay] = useState<string>('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operator, setOperator] = useState<Operator | null>(null);
  const [waitingForNext, setWaitingForNext] = useState<boolean>(false);
  const [expression, setExpression] = useState<string>('');

  const numericValue = display === 'Error' ? 0 : Number(display);

  const handleClear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperator(null);
    setWaitingForNext(false);
    setExpression('');
  };

  const handleBackspace = () => {
    if (display === 'Error' || waitingForNext) {
      setDisplay('0');
      setWaitingForNext(false);
      return;
    }
    if (display.length <= 1 || (display.length === 2 && display.startsWith('-'))) {
      setDisplay('0');
      return;
    }
    setDisplay(display.slice(0, -1));
  };

  const handleDigit = (digits: string) => {
    if (display === 'Error') {
      setDisplay(digits === '000' ? '0' : digits);
      setPreviousValue(null);
      setOperator(null);
      setWaitingForNext(false);
      setExpression('');
      return;
    }

    if (waitingForNext) {
      setDisplay(digits === '000' ? '0' : digits);
      setWaitingForNext(false);
      return;
    }

    if (display === '0') {
      setDisplay(digits === '000' ? '0' : digits);
      return;
    }

    if (display.replace('.', '').length >= 12) return;
    setDisplay(`${display}${digits}`);
  };

  const handleDecimal = () => {
    if (display === 'Error') {
      setDisplay('0.');
      setWaitingForNext(false);
      return;
    }
    if (waitingForNext) {
      setDisplay('0.');
      setWaitingForNext(false);
      return;
    }
    if (!display.includes('.')) {
      setDisplay(`${display}.`);
    }
  };

  const handleOperator = (nextOp: Operator) => {
    if (display === 'Error') return;
    const current = Number(display);

    if (previousValue !== null && operator && !waitingForNext) {
      const result = computeResult(previousValue, current, operator);
      if (result === null) {
        setDisplay('Error');
        setPreviousValue(null);
        setOperator(null);
        setExpression('');
        setWaitingForNext(true);
        return;
      }
      const rounded = Math.round(result * 10000) / 10000;
      setDisplay(String(rounded));
      setPreviousValue(rounded);
      setOperator(nextOp);
      setExpression(`${rounded.toLocaleString('id-ID')} ${nextOp}`);
      setWaitingForNext(true);
      return;
    }

    setPreviousValue(current);
    setOperator(nextOp);
    setExpression(`${current.toLocaleString('id-ID')} ${nextOp}`);
    setWaitingForNext(true);
  };

  const handleEquals = () => {
    if (display === 'Error' || previousValue === null || operator === null) {
      return;
    }
    const current = Number(display);
    const result = computeResult(previousValue, current, operator);

    if (result === null) {
      setDisplay('Error');
      setPreviousValue(null);
      setOperator(null);
      setExpression('');
      setWaitingForNext(true);
      return;
    }

    const rounded = Math.round(result * 10000) / 10000;
    setExpression(
      `${previousValue.toLocaleString('id-ID')} ${operator} ${current.toLocaleString('id-ID')} =`,
    );
    setDisplay(String(rounded));
    setPreviousValue(null);
    setOperator(null);
    setWaitingForNext(true);
  };

  const handlePresetPrice = (amount: number, label: string) => {
    if (display === 'Error') {
      setDisplay(String(amount));
      setExpression(label);
      setWaitingForNext(false);
      return;
    }

    if (operator && waitingForNext) {
      setDisplay(String(amount));
      setWaitingForNext(false);
      return;
    }

    if (display === '0') {
      setDisplay(String(amount));
      setExpression(label);
      return;
    }

    // Jika sudah ada angka dan belum pilih operator, tambahkan langsung
    const sum = Number(display) + amount;
    setExpression(
      `${Number(display).toLocaleString('id-ID')} + ${amount.toLocaleString('id-ID')} =`,
    );
    setDisplay(String(sum));
    setWaitingForNext(true);
  };

  const handleLoadCartTotal = () => {
    if (cartTotal <= 0) return;
    setDisplay(String(cartTotal));
    setPreviousValue(null);
    setOperator(null);
    setWaitingForNext(false);
    setExpression('Total pesanan keranjang');
  };

  const handleCalculateChange = (cashPaid: number) => {
    const target =
      display !== 'Error' && numericValue > 0 ? numericValue : cartTotal;
    if (target <= 0) return;
    const change = cashPaid - target;
    setExpression(
      `${cashPaid.toLocaleString('id-ID')} - ${target.toLocaleString('id-ID')} =`,
    );
    setDisplay(String(change));
    setPreviousValue(null);
    setOperator(null);
    setWaitingForNext(true);
  };

  return (
    <section
      id="kalkulator"
      className="border-t border-[#E5DDD2] bg-[#FAF7F2] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Kolom Kiri: Judul & Pintasan Harga Kios */}
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-wide text-[#C8232C]">
                Kalkulator Hitung
              </p>
              <h2 className="font-display text-2xl font-bold text-[#231814] sm:text-3xl">
                Kalkulator Cepat Belanja & Kembalian
              </h2>
              <p className="text-sm leading-relaxed text-[#66564E] sm:text-base">
                Pakai kalkulator ini untuk menghitung campuran harga roti,
                total patungan, atau cek kembalian uang tunai saat di kios.
              </p>
            </div>

            <div className="space-y-3 rounded-2xl border border-[#E5DDD2] bg-white p-4 sm:p-5">
              <p className="text-xs font-semibold text-[#66564E]">
                Pintasan Harga Menu
              </p>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
                <button
                  type="button"
                  onClick={() => handlePresetPrice(15000, 'Roti Sobek Polos')}
                  className="flex min-h-[44px] items-center justify-between rounded-xl border border-[#E5DDD2] bg-[#FAF7F2] px-3.5 py-2 text-sm font-medium text-[#231814] transition-colors hover:bg-[#F2ECE3] cursor-pointer"
                >
                  <span>+ Roti Sobek Polos</span>
                  <span className="tabular-nums font-bold text-[#C8232C]">
                    15.000
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    handlePresetPrice(25000, 'Roti Sobek Aneka Rasa')
                  }
                  className="flex min-h-[44px] items-center justify-between rounded-xl border border-[#E5DDD2] bg-[#FAF7F2] px-3.5 py-2 text-sm font-medium text-[#231814] transition-colors hover:bg-[#F2ECE3] cursor-pointer"
                >
                  <span>+ Roti Sobek Aneka Rasa</span>
                  <span className="tabular-nums font-bold text-[#C8232C]">
                    25.000
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handlePresetPrice(3500, 'Roti Manis Satuan')}
                  className="flex min-h-[44px] items-center justify-between rounded-xl border border-[#E5DDD2] bg-[#FAF7F2] px-3.5 py-2 text-sm font-medium text-[#231814] transition-colors hover:bg-[#F2ECE3] cursor-pointer"
                >
                  <span>+ Roti Manis Satuan</span>
                  <span className="tabular-nums font-bold text-[#C8232C]">
                    3.500
                  </span>
                </button>

                {cartTotal > 0 && (
                  <button
                    type="button"
                    onClick={handleLoadCartTotal}
                    className="flex min-h-[44px] items-center justify-between rounded-xl border border-[#C8232C] bg-[#FDF1F1] px-3.5 py-2 text-sm font-semibold text-[#C8232C] transition-colors hover:bg-[#C8232C] hover:text-white cursor-pointer"
                  >
                    <span>Masukkan Total Keranjang</span>
                    <span className="tabular-nums font-bold">
                      {formatRupiah(cartTotal)}
                    </span>
                  </button>
                )}
              </div>

              <div className="border-t border-[#F2ECE3] pt-3">
                <p className="text-xs font-medium text-[#66564E]">
                  Cek Kembalian Cepat
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleCalculateChange(50000)}
                    disabled={numericValue <= 0 && cartTotal <= 0}
                    className="min-h-[42px] rounded-xl border border-[#D8CEC0] bg-white px-3 py-2 text-xs font-semibold text-[#231814] transition-colors hover:bg-[#F2ECE3] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                  >
                    Bayar Rp50.000
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCalculateChange(100000)}
                    disabled={numericValue <= 0 && cartTotal <= 0}
                    className="min-h-[42px] rounded-xl border border-[#D8CEC0] bg-white px-3 py-2 text-xs font-semibold text-[#231814] transition-colors hover:bg-[#F2ECE3] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                  >
                    Bayar Rp100.000
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Keypad Kalkulator */}
          <div className="lg:col-span-7">
            <div className="mx-auto max-w-md rounded-2xl border border-[#E5DDD2] bg-white p-4 sm:p-6 lg:ml-auto lg:mr-0">
              {/* Layar Kalkulator */}
              <div className="rounded-xl border border-[#E5DDD2] bg-[#FAF7F2] px-4 py-4 text-right">
                <p className="min-h-[20px] truncate text-xs font-medium text-[#66564E] tabular-nums">
                  {expression || '\u00A0'}
                </p>
                <p
                  aria-live="polite"
                  className="mt-1 overflow-x-auto text-3xl font-bold tracking-tight text-[#231814] tabular-nums sm:text-4xl"
                >
                  {formatDisplayNumber(display)}
                </p>
                <p className="mt-1 text-xs font-medium text-[#66564E] tabular-nums">
                  {display === 'Error'
                    ? 'Tekan C untuk mengulang'
                    : numericValue < 0
                      ? `Kurang ${formatRupiah(Math.abs(Math.round(numericValue)))}`
                      : `Nominal: ${formatRupiah(Math.round(numericValue))}`}
                </p>
              </div>

              {/* Tombol Keypad Ramah Jempol */}
              <div className="mt-4 grid grid-cols-4 gap-2.5">
                <button
                  type="button"
                  onClick={handleClear}
                  className="flex min-h-[52px] items-center justify-center gap-1 rounded-xl border border-[#E5DDD2] bg-[#FDF1F1] text-base font-bold text-[#C8232C] transition-colors hover:bg-[#F9E0E0] active:scale-[0.98] cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>C</span>
                </button>
                <button
                  type="button"
                  onClick={handleBackspace}
                  aria-label="Hapus satu digit"
                  className="flex min-h-[52px] items-center justify-center rounded-xl border border-[#E5DDD2] bg-[#F2ECE3] text-base font-semibold text-[#231814] transition-colors hover:bg-[#E7DED1] active:scale-[0.98] cursor-pointer"
                >
                  <Delete className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => handleOperator('÷')}
                  aria-label="Bagi"
                  className={`min-h-[52px] rounded-xl border text-xl font-semibold transition-colors active:scale-[0.98] cursor-pointer ${
                    operator === '÷' && waitingForNext
                      ? 'border-[#C8232C] bg-[#C8232C] text-white'
                      : 'border-[#E5DDD2] bg-[#F2ECE3] text-[#231814] hover:bg-[#E7DED1]'
                  }`}
                >
                  ÷
                </button>
                <button
                  type="button"
                  onClick={() => handleOperator('×')}
                  aria-label="Kali"
                  className={`min-h-[52px] rounded-xl border text-xl font-semibold transition-colors active:scale-[0.98] cursor-pointer ${
                    operator === '×' && waitingForNext
                      ? 'border-[#C8232C] bg-[#C8232C] text-white'
                      : 'border-[#E5DDD2] bg-[#F2ECE3] text-[#231814] hover:bg-[#E7DED1]'
                  }`}
                >
                  ×
                </button>

                {['7', '8', '9'].map((digit) => (
                  <button
                    key={digit}
                    type="button"
                    onClick={() => handleDigit(digit)}
                    className="min-h-[52px] rounded-xl border border-[#E5DDD2] bg-[#FAF7F2] text-xl font-semibold text-[#231814] tabular-nums transition-colors hover:bg-[#F2ECE3] active:scale-[0.98] cursor-pointer"
                  >
                    {digit}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => handleOperator('-')}
                  aria-label="Kurang"
                  className={`min-h-[52px] rounded-xl border text-xl font-semibold transition-colors active:scale-[0.98] cursor-pointer ${
                    operator === '-' && waitingForNext
                      ? 'border-[#C8232C] bg-[#C8232C] text-white'
                      : 'border-[#E5DDD2] bg-[#F2ECE3] text-[#231814] hover:bg-[#E7DED1]'
                  }`}
                >
                  −
                </button>

                {['4', '5', '6'].map((digit) => (
                  <button
                    key={digit}
                    type="button"
                    onClick={() => handleDigit(digit)}
                    className="min-h-[52px] rounded-xl border border-[#E5DDD2] bg-[#FAF7F2] text-xl font-semibold text-[#231814] tabular-nums transition-colors hover:bg-[#F2ECE3] active:scale-[0.98] cursor-pointer"
                  >
                    {digit}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => handleOperator('+')}
                  aria-label="Tambah"
                  className={`min-h-[52px] rounded-xl border text-xl font-semibold transition-colors active:scale-[0.98] cursor-pointer ${
                    operator === '+' && waitingForNext
                      ? 'border-[#C8232C] bg-[#C8232C] text-white'
                      : 'border-[#E5DDD2] bg-[#F2ECE3] text-[#231814] hover:bg-[#E7DED1]'
                  }`}
                >
                  +
                </button>

                {['1', '2', '3'].map((digit) => (
                  <button
                    key={digit}
                    type="button"
                    onClick={() => handleDigit(digit)}
                    className="min-h-[52px] rounded-xl border border-[#E5DDD2] bg-[#FAF7F2] text-xl font-semibold text-[#231814] tabular-nums transition-colors hover:bg-[#F2ECE3] active:scale-[0.98] cursor-pointer"
                  >
                    {digit}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={handleEquals}
                  aria-label="Sama dengan"
                  className="row-span-2 flex items-center justify-center rounded-xl bg-[#C8232C] text-2xl font-bold text-white transition-colors hover:bg-[#A81B23] active:scale-[0.98] cursor-pointer"
                >
                  =
                </button>

                <button
                  type="button"
                  onClick={() => handleDigit('0')}
                  className="min-h-[52px] rounded-xl border border-[#E5DDD2] bg-[#FAF7F2] text-xl font-semibold text-[#231814] tabular-nums transition-colors hover:bg-[#F2ECE3] active:scale-[0.98] cursor-pointer"
                >
                  0
                </button>
                <button
                  type="button"
                  onClick={() => handleDigit('000')}
                  className="min-h-[52px] rounded-xl border border-[#E5DDD2] bg-[#FAF7F2] text-base font-semibold text-[#231814] tabular-nums transition-colors hover:bg-[#F2ECE3] active:scale-[0.98] cursor-pointer"
                >
                  000
                </button>
                <button
                  type="button"
                  onClick={handleDecimal}
                  aria-label="Koma desimal"
                  className="min-h-[52px] rounded-xl border border-[#E5DDD2] bg-[#FAF7F2] text-xl font-semibold text-[#231814] transition-colors hover:bg-[#F2ECE3] active:scale-[0.98] cursor-pointer"
                >
                  ,
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
