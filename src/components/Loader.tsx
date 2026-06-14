"use client";

import React from "react";

export const Loader: React.FC<{ size?: number }> = ({ size = 18 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 50 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="animate-spin"
    >
      <circle cx="25" cy="25" r="20" stroke="rgba(0,230,118,0.12)" strokeWidth="6" />
      <path
        d="M45 25a20 20 0 0 0-20-20"
        stroke="var(--accent-green)"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
};

export default Loader;
