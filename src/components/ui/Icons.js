const base = { fill: "none", stroke: "currentColor", strokeWidth: 1.3, "aria-hidden": true };

export const ArrowIcon = ({ className = "h-4 w-4" }) => (
  <svg viewBox="0 0 24 24" className={`rtl:-scale-x-100 ${className}`} {...base}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
);

export const ChevronIcon = ({ className = "h-2.5 w-2.5" }) => (
  <svg viewBox="0 0 10 10" className={className} {...base} strokeWidth={1.5}>
    <path d="M1.5 3.5 5 7l3.5-3.5" />
  </svg>
);

export const PlusIcon = ({ open = false, className = "h-4 w-4" }) => (
  <svg viewBox="0 0 16 16" className={className} {...base}>
    <path d="M1 8h14" />
    <path d="M8 1v14" className={`origin-center transition-transform duration-300 ${open ? "scale-y-0" : ""}`} />
  </svg>
);

export const CheckIcon = ({ className = "h-4 w-4" }) => (
    <svg viewBox="0 0 16 16" className={className} {...base} strokeWidth={1.5}>
      <path d="m3 8.5 3 3 7-7" />
    </svg>
  );
  
  export const DashIcon = ({ className = "h-4 w-4" }) => (
    <svg viewBox="0 0 16 16" className={className} {...base}>
      <path d="M4 8h8" />
    </svg>
  );

  export const ChatIcon = ({ className = "h-5 w-5" }) => (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M4 19.5 5.2 16A8 8 0 1 1 8 18.8Z" />
    </svg>
  );
  
  export const PhoneIcon = ({ className = "h-5 w-5" }) => (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2Z" />
    </svg>
  );
  
  export const MailIcon = ({ className = "h-5 w-5" }) => (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="1.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );