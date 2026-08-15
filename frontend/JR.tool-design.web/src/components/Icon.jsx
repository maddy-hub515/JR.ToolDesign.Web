// Small shared set of line icons matching the site's mark style (gear, diamond, etc).
// Kept in one file since every section borrows one or two of these.

const paths = {
  gear: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M22 12h-3M5 12H2M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1M18.4 18.4l-2.1-2.1M7.7 7.7 5.6 5.6" />
    </>
  ),
  diamond: <path d="M12 3 21 12 12 21 3 12z" />,
  square: <rect x="4" y="4" width="16" height="16" rx="1" />,
  sheet: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="1" />
      <path d="M8 8h8M8 12h8M8 16h5" />
    </>
  ),
  bolt: <path d="M13 2 4 14h6l-1 8 9-12h-6z" />,
  phone: (
    <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 5 5L14 13l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z" />
      <circle cx="12" cy="9" r="2.5" />
    </>
  ),
  check: <path d="m5 12 5 5L20 7" />,
  whatsapp: (
    <path d="M12 3a9 9 0 0 0-7.8 13.4L3 21l4.7-1.2A9 9 0 1 0 12 3zm4.9 12.6c-.2.6-1.2 1.1-1.7 1.2-.4.1-1 .1-1.6-.1a11 11 0 0 1-2-.9 8.6 8.6 0 0 1-3-3 9.3 9.3 0 0 1-1-1.9c-.2-.5-.2-1 0-1.5.2-.4.5-.7.8-1 .2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.7 1.7c.1.2.1.4 0 .6l-.4.5c-.1.2-.2.3 0 .5.4.6.9 1.2 1.4 1.6.5.4 1 .7 1.6 1 .2.1.4.1.5-.1l.5-.6c.2-.2.3-.2.5-.1l1.6.8c.2.1.4.2.4.4s0 .5-.2.7z" />
  ),
};

export default function Icon({ name, size = 22, strokeWidth = 1.6 }) {
  const isFilled = name === "whatsapp";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={isFilled ? "currentColor" : "none"}
      stroke={isFilled ? "none" : "currentColor"}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name] || paths.diamond}
    </svg>
  );
}
