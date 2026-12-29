const paths = {
  arrow: <path d="M6 18 18 6M8 6h10v10" />,
  up: <path d="M12 20V4M5 11l7-7 7 7" />,
  right: <path d="M3 12h18M13 4l8 8-8 8" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  lock: <><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
  star: <path d="M12 1v22M1 12h22M4.2 4.2l15.6 15.6M19.8 4.2 4.2 19.8" />,
  linkedin: <><rect x="1.5" y="1.5" width="21" height="21" rx="5" /><path d="M7 10v7M7 6.8v.2M11 17v-7M11 13c0-4 6-4 6 0v4" /></>,
  instagram: <><rect x="1.5" y="1.5" width="21" height="21" rx="5" /><circle cx="12" cy="12" r="5" /><path d="M18 5.8v.2" /></>,
  behance: <><rect x="1.5" y="1.5" width="21" height="21" rx="5" /><path d="M6 8v8h3a2 2 0 0 0 0-4.2H6h2.7A1.9 1.9 0 0 0 8.700 8H6M13.500 13.500h5c0-3.600-5-3.600-5 0 0 3 4 3.300 4.800 1.200M14.500 8.500h3" /></>,
  mail: <path d="m1.500 9 10.500-7 10.500 7v10a3 3 0 0 1-3 3h-15a3 3 0 0 1-3-3zl10.500 6.500L22.500 9" />,
};

export type IconName = keyof typeof paths;

export function Icon({ name, stroke = 1.6 }: { name: IconName; stroke?: number }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke}
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
  );
}
