import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

const C = {
  ink: "#2a0f08",
  red: "#c0392b",
  redL: "#e0503a",
  redD: "#8e2420",
  jade: "#1f8a7a",
  jadeL: "#2fb3a0",
  jadeD: "#136055",
  gold: "#e0a93a",
  goldL: "#f4cf72",
  cream: "#f3e7c8",
  pink: "#e78fb0",
  maroon: "#7a1f2b",
};

// cuon xoan filigree
const Curl: React.FC<{ x: number; y: number; s?: number; rot?: number; col?: string }> = ({ x, y, s = 1, rot = 0, col = C.ink }) => (
  <path
    d="M0 0 Q10 -2 11 -11 Q11 -22 0 -23 Q-13 -23 -13 -9 Q-13 1 -5 1"
    fill="none"
    stroke={col}
    strokeWidth={2.2 / s}
    strokeLinecap="round"
    transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}
  />
);

// hoa thi tron (medallion)
const Medallion: React.FC<{ x: number; y: number; r: number; c1: string; c2: string }> = ({ x, y, r, c1, c2 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill={c1} stroke={C.ink} strokeWidth={2} />
    {new Array(10).fill(0).map((_, i) => (
      <ellipse key={i} cx={0} cy={-r * 0.74} rx={r * 0.17} ry={r * 0.3} fill={c2} stroke={C.ink} strokeWidth={1} transform={`rotate(${i * 36})`} />
    ))}
    <circle r={r * 0.42} fill={c2} stroke={C.ink} strokeWidth={1.5} />
    <circle r={r * 0.16} fill={C.gold} stroke={C.ink} strokeWidth={1} />
  </g>
);

// van may ruyi
const Cloud: React.FC<{ x: number; y: number; s?: number; col?: string }> = ({ x, y, s = 1, col = C.cream }) => (
  <path
    d="M0 0 Q-14 -2 -14 -14 Q-14 -24 -2 -24 Q4 -24 6 -18 Q10 -26 20 -24 Q32 -22 32 -10 Q32 0 20 0 Z"
    fill={col}
    stroke={C.ink}
    strokeWidth={2}
    transform={`translate(${x} ${y}) scale(${s})`}
  />
);

export const ShadowPuppet: React.FC<{ bare?: boolean }> = ({ bare = false }) => {
  const frame = useCurrentFrame();
  const sway = Math.sin(frame * 0.05) * 1.5;
  const bob = Math.sin(frame * 0.05) * 5;
  const headTilt = Math.sin(frame * 0.05 + 0.6) * 2.2;
  const armSwing = Math.sin(frame * 0.045) * 5;
  const flick = 0.9 + Math.sin(frame * 0.4) * 0.05 + Math.sin(frame * 1.7) * 0.03;
  const beadSway = Math.sin(frame * 0.05 + 0.6) * 3;

  return (
    <AbsoluteFill style={{ background: bare ? "transparent" : "#160d08" }}>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <defs>
          <radialGradient id="glow" cx="50%" cy="42%" r="64%">
            <stop offset="0%" stopColor="#ffdd92" />
            <stop offset="36%" stopColor="#f0b259" />
            <stop offset="70%" stopColor="#b06b28" />
            <stop offset="100%" stopColor="#36190c" />
          </radialGradient>
          <radialGradient id="halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff2cf" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#fff2cf" stopOpacity="0" />
          </radialGradient>
          <pattern id="perf" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="5" cy="5" r="2" fill={C.ink} opacity="0.5" />
            <circle cx="15" cy="15" r="2" fill={C.ink} opacity="0.5" />
          </pattern>
          <pattern id="lattice" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M14 2 L26 14 L14 26 L2 14 Z" fill="none" stroke={C.ink} strokeWidth="1.3" opacity="0.5" />
          </pattern>
          <pattern id="wave" width="60" height="24" patternUnits="userSpaceOnUse">
            <path d="M0 18 Q15 4 30 18 Q45 4 60 18" fill="none" stroke={C.ink} strokeWidth="2" opacity="0.6" />
          </pattern>
        </defs>

        {!bare && (
          <>
            {/* MAN SANG */}
            <rect x="0" y="0" width="1080" height="1920" fill="url(#glow)" opacity={flick} />
            <rect x="0" y="0" width="1080" height="1920" fill="url(#perf)" opacity="0.07" />
            <rect x="40" y="40" width="1000" height="1840" fill="none" stroke="#5a3a1c" strokeWidth="26" rx="10" />
            <rect x="40" y="40" width="1000" height="1840" fill="none" stroke="#7a5228" strokeWidth="6" rx="10" />
            {[430, 540, 650].map((x, i) => (
              <line key={i} x1={x} y1="66" x2={x + sway * 2} y2="440" stroke="#3a2a18" strokeWidth="2" opacity="0.65" />
            ))}
            {/* halo sau nhan vat */}
            <ellipse cx="540" cy="1020" rx="430" ry="560" fill="url(#halo)" opacity={flick} />
          </>
        )}

        {/* ===== NHAN VAT ===== */}
        <g transform={`translate(0 ${bob}) rotate(${sway} 540 1560)`}>
          {/* --- ROBE --- */}
          <g>
            {/* ta sau jade */}
            <path d="M472 660 Q350 920 322 1500 Q420 1566 540 1566 Q558 1100 560 660 Z" fill={C.jade} stroke={C.ink} strokeWidth="4" opacity="0.95" />
            <path d="M486 700 Q384 940 352 1480 Q430 1520 538 1520 Q548 1100 552 700 Z" fill="url(#perf)" />
            {/* ta truoc do */}
            <path d="M560 660 Q626 1010 560 1500 L540 1566 Q748 1566 768 1500 Q708 980 652 660 Z" fill={C.red} stroke={C.ink} strokeWidth="4" opacity="0.95" />
            <path d="M566 700 Q626 1010 566 1486 Q706 1500 752 1484 Q700 980 648 700 Z" fill="url(#lattice)" />
            {/* vat giua cream */}
            <path d="M540 720 Q520 1120 540 1548 Q612 1552 622 1512 Q602 1090 600 720 Z" fill={C.cream} stroke={C.ink} strokeWidth="3" opacity="0.96" />

            {/* hoa thi tron tren ao */}
            <Medallion x={432} y={1040} r={40} c1={C.jadeD} c2={C.goldL} />
            <Medallion x={690} y={1120} r={38} c1={C.redD} c2={C.goldL} />
            <Medallion x={430} y={1320} r={32} c1={C.jadeD} c2={C.pink} />
            <Medallion x={700} y={1360} r={30} c1={C.redD} c2={C.cream} />

            {/* filigree cuon rai rac */}
            {[[400, 900], [470, 1200], [620, 980], [720, 1250], [560, 1420], [380, 1120]].map(([x, y], i) => (
              <Curl key={i} x={x} y={y} s={1.1} rot={i * 55} col={C.ink} />
            ))}

            {/* vien gau: van song + tam giac vang */}
            <path d="M322 1498 Q540 1556 768 1498 L768 1544 Q540 1600 322 1544 Z" fill={C.maroon} stroke={C.ink} strokeWidth="3" />
            <path d="M330 1506 Q540 1560 760 1506 L760 1526 Q540 1580 330 1526 Z" fill="url(#wave)" />
            {new Array(13).fill(0).map((_, i) => (
              <path key={i} d={`M${345 + i * 33} 1548 l15 15 l-15 15 Z`} fill={C.gold} stroke={C.ink} strokeWidth="1" />
            ))}
          </g>

          {/* --- TAY SAU --- */}
          <g transform={`rotate(${-armSwing * 0.5} 600 710)`}>
            <path d="M600 710 Q706 830 706 1000 Q664 1012 642 1000 Q620 850 556 730 Z" fill={C.jade} stroke={C.ink} strokeWidth="4" opacity="0.95" />
            <path d="M660 980 Q690 992 700 980 L700 1016 Q676 1026 656 1016 Z" fill={C.gold} stroke={C.ink} strokeWidth="2" />
          </g>

          {/* --- CO AO MAY (cloud collar) --- */}
          <g>
            {[-1, 0, 1].map((k) => (
              <Cloud key={k} x={540 + k * 52} y={700 + Math.abs(k) * 10} s={1.5} col={k === 0 ? C.pink : C.jadeL} />
            ))}
          </g>

          {/* --- DAU --- */}
          <g transform={`rotate(${headTilt} 545 600)`}>
            <path d="M520 578 L575 578 L575 628 L520 628 Z" fill={C.cream} stroke={C.ink} strokeWidth="3" />
            {/* toc */}
            <path d="M560 452 Q470 452 466 540 Q464 596 548 600 Q604 598 606 512 Q606 458 560 452 Z" fill={C.ink} />
            {/* mat nghieng (nhin trai) */}
            <path
              d="M560 462 Q520 466 500 500 Q490 512 492 520 Q470 540 470 547 Q487 552 492 557 Q484 562 480 568 Q488 574 492 577 Q498 590 506 594 Q524 602 548 598 L568 598 Q574 540 572 500 Q570 476 560 462 Z"
              fill={C.cream}
              stroke={C.ink}
              strokeWidth="3.5"
            />
            {/* mui nho */}
            <path d="M470 540 Q458 547 470 554" fill="none" stroke={C.ink} strokeWidth="2.6" strokeLinecap="round" />
            {/* long may + mat nham */}
            <path d="M498 505 Q512 497 528 503" fill="none" stroke={C.ink} strokeWidth="2.4" strokeLinecap="round" />
            <path d="M498 516 Q512 509 528 515" fill="none" stroke={C.ink} strokeWidth="3.4" strokeLinecap="round" />
            {/* duoi mat keo dai (phoenix eye) */}
            <path d="M528 515 q10 1 16 6" fill="none" stroke={C.ink} strokeWidth="2.2" strokeLinecap="round" />
            {/* ma hong */}
            <circle cx="516" cy="540" r="11" fill={C.pink} opacity="0.6" />
            {/* moi do */}
            <path d="M484 566 Q494 561 504 567 Q494 574 484 570 Z" fill={C.red} stroke={C.ink} strokeWidth="1.4" />
            {/* loc toc mai cong truoc tai */}
            <path d="M560 500 Q540 540 548 590" fill="none" stroke={C.ink} strokeWidth="6" strokeLinecap="round" />

            {/* --- MU PHUONG nhieu tang --- */}
            <g>
              <path d="M512 470 Q560 440 608 470 Q620 498 600 520 Q560 506 516 512 Q504 492 512 470 Z" fill={C.red} stroke={C.ink} strokeWidth="3" />
              <path d="M520 476 Q560 452 600 476" fill="none" stroke={C.gold} strokeWidth="3" />
              {/* ngoc tren tran */}
              {[-1, 0, 1].map((k) => (
                <g key={k} transform={`translate(${560 + k * 28} ${456 - Math.abs(k) * 6})`}>
                  <circle r="13" fill={k === 0 ? C.goldL : C.jadeL} stroke={C.ink} strokeWidth="2.5" />
                  <circle r="5" fill={C.red} stroke={C.ink} strokeWidth="1.5" />
                </g>
              ))}
              {/* canh phuong bay */}
              <path d="M606 462 Q676 436 714 462 Q726 482 710 500 Q682 484 640 490 Q618 482 606 462 Z" fill={C.gold} stroke={C.ink} strokeWidth="3" />
              <path d="M624 486 Q690 474 722 496 Q708 512 684 508 Q656 500 626 502 Z" fill={C.red} stroke={C.ink} strokeWidth="2.5" />
              <Curl x={720} y={470} s={1.4} rot={-20} col={C.ink} />
              {/* buc dao / tua rủ step (buoc dao) */}
              <line x1="470" y1="512" x2={434 + beadSway} y2="588" stroke={C.gold} strokeWidth="3" />
              {[0, 1, 2, 3].map((t) => (
                <circle key={t} cx={462 - t * 8 + beadSway * (t / 3)} cy={524 + t * 18} r={5 - t * 0.4} fill={t % 2 ? C.jadeL : C.red} stroke={C.ink} strokeWidth="1.3" />
              ))}
              <circle cx={430 + beadSway} cy="594" r="8" fill={C.pink} stroke={C.ink} strokeWidth="2" />
              {[0, 1, 2].map((t) => (
                <line key={t} x1={426 + t * 4 + beadSway} y1="600" x2={420 + t * 4 + beadSway} y2="648" stroke={C.red} strokeWidth="2.4" />
              ))}
            </g>
          </g>

          {/* --- DAI LUA bay --- */}
          <path d="M548 760 Q610 920 580 1120 Q572 1180 596 1240 Q560 1200 566 1120 Q576 940 528 790 Z" fill={C.pink} stroke={C.ink} strokeWidth="2.5" opacity="0.85" />

          {/* --- TAY TRUOC CAM DEN --- */}
          <g transform={`rotate(${armSwing} 575 680)`}>
            <path d="M575 680 Q516 782 516 892 Q558 906 584 898 Q600 788 632 712 Z" fill={C.red} stroke={C.ink} strokeWidth="4" opacity="0.96" />
            <path d="M575 692 Q528 782 528 880 Q554 892 576 884 Q588 792 614 724 Z" fill="url(#perf)" />
            {/* cua tay band */}
            <path d="M520 876 Q552 890 582 882 L578 912 Q550 922 524 910 Z" fill={C.gold} stroke={C.ink} strokeWidth="2" />
            <ellipse cx="540" cy="906" rx="22" ry="15" fill={C.cream} stroke={C.ink} strokeWidth="3" />
            {/* den long tinh xao */}
            <g>
              <line x1="540" y1="906" x2="540" y2="946" stroke={C.ink} strokeWidth="3" />
              <ellipse cx="540" cy="1022" rx="58" ry="74" fill="#ffd36e" stroke={C.red} strokeWidth="5" opacity="0.96" />
              <ellipse cx="540" cy="1022" rx="58" ry="74" fill="url(#lattice)" />
              <ellipse cx="540" cy="1022" rx="30" ry="40" fill="#fff0c4" opacity="0.7" />
              <Medallion x={540} y={1022} r={18} c1={C.redD} c2={C.goldL} />
              <rect x="490" y="944" width="100" height="16" rx="7" fill={C.red} stroke={C.ink} strokeWidth="2" />
              <rect x="500" y="1088" width="80" height="16" rx="7" fill={C.red} stroke={C.ink} strokeWidth="2" />
              {[0, 1, 2, 3].map((t) => (
                <line key={t} x1={510 + t * 20} y1="1104" x2={510 + t * 20} y2="1140" stroke={C.gold} strokeWidth="3" />
              ))}
            </g>
          </g>
        </g>

        {!bare && (
          <text x="540" y="1842" textAnchor="middle" fontFamily="system-ui, sans-serif" fontSize="44" fontWeight="800" fill="#2a0f08" opacity="0.82">
            RỐI BÓNG · bản nâng cấp
          </text>
        )}
      </svg>
    </AbsoluteFill>
  );
};
