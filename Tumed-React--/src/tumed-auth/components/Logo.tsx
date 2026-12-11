export default function Logo() {
  return (
    <div className="logo" aria-label="TUMED - Tu salud, nuestra prioridad">
      <svg className="logo-mark" viewBox="0 0 64 58" aria-hidden="true">
        <defs>
          <linearGradient id="lg1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#1fb6e8" />
            <stop offset="0.55" stopColor="#1a8fd6" />
            <stop offset="1" stopColor="#14a86b" />
          </linearGradient>
        </defs>
        <path
          d="M32 55C14 41 3 31 3 19.5 3 11 9.5 5 17.5 5c5.2 0 10 2.6 14.5 8.3C36.500 7.600 41.300 5 46.500 5 54.500 5 61 11 61 19.500 61 31 50 41 32 55z"
          fill="none"
          stroke="url(#lg1)"
          strokeWidth="6.5"
          strokeLinejoin="round"
        />
        <rect x="28.500" y="20" width="7" height="22" rx="2" fill="#14a86b" />
        <rect x="21" y="27.500" width="22" height="7" rx="2" fill="#14a86b" />
      </svg>
      <div className="logo-text">
        <span className="logo-name">
          <span className="logo-tu">TU</span>
          <span className="logo-med">MED</span>
        </span>
        <span className="logo-tag">Tu salud, nuestra prioridad</span>
      </div>
    </div>
  );
}
