import type { ReactNode, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

// Inline SVG icons. They replace an external icon-font kit, which cost a
// render-blocking stylesheet plus webfont downloads for a couple of dozen
// glyphs. Each icon is 1em square, so size it with Tailwind `text-*` classes
// (e.g. `text-base`, `text-xl`) and colour it with `text-*` too.
function makeIcon(displayName: string, children: ReactNode, filled = false) {
  function Icon({ className = "", ...props }: IconProps) {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        width="1em"
        height="1em"
        fill={filled ? "currentColor" : "none"}
        stroke={filled ? "none" : "currentColor"}
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`inline-block shrink-0 ${className}`.trim()}
        {...props}
      >
        {children}
      </svg>
    );
  }
  Icon.displayName = displayName;
  return Icon;
}

export const SparklesIcon = makeIcon(
  "SparklesIcon",
  <>
    <path d="M11 4l1.8 4.7L17.5 10.5l-4.7 1.8L11 17l-1.8-4.7L4.5 10.5l4.7-1.8L11 4z" />
    <path d="M18.5 15.5v4M16.5 17.5h4M18 3.5v3M16.5 5h3" />
  </>,
);
export const ShieldIcon = makeIcon(
  "ShieldIcon",
  <>
    <path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z" />
    <path d="M9 12l2 2 4-4" />
  </>,
);
export const AccessibilityIcon = makeIcon(
  "AccessibilityIcon",
  <>
    <circle cx="12" cy="4.5" r="1.5" />
    <path d="M5 8.5l7 1.5 7-1.5M12 10v5M8.5 21l3.5-6 3.5 6" />
  </>,
);
// "Turn-key" research projects.
export const KeyIcon = makeIcon(
  "KeyIcon",
  <>
    <circle cx="8" cy="15.5" r="4" />
    <path d="M11 12.5L20 3.5M16.5 7l3 3M13.5 10l2 2" />
  </>,
);
export const TagIcon = makeIcon(
  "TagIcon",
  <>
    <path d="M3 11.5V4h7.5L21 14.5 14.5 21 3 11.5z" />
    <circle cx="7.5" cy="8.5" r="1.2" />
  </>,
);
export const ChartIcon = makeIcon(
  "ChartIcon",
  <path d="M4 4v16h16M7.5 15l4-4 3 3 5-6" />,
);
export const SurveyIcon = makeIcon(
  "SurveyIcon",
  <>
    <rect x="5" y="4" width="14" height="17" rx="2" />
    <path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3" />
  </>,
);
export const PulseIcon = makeIcon(
  "PulseIcon",
  <path d="M3 12h4l2-6 4 12 2-6h6" />,
);
export const HeartIcon = makeIcon(
  "HeartIcon",
  <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />,
);
export const UsersIcon = makeIcon(
  "UsersIcon",
  <>
    <circle cx="9" cy="8" r="3.2" />
    <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 5.2a3.2 3.2 0 0 1 0 5.6M17.5 14.3c2.1.8 3.5 2.9 3.5 5.7" />
  </>,
);
export const GlobeIcon = makeIcon(
  "GlobeIcon",
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.5 2.5 3.8 5.6 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.6-3.8-9S9.500 5.5 12 3z" />
  </>,
);
export const ArrowRightIcon = makeIcon(
  "ArrowRightIcon",
  <path d="M5 12h14M13 6l6 6-6 6" />,
);
export const CheckIcon = makeIcon(
  "CheckIcon",
  <path d="M5 12.5l4.5 4.5L19 7.500" />,
);
export const MenuIcon = makeIcon("MenuIcon", <path d="M4 8h16M4 16h16" />);
export const CloseIcon = makeIcon(
  "CloseIcon",
  <path d="M6 6l12 12M18 6L6 18" />,
);
export const PhoneIcon = makeIcon(
  "PhoneIcon",
  <path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
);
export const GearIcon = makeIcon(
  "GearIcon",
  <>
    <path d="M12.220 2h-.440a2 2 0 0 0-2 2v.180a2 2 0 0 1-1 1.730l-.430.250a2 2 0 0 1-2 0l-.150-.080a2 2 0 0 0-2.730.730l-.220.380a2 2 0 0 0 .730 2.730l.150.100a2 2 0 0 1 1 1.720v.510a2 2 0 0 1-1 1.740l-.150.090a2 2 0 0 0-.730 2.730l.220.380a2 2 0 0 0 2.730.730l.150-.080a2 2 0 0 1 2 0l.430.250a2 2 0 0 1 1 1.730V20a2 2 0 0 0 2 2h.440a2 2 0 0 0 2-2v-.180a2 2 0 0 1 1-1.730l.430-.250a2 2 0 0 1 2 0l.150.080a2 2 0 0 0 2.730-.730l.220-.390a2 2 0 0 0-.730-2.730l-.150-.080a2 2 0 0 1-1-1.740v-.500a2 2 0 0 1 1-1.740l.150-.090a2 2 0 0 0 .730-2.730l-.220-.380a2 2 0 0 0-2.730-.730l-.150.080a2 2 0 0 1-2 0l-.430-.250a2 2 0 0 1-1-1.730V4a2 2 0 0 0-2-2z" />
    <circle cx="12" cy="12" r="3" />
  </>,
);
export const PopoverIcon = makeIcon(
  "PopoverIcon",
  <>
    <rect x="3" y="7" width="13" height="13" rx="2" />
    <path d="M8 7V5a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-4" />
  </>,
);
export const CornerIcon = makeIcon(
  "CornerIcon",
  <>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <rect x="12" y="12" width="6" height="5" rx="1" />
  </>,
);
export const EmbedIcon = makeIcon(
  "EmbedIcon",
  <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
);
export const TrashIcon = makeIcon(
  "TrashIcon",
  <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6" />,
);
export const MailIcon = makeIcon(
  "MailIcon",
  <>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7.500l9 6 9-6" />
  </>,
);
export const PinIcon = makeIcon(
  "PinIcon",
  <>
    <path d="M12 21s-6.500-5.600-6.500-11a6.500 6.500 0 0 1 13 0c0 5.400-6.500 11-6.500 11z" />
    <circle cx="12" cy="10" r="2.300" />
  </>,
);
export const SunIcon = makeIcon(
  "SunIcon",
  <>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400" />
  </>,
);
export const MoonIcon = makeIcon(
  "MoonIcon",
  <path d="M20 14.500A8 8 0 0 1 9.500 4a8 8 0 1 0 10.500 10.500z" />,
);

export const StarIcon = makeIcon(
  "StarIcon",
  <path d="M12 2l2.900 6.300 6.900.700-5.200 4.600 1.500 6.800L12 17l-6.100 3.400 1.500-6.800L2.200 9l6.900-.700L12 2z" />,
  true,
);
export const LinkedInIcon = makeIcon(
  "LinkedInIcon",
  <path d="M6.500 8.500h-3V20h3V8.500zM5 3.500a1.800 1.800 0 1 0 0 3.600 1.800 1.800 0 0 0 0-3.600zM20.500 20h-3v-5.600c0-1.500-.600-2.400-1.800-2.400-1.300 0-2 .900-2 2.400V20h-3V8.500h3V10c.600-1 1.700-1.800 3.200-1.800 2.300 0 3.600 1.500 3.600 4.400V20z" />,
  true,
);
