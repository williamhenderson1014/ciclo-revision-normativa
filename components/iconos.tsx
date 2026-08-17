type Props = { size?: number; color?: string };

export function LogoCiclo({ size = 30 }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#12212e" />
      <path
        d="M16 8.6a7.4 7.4 0 1 0 7.05 5.13"
        stroke="#f2efe8"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M19.4 8.2l3.9 1.5-1.5 3.9" stroke="#b4552e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="16" cy="16" r="2.5" fill="#f2efe8" />
    </svg>
  );
}

export function IconoWhatsapp({ size = 13, color = "currentColor" }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3.5a8.5 8.5 0 0 0-7.3 12.85L3.5 20.5l4.3-1.13A8.5 8.5 0 1 0 12 3.5Z"
        stroke={color}
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M9.2 8.6c.3-.05.5.05.66.4l.55 1.2c.1.24.06.4-.08.58l-.36.44c-.14.17-.16.33-.05.53.5.92 1.3 1.6 2.28 2.02.22.09.38.05.52-.11l.42-.5c.16-.19.33-.23.56-.13l1.23.55c.31.14.42.35.36.66-.16.9-.94 1.36-1.9 1.24-2.5-.32-4.75-2.6-5.06-5.1-.11-.94.36-1.68 1.24-1.85l-.37.07Z"
        fill={color}
      />
    </svg>
  );
}

export function IconoLlamada({ size = 13, color = "currentColor" }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7.2 3.8 9 3.4c.5-.1.9.15 1.05.6l.9 2.6c.13.4 0 .8-.34 1.03l-1.3.9c.75 1.9 2.2 3.35 4.1 4.1l.9-1.3c.24-.33.63-.46 1.03-.33l2.6.9c.45.15.7.55.6 1.05l-.4 1.8c-.1.5-.5.85-1.02.87C10.6 15.9 8.1 13.4 6.33 4.8c.02-.5.37-.9.87-1Z"
        stroke={color}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconoFormulario({ size = 13, color = "currentColor" }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4.5" y="3.5" width="15" height="17" rx="2.5" stroke={color} strokeWidth="1.6" />
      <path d="M8 8.5h8M8 12.5h8M8 16.5h4.5" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function IconoCorreo({ size = 13, color = "currentColor" }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" stroke={color} strokeWidth="1.6" />
      <path d="m4.5 8 6.4 4.6c.66.48 1.54.48 2.2 0L19.5 8" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function IconoVisto({ size = 16, color = "#1e6b57" }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.8" />
      <path d="m8 12.3 2.7 2.7L16 9.6" stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconoAlerta({ size = 16, color = "#b4552e" }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 4.2 21 19.3H3L12 4.2Z"
        stroke={color}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M12 10v3.6" stroke={color} strokeWidth="1.9" strokeLinecap="round" />
      <circle cx="12" cy="16.4" r="1.05" fill={color} />
    </svg>
  );
}

export function IconoFlecha({ size = 13, color = "currentColor" }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4.5 12h14M13 6.5l5.5 5.5L13 17.5" stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconoReloj({ size = 13, color = "currentColor" }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" stroke={color} strokeWidth="1.7" />
      <path d="M12 7.5V12l3 1.9" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
