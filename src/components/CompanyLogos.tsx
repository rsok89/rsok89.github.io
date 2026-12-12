import React from 'react';
import type { EarlierRole } from '../data/resumeData';

export const LinkedinIcon: React.FC<{ size?: number }> = ({ size = 14 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export const GoogleLogo: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 0 24 24" width="24" aria-hidden="true">
    <path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="#4285F4"
    />
    <path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      fill="#34A853"
    />
    <path
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      fill="#FBBC05"
    />
    <path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      fill="#EA4335"
    />
  </svg>
);

export const EarlierCompanyLogo: React.FC<{ logoKey: EarlierRole['logoKey'] }> = ({ logoKey }) => {
  switch (logoKey) {
    case 'pwc':
      return (
        <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <rect x="14" y="5" width="4.5" height="5" fill="#E88D14" />
          <rect x="17" y="3.5" width="5.5" height="4.5" fill="#D93954" />
          <rect x="18.5" y="7" width="5" height="4" fill="#E0301E" />
          <text
            x="3"
            y="21"
            fill="#18251D"
            fontFamily="Georgia, serif"
            fontWeight="700"
            fontSize="10.5"
          >
            pwc
          </text>
        </svg>
      );
    case 'appirio':
      return (
        <svg width="22" height="22" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M7 8c3.5 0 5.5 6 7 6s3.5-6 7-6M7 14c3.5 0 5.5-6 7-6s3.5 6 7 6"
            stroke="#1F6FB2"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <text
            x="14"
            y="22.5"
            textAnchor="middle"
            fill="#3B4D5E"
            fontFamily="sans-serif"
            fontWeight="700"
            fontSize="5.2"
            letterSpacing="0.5"
          >
            APPIRIO
          </text>
        </svg>
      );
    case 'aeropostale':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <text
            x="12"
            y="17.5"
            textAnchor="middle"
            fill="#1A2E4C"
            fontFamily="Georgia, serif"
            fontWeight="700"
            fontSize="15"
          >
            A
          </text>
        </svg>
      );
    case 'nbcuniversal':
      return (
        <svg width="22" height="22" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <ellipse cx="8.2" cy="12.5" rx="1.8" ry="3.6" transform="rotate(-50 8.2 12.5)" fill="#FDB813" />
          <ellipse cx="10.4" cy="9.6" rx="1.8" ry="3.6" transform="rotate(-26 10.4 9.6)" fill="#F37021" />
          <ellipse cx="12.9" cy="8.4" rx="1.8" ry="3.6" transform="rotate(-7 12.9 8.4)" fill="#CC004C" />
          <ellipse cx="15.3" cy="8.4" rx="1.8" ry="3.6" transform="rotate(7 15.3 8.4)" fill="#6460AA" />
          <ellipse cx="17.8" cy="9.6" rx="1.8" ry="3.6" transform="rotate(26 17.8 9.6)" fill="#0089D0" />
          <ellipse cx="20.0" cy="12.5" rx="1.8" ry="3.6" transform="rotate(50 20.0 12.5)" fill="#0DB14B" />
          <text
            x="14"
            y="22.5"
            textAnchor="middle"
            fill="#18251D"
            fontFamily="sans-serif"
            fontWeight="800"
            fontSize="5.4"
            letterSpacing="0.4"
          >
            NBCU
          </text>
        </svg>
      );
    case 'netapp':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 5h16v14h-5.2v-7.5h-5.6V19H4V5z" fill="#0067C5" />
        </svg>
      );
  }
};
