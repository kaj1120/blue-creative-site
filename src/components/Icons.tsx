import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
};

export const StrategyIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M6 6l2 2M8 6l-2 2M16 16l2 2M18 16l-2 2" />
    <circle cx="6" cy="18" r="1.5" />
    <path d="M14 5h5v5" />
    <path d="M19 5c-3 0-5 2-5 5v2c0 3-2 5-5 5" />
  </svg>
);

export const MobileIcon = (p: P) => (
  <svg {...base} {...p}>
    <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
    <path d="M6 6h12M6 18h12" />
  </svg>
);

export const ChartIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M3 3v18h18" />
    <path d="M7 15l4-4 3 3 6-6" />
    <path d="M16 8h4v4" />
  </svg>
);

export const BoxIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 2.5l8 4.5v10l-8 4.5-8-4.5V7l8-4.5z" />
    <path d="M12 12l8-4.5M12 12L4 7.5M12 12v9.5" />
    <path d="M8 5l8 4.5" />
  </svg>
);

export const SystemIcon = (p: P) => (
  <svg {...base} {...p}>
    <rect x="3" y="3" width="6" height="6" rx="1.5" />
    <rect x="15" y="3" width="6" height="6" rx="1.5" />
    <rect x="9" y="15" width="6" height="6" rx="1.5" />
    <path d="M9 6h6M6 9v3h12V9M12 12v3" />
  </svg>
);

export const SmileIcon = (p: P) => (
  <svg {...base} strokeWidth={2} {...p}>
    <circle cx="8" cy="8" r="1" fill="currentColor" />
    <circle cx="16" cy="6" r="1" fill="currentColor" />
    <path d="M3 13c3 5 13 6 18-1" />
  </svg>
);

export const PlusIcon = (p: P) => (
  <svg {...base} strokeWidth={1.25} {...p}>
    <path d="M12 4v16M4 12h16" />
  </svg>
);

export const MinusIcon = (p: P) => (
  <svg {...base} strokeWidth={1.25} {...p}>
    <path d="M4 12h16" />
  </svg>
);

export const ArrowRightIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 12h16M13 5l7 7-7 7" />
  </svg>
);

export const ArrowUpRightIcon = (p: P) => (
  <svg {...base} strokeWidth={1.75} {...p}>
    <path d="M7 17L17 7M8 7h9v9" />
  </svg>
);

export const ChevronLeftIcon = (p: P) => (
  <svg {...base} strokeWidth={2} {...p}>
    <path d="M15 5l-7 7 7 7" />
  </svg>
);

export const ChevronRightIcon = (p: P) => (
  <svg {...base} strokeWidth={2} {...p}>
    <path d="M9 5l7 7-7 7" />
  </svg>
);

export const ChevronDownIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M6 9l6 6 6-6" />
  </svg>
);

export const CheckIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M20 6L9 17l-5-5" />
  </svg>
);

export const StarIcon = (p: P) => (
  <svg viewBox="0 0 16 16" fill="currentColor" {...p}>
    <path d="M7.522 2.302c.153-.311.23-.467.334-.517a.33.33 0 0 1 .287 0c.105.05.182.206.335.517l1.458 2.953a.7.7 0 0 0 .101.174.4.4 0 0 0 .104.075c.044.02.095.028.196.043l3.26.477c.344.05.516.075.595.159.07.073.102.173.089.273-.015.114-.14.235-.388.477l-2.359 2.298a.7.7 0 0 0-.134.15.3.3 0 0 0-.04.122.7.7 0 0 0 .02.2l.557 3.245c.059.342.088.513.033.615a.33.33 0 0 1-.232.168c-.114.021-.267-.06-.575-.22l-2.915-1.534a.7.7 0 0 0-.184-.081.3.3 0 0 0-.128 0 .7.7 0 0 0-.184.081L4.837 13.51c-.308.162-.461.242-.575.222a.33.33 0 0 1-.232-.17c-.055-.1-.026-.272.033-.614l.556-3.245a.7.7 0 0 0 .02-.2.3.3 0 0 0-.04-.122.7.7 0 0 0-.133-.15L2.107 6.933c-.249-.242-.373-.363-.388-.477-.013-.1.02-.2.088-.273.08-.084.252-.11.595-.16l3.26-.476c.102-.015.153-.022.197-.043a.3.3 0 0 0 .104-.075.7.7 0 0 0 .1-.174z" />
  </svg>
);

export const StarOutlineIcon = (p: P) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M7.522 2.302c.153-.311.23-.467.334-.517a.33.33 0 0 1 .287 0c.105.05.182.206.335.517l1.458 2.953a.7.7 0 0 0 .101.174.4.4 0 0 0 .104.075c.044.02.095.028.196.043l3.26.477c.344.05.516.075.595.159.07.073.102.173.089.273-.015.114-.14.235-.388.477l-2.359 2.298a.7.7 0 0 0-.134.15.3.3 0 0 0-.04.122.7.7 0 0 0 .02.2l.557 3.245c.059.342.088.513.033.615a.33.33 0 0 1-.232.168c-.114.021-.267-.06-.575-.22l-2.915-1.534a.7.7 0 0 0-.184-.081.3.3 0 0 0-.128 0 .7.7 0 0 0-.184.081L4.837 13.51c-.308.162-.461.242-.575.222a.33.33 0 0 1-.232-.17c-.055-.1-.026-.272.033-.614l.556-3.245a.7.7 0 0 0 .02-.2.3.3 0 0 0-.04-.122.7.7 0 0 0-.133-.15L2.107 6.933c-.249-.242-.373-.363-.388-.477-.013-.1.02-.2.088-.273.08-.084.252-.11.595-.16l3.26-.476c.102-.015.153-.022.197-.043a.3.3 0 0 0 .104-.075.7.7 0 0 0 .1-.174z" />
  </svg>
);

export const BuildingIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 21V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v16M14 9h5a1 1 0 0 1 1 1v11M3 21h18" />
    <path d="M7 8h2M7 12h2M7 16h2M17 13h1M17 17h1" />
  </svg>
);

export const PhoneIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
  </svg>
);

export const MailIcon = (p: P) => (
  <svg {...base} {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </svg>
);

export const MenuIcon = (p: P) => (
  <svg {...base} strokeWidth={1.75} {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const CloseIcon = (p: P) => (
  <svg {...base} strokeWidth={1.75} {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);
