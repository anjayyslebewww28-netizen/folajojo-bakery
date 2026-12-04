import {useEffect, useState} from 'react';
import {Croissant, MapPin, Store} from 'lucide-react';

interface BakeryImageProps {
  src: string;
  alt: string;
  fallbackFilename: string;
  fallbackLabel: string;
  variant: 'logo' | 'kiosk' | 'menu';
  className?: string;
}

/**
 * Komponen gambar tahan error (`onerror`).
 * Jika file gambar belum tersedia atau gagal dimuat, menampilkan bingkai placeholder
 * bergaya bakery hangat lengkap dengan label nama menu/file agar tata letak tetap rapi.
 */
export function BakeryImage({
  src,
  alt,
  fallbackFilename,
  fallbackLabel,
  variant,
  className = '',
}: BakeryImageProps) {
  const [hasError, setHasError] = useState(!src);

  useEffect(() => {
    setHasError(!src);
  }, [src]);

  if (!hasError && src) {
    return (
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={className}
      />
    );
  }

  if (variant === 'logo') {
    return (
      <div
        role="img"
        aria-label={alt}
        title={`Placeholder ${fallbackFilename}`}
        className={`flex items-center justify-center bg-[#C8232C] text-white font-display font-bold select-none ${className}`}
      >
        <span className="text-sm tracking-tight leading-none">FB</span>
      </div>
    );
  }

  if (variant === 'kiosk') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#F7EFE4] via-[#F2E6D8] to-[#EADACA] p-5 sm:p-6 text-[#231814] select-none ${className}`}
      >
        <div className="flex items-center justify-between gap-3 text-xs text-[#66564E]">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <Store className="w-4 h-4 text-[#C8232C]" aria-hidden="true" />
            Patokan Lokasi Kios
          </span>
          <span className="font-mono text-[11px] text-[#7D6B62]">
            {fallbackFilename}
          </span>
        </div>

        {/* Ilustrasi Kios Kontainer Merah Folajojo Bakery */}
        <div className="my-auto py-4 flex flex-col items-center justify-center">
          <svg
            viewBox="0 0 320 175"
            className="w-full max-w-[300px] h-auto drop-shadow-sm"
            aria-hidden="true"
          >
            {/* Bayangan tanah */}
            <ellipse cx="160" cy="160" rx="135" ry="8" fill="#D9C7B5" opacity="0.65" />

            {/* Badan kontainer merah */}
            <rect
              x="34"
              y="32"
              width="252"
              height="122"
              rx="6"
              fill="#C8232C"
              stroke="#8F171E"
              strokeWidth="2.5"
            />
            {/* Atap pelindung */}
            <path
              d="M24 34 L160 18 L296 34 L290 42 L30 42 Z"
              fill="#8F171E"
            />

            {/* Garis bergelombang kontainer */}
            <g stroke="#A81B23" strokeWidth="3">
              <line x1="52" y1="45" x2="52" y2="148" />
              <line x1="68" y1="45" x2="68" y2="148" />
              <line x1="84" y1="45" x2="84" y2="148" />
              <line x1="236" y1="45" x2="236" y2="148" />
              <line x1="252" y1="45" x2="252" y2="148" />
              <line x1="268" y1="45" x2="268" y2="148" />
            </g>

            {/* Jendela saji hangat di tengah */}
            <rect
              x="100"
              y="56"
              width="120"
              height="68"
              rx="3"
              fill="#FFF4E3"
              stroke="#5A3324"
              strokeWidth="2.5"
            />
            {/* Papan nama kios */}
            <rect
              x="104"
              y="40"
              width="112"
              height="20"
              rx="3"
              fill="#231814"
            />
            <text
              x="160"
              y="54"
              textAnchor="middle"
              fill="#FAF7F2"
              fontSize="10"
              fontWeight="700"
              fontFamily="sans-serif"
              letterSpacing="0.6"
            >
              FOLAJOJO BAKERY
            </text>

            {/* Rak roti di dalam jendela */}
            <line x1="108" y1="95" x2="212" y2="95" stroke="#B68B67" strokeWidth="2" />
            <ellipse cx="132" cy="89" rx="13" ry="7" fill="#D48D45" />
            <ellipse cx="160" cy="89" rx="14" ry="7.5" fill="#C47B35" />
            <ellipse cx="188" cy="89" rx="13" ry="7" fill="#DDA059" />

            {/* Meja saji kayu depan */}
            <rect
              x="92"
              y="122"
              width="136"
              height="9"
              rx="2"
              fill="#8D5836"
              stroke="#5A3324"
              strokeWidth="1.5"
            />

            {/* Tanaman pot di samping kios */}
            <rect x="292" y="132" width="14" height="20" rx="2" fill="#8D5836" />
            <circle cx="299" cy="126" r="10" fill="#5D7B52" />
          </svg>
        </div>

        <div className="border-t border-[#DFD1C0] pt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-1.5 font-semibold text-[#231814]">
            <MapPin className="w-3.5 h-3.5 text-[#C8232C] shrink-0" aria-hidden="true" />
            <span>{fallbackLabel} · Jl. Soa Siu No. 17, Dok IV</span>
          </div>
          <span className="text-[#66564E]">
            Siap diganti dengan foto asli kios
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`flex flex-col items-center justify-center gap-2.5 bg-gradient-to-br from-[#F7F0E6] to-[#EDE2D3] p-5 text-center border-b border-[#E5DDD2] select-none ${className}`}
    >
      <div className="w-12 h-12 rounded-full bg-white/80 border border-[#DFD1C0] flex items-center justify-center text-[#C8232C]">
        <Croissant className="w-6 h-6" aria-hidden="true" />
      </div>
      <div className="space-y-1">
        <p className="text-sm font-semibold text-[#231814]">{fallbackLabel}</p>
        <p className="text-xs font-mono text-[#66564E]">{fallbackFilename}</p>
      </div>
    </div>
  );
}
