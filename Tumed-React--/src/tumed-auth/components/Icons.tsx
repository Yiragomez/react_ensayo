import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "currentColor",
  "aria-hidden": true,
};

export const UserIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="8" r="4.2" />
    <path d="M4 20.5c0-4.2 3.6-6.5 8-6.5s8 2.3 8 6.5z" />
  </svg>
);

export const UserPlusIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <circle cx="9.5" cy="8" r="4" />
    <path d="M2 20.5c0-4 3.4-6.3 7.5-6.3s7.5 2.3 7.5 6.3z" />
    <path d="M19 6v3h-3v2h3v3h2v-3h3V9h-3V6z" />
  </svg>
);

export const MailIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1.5 2.2v.4L12 13l7.5-5.4v-.4L12 11.5z" />
  </svg>
);

export const LockIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M7 10V7.5a5 5 0 0 1 10 0V10h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zm2.2 0h5.6V7.5a2.8 2.8 0 0 0-5.6 0zM12 13.5a1.6 1.6 0 0 0-.8 3v1.9h1.6v-1.9a1.6 1.6 0 0 0-.8-3z" />
  </svg>
);

export const PhoneIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
  </svg>
);

export const PinIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
  </svg>
);

export const EyeIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 5C6.5 5 2.4 8.6 1 12c1.4 3.4 5.5 7 11 7s9.6-3.6 11-7c-1.4-3.4-5.5-7-11-7zm0 11.2A4.2 4.2 0 1 1 12 7.8a4.2 4.2 0 0 1 0 8.4zm0-6.4a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4z" />
  </svg>
);

export const EyeOffIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M3.3 2 2 3.3l3.2 3.2C3.4 7.8 1.9 9.7 1 12c1.4 3.4 5.5 7 11 7 1.8 0 3.4-.4 4.9-1l3.8 3.8 1.3-1.3zM12 16.2a4.2 4.2 0 0 1-4.2-4.2c0-.5.1-.9.3-1.3l5.2 5.2c-.4.2-.8.3-1.3.3zM12 5c-1 0-1.9.15-2.8.4l2 2a4.2 4.2 0 0 1 5 5l2.8 2.8C20.8 13.9 22 12.9 23 12c-1.4-3.4-5.5-7-11-7z" />
  </svg>
);

export const ArrowLeftIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M11 5l-7 7 7 7 1.4-1.4L7.8 13H20v-2H7.8l4.6-4.6z" />
  </svg>
);

export const ShieldCheckIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5zm-1.4 14-3.6-3.6 1.4-1.4 2.2 2.2 5-5 1.4 1.4z" />
  </svg>
);

export const PharmacyIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M3 9.5 4.5 4h15L21 9.5a3 3 0 0 1-2 2.8V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-7.7a3 3 0 0 1-2-2.8zM10.5 12v2h-2v2h2v2h2v-2h2v-2h-2v-2z" />
  </svg>
);

export const StoreIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M4 3h16l1 5a3 3 0 0 1-5.3 1.9 3 3 0 0 1-4.7 0 3 3 0 0 1-4.7 0A3 3 0 0 1 3 8zM5 12.2a4.4 4.4 0 0 0 2-.5V19h10v-7.3a4.4 4.4 0 0 0 2 .5V21H5z" />
  </svg>
);

export const AdminIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5zm0 5.2a2.4 2.4 0 1 1 0 4.8 2.4 2.4 0 0 1 0-4.8zm0 12.3c-1.9-.9-3.700-2.700-4.700-5 .9-1.300 3-2 4.700-2s3.800.7 4.700 2c-1 2.300-2.800 4.100-4.700 5z" />
  </svg>
);
