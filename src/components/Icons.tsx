export function WaIcon({ size = 16, color = '#2A1408' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <path d="M12 .6A11.4 11.4 0 0 0 2.2 17.7L.6 23.4l5.8-1.5A11.4 11.4 0 1 0 12 .6zm0 20.9a9.4 9.4 0 0 1-4.8-1.3l-3.6.9 1-3.5A9.5 9.5 0 1 1 12 21.5zm5.5-7.1c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.2c-.2.2-.4.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.5.3-.5c.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.6.7.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3z" />
    </svg>
  );
}

export function Check({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#2A1408" strokeWidth="2.8" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

export function Pin() {
  return (
    <svg width="30" height="38" viewBox="0 0 24 30" aria-hidden="true">
      <path d="M12 0C5.4 0 0 5.2 0 11.7 0 20.5 12 30 12 30s12-9.5 12-18.3C24 5.2 18.6 0 12 0z" fill="#B88A3A" />
      <circle cx="12" cy="11.5" r="4.5" fill="#FFF" />
    </svg>
  );
}
