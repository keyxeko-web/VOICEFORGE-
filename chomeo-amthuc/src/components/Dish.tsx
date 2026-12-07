import React from "react";
import { COLORS } from "../theme";

// Dia thuong luu: dia bac to, do an ti hon o giua
export const Dish: React.FC<{ tiny?: boolean }> = ({ tiny = true }) => {
  return (
    <svg viewBox="0 0 400 260" width="100%" height="100%" style={{ overflow: "visible" }}>
      {/* bong */}
      <ellipse cx="200" cy="214" rx="150" ry="26" fill="rgba(0,0,0,0.3)" />
      {/* nap bac (cloche) bong o phia tren - bo qua, chi dia */}
      {/* dia */}
      <ellipse cx="200" cy="180" rx="150" ry="44" fill="#d9dde6" stroke="#aeb4c2" strokeWidth="3" />
      <ellipse cx="200" cy="172" rx="120" ry="34" fill="#eef1f6" />
      <ellipse cx="200" cy="168" rx="70" ry="18" fill="#dfe4ec" />

      {/* do an ti hon */}
      {tiny ? (
        <g>
          <ellipse cx="200" cy="164" rx="16" ry="8" fill="#b5532e" />
          <ellipse cx="200" cy="160" rx="12" ry="6" fill="#d9703f" />
          <path d="M190 156 q10 -10 20 0" fill="none" stroke={COLORS.green} strokeWidth="3" strokeLinecap="round" />
          <circle cx="200" cy="152" r="3" fill="#ffd24a" />
          {/* 3 giot sot trang tri */}
          <circle cx="150" cy="172" r="4" fill="#7a4b2a" />
          <circle cx="250" cy="172" r="4" fill="#7a4b2a" />
        </g>
      ) : (
        <g>
          <ellipse cx="200" cy="158" rx="70" ry="30" fill="#c0632f" />
          <ellipse cx="200" cy="150" rx="56" ry="22" fill="#e07e3e" />
        </g>
      )}
    </svg>
  );
};
