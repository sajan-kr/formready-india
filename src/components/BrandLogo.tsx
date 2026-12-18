export function BrandLogo({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="30"
        height="30"
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="36"
          height="36"
          rx="9"
          fill={inverted ? '#23426B' : '#142B4A'}
        />
        <path
          d="M11 9.5C11 8.67157 11.6716 8 12.5 8H20.25L25 12.75V26.5C25 27.3284 24.3284 28 23.5 28H12.5C11.6716 28 11 27.3284 11 26.5V9.5Z"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M20 8V13H25"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M14.5 20L17 22.5L21.75 17.5"
          stroke="#7EB0FF"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={`font-display text-[17px] font-bold tracking-tight ${
          inverted ? 'text-white' : 'text-[#142B4A]'
        }`}
      >
        FormReady India
      </span>
    </span>
  );
}
