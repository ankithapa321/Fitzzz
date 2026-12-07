/* Review-source logos so visitors can tell where each review came from. */

export function GoogleLogo({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z" />
    </svg>
  );
}

export function HomeAdvisorLogo({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect width="24" height="24" rx="6" fill="#F68315" />
      <path d="M12 5.2 4.8 11h2.1v7.2h3.8v-4.6h2.6v4.6h3.8V11h2.1z" fill="#fff" />
    </svg>
  );
}

const LOGOS = { google: GoogleLogo, homeadvisor: HomeAdvisorLogo };
const NAMES = { google: "Google", homeadvisor: "HomeAdvisor" };

/** Small "logo + Google / HomeAdvisor" pill shown on each review card. */
export function SourceBadge({ source }) {
  const Logo = LOGOS[source];
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white py-1 pl-1 pr-3 text-[12.5px] font-semibold text-navy">
      <span className="grid h-6 w-6 place-items-center rounded-full bg-mist">
        <Logo className="h-4 w-4" />
      </span>
      {NAMES[source]}
    </span>
  );
}

export const sourceLogo = (source) => LOGOS[source];
