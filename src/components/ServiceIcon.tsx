import type { ServiceIconType } from '../config/siteConfig';

interface ServiceIconProps {
  icon: ServiceIconType;
  className?: string;
}

export function ServiceIcon({
  icon,
  className = 'w-6 h-6 text-[#C5A065] shrink-0',
}: ServiceIconProps) {
  switch (icon) {
    case 'scissors':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <circle cx="7" cy="18" r="2.75" />
          <circle cx="17" cy="18" r="2.75" />
          <path d="M8.8 15.8 15.8 3.5" />
          <path d="M15.2 15.8 8.2 3.5" />
          <circle cx="12" cy="10.2" r="0.7" fill="currentColor" stroke="none" />
        </svg>
      );

    case 'scissors-comb':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          {/* Scissors (left) */}
          <circle cx="5.2" cy="18.2" r="2.1" />
          <circle cx="11.2" cy="18.2" r="2.1" />
          <path d="M6.4 16.4 11.4 4" />
          <path d="M10 16.4 5 4" />
          {/* Comb (right) */}
          <path d="M16 4h3.5a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H16" />
          <path d="M16 7h3" />
          <path d="M16 10h3" />
          <path d="M16 13h3" />
          <path d="M16 16h3" />
          <path d="M19.5 4v16" />
        </svg>
      );

    case 'beard':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M4.5 6.5c-.6 3.8.2 8.2 2.4 10.9 1.3 1.6 3.2 2.8 5.1 2.8s3.8-1.2 5.1-2.8c2.2-2.7 3-7.1 2.4-10.9-.5 2.4-1.5 4.2-2.8 5.1-1 .7-2.2 1-3.4.5-.8-.3-1.3-.3-1.3-.3s-.5 0-1.3.3c-1.2.5-2.4.2-3.4-.5-1.3-.9-2.3-2.7-2.8-5.1Z"
            fill="currentColor"
            fillOpacity="0.18"
          />
          <path d="M9.4 14.3c.7-.4 1.6-.6 2.6-.6s1.9.2 2.6.6" />
        </svg>
      );

    case 'kids':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          {/* Hair top & curls */}
          <path d="M6.5 11.5c-.6-2.8.8-5.8 3.6-6.8 2.2-.8 5-.4 6.6 1.2 1.2 1.2 1.8 3 1.5 5" />
          <path d="M8 7.5c1.6-.9 3.6-1 5.4-.3 1.2.5 2.1 1.4 2.5 2.6" />
          {/* Profile face & ear */}
          <path d="M6.5 11.5c-.8 1.2-1.2 2.1-.6 2.6.4.3.7.3.7.8 0 .9.3 2 1.2 2.6 1 .7 2.4.9 3.7.9 2.3 0 4.3-1.4 5-3.6" />
          <path d="M16.2 12.2a1.4 1.4 0 1 1 0 2.6" />
          <path d="M10.5 18.4v2.1" />
          <path d="M14.5 17.8v2.7" />
        </svg>
      );

    case 'face-cleanser':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          {/* Pump nozzle */}
          <path d="M9.5 4h5.5l1.5 1" />
          <path d="M12 4v3" />
          <rect x="9.8" y="7" width="4.4" height="2" rx="0.5" />
          {/* Bottle body */}
          <path d="M8.5 9h7l1.2 2.4v8.1a1.5 1.5 0 0 1-1.5 1.5H8.8a1.5 1.5 0 0 1-1.5-1.5v-8.1L8.5 9Z" />
          <path d="M9.5 14h5" />
          <path d="M10.5 16.8h3" />
        </svg>
      );

    case 'thread':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          {/* Top & bottom spool flanges */}
          <ellipse cx="11.5" cy="5.5" rx="5" ry="1.8" />
          <path d="M6.5 18.5c0 1 2.2 1.8 5 1.8s5-.8 5-1.8" />
          {/* Spool core */}
          <path d="M7.5 6.8v11.2" />
          <path d="M15.5 6.8v11.2" />
          {/* Wound thread lines */}
          <path d="M7.5 9.8c1.3.6 2.6.9 4 .9s2.7-.3 4-.9" />
          <path d="M7.5 12.6c1.3.6 2.6.9 4 .9s2.7-.3 4-.9" />
          <path d="M7.5 15.4c1.3.6 2.6.9 4 .9s2.7-.3 4-.9" />
          {/* Loose thread end */}
          <path d="M15.5 16.5c1.8.4 3 1.2 3.5 2.5" />
        </svg>
      );

    case 'shampoo':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          {/* Cap */}
          <rect x="9.5" y="3.5" width="5" height="2.8" rx="0.7" />
          {/* Neck */}
          <path d="M10.5 6.3v1.5" />
          <path d="M13.5 6.3v1.5" />
          {/* Bottle */}
          <path d="M8.5 7.8h7a1.5 1.5 0 0 1 1.5 1.5v10.2a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 7 19.5V9.3a1.5 1.5 0 0 1 1.5-1.5Z" />
          {/* Label */}
          <path d="M7 15.5 17 11.5" />
          <path d="M7 18.2 17 14.2" />
        </svg>
      );
  }
}
