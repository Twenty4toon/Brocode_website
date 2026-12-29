import React from "react";

// The official Brocode mark from logo.svg, drawn as a React component.
export const LogoMark: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 256 256">
    <rect width="256" height="256" rx="56" fill="#17181C" />
    <path
      d="M60 58h136a20 20 0 0 1 20 20v82a20 20 0 0 1-20 20h-66l-40 34v-34H60a20 20 0 0 1-20-20V78a20 20 0 0 1 20-20z"
      fill="#F5B83D"
    />
    <path
      d="M84 94l28 25-28 25"
      fill="none"
      stroke="#17181C"
      strokeWidth="17"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M130 146h42"
      stroke="#17181C"
      strokeWidth="17"
      strokeLinecap="round"
    />
  </svg>
);