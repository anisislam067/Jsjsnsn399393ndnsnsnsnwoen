import React from 'react';

export type BgId =
  | 'black_intro'
  | 'broken_hut_interior'
  | 'hands_closeup_insert'
  | 'flashback_new_house'
  | 'flashback_paddy_loss'
  | 'flashback_city_leave'
  | 'phone_call_split'
  | 'biscuit_tin_closeup'
  | 'broken_hut_courtyard'
  | 'highway_bus_dhaka'
  | 'white_saree_mirror'
  | 'door_padlock_closeup'
  | 'dhaka_small_room';

const FlyingBirds: React.FC<{ frame: number; yBase?: number; color?: string }> = ({
  frame,
  yBase = 110,
  color = '#4A3324',
}) => {
  const x1 = ((frame * 1.1) % 860) - 70;
  const x2 = ((frame * 0.85 + 220) % 860) - 70;
  const x3 = ((frame * 0.95 + 480) % 860) - 70;
  const flap1 = Math.sin(frame * 0.25) * 5;
  const flap2 = Math.sin(frame * 0.22 + 1.4) * 4.5;
  const flap3 = Math.sin(frame * 0.28 + 2.8) * 4;
  return (
    <g fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" opacity="0.72">
      <path d={`M ${x1 - 12} ${yBase + flap1} Q ${x1 - 6} ${yBase - 6} ${x1} ${yBase} Q ${x1 + 6} ${yBase - 6} ${x1 + 12} ${yBase + flap1}`} />
      <path d={`M ${x2 - 10} ${yBase + 26 + flap2} Q ${x2 - 5} ${yBase + 20} ${x2} ${yBase + 26} Q ${x2 + 5} ${yBase + 20} ${x2 + 10} ${yBase + 26 + flap2}`} />
      <path d={`M ${x3 - 8} ${yBase - 18 + flap3} Q ${x3 - 4} ${yBase - 23} ${x3} ${yBase - 18} Q ${x3 + 4} ${yBase - 23} ${x3 + 8} ${yBase - 18 + flap3}`} />
    </g>
  );
};

const CourtyardPoultry: React.FC<{ frame: number; y?: number }> = ({ frame, y = 735 }) => {
  const walkX = 110 + Math.sin(frame * 0.018) * 55;
  const peck = Math.sin(frame * 0.16) > 0.65 ? 9 : 0;
  const duckX = 560 - Math.sin(frame * 0.015 + 1) * 45;
  return (
    <g>
      <g transform={`translate(${walkX}, ${y})`}>
        <ellipse cx="0" cy="12" rx="14" ry="4" fill="#8C7355" opacity="0.35" />
        <ellipse cx="0" cy="0" rx="13" ry="9" fill="#C46A45" stroke="#3A2416" strokeWidth="2" />
        <g transform={`rotate(${peck}, 10, -4)`}>
          <circle cx="13" cy="-8" r="6" fill="#C46A45" stroke="#3A2416" strokeWidth="2" />
          <polygon points="18,-9 24,-7 18,-5" fill="#D9A043" stroke="#3A2416" strokeWidth="1.2" />
          <circle cx="14.5" cy="-9.5" r="1.2" fill="#23160E" />
        </g>
        <line x1="-3" y1="8" x2="-4" y2="14" stroke="#3A2416" strokeWidth="2" />
        <line x1="4" y1="8" x2="5" y2="14" stroke="#3A2416" strokeWidth="2" />
      </g>
      <g transform={`translate(${duckX}, ${y + 18}) scale(-1, 1)`}>
        <ellipse cx="0" cy="11" rx="15" ry="4" fill="#8C7355" opacity="0.35" />
        <ellipse cx="0" cy="0" rx="14" ry="8" fill="#EFE6D5" stroke="#3A2416" strokeWidth="2" />
        <path d="M 10 -4 Q 14 -14 12 -18" fill="none" stroke="#EFE6D5" strokeWidth="6" strokeLinecap="round" />
        <circle cx="13" cy="-18" r="5.5" fill="#EFE6D5" stroke="#3A2416" strokeWidth="2" />
        <polygon points="18,-19 25,-17 18,-15" fill="#D98B38" stroke="#3A2416" strokeWidth="1.2" />
      </g>
    </g>
  );
};

const SunbeamMotes: React.FC<{ frame: number }> = ({ frame }) => {
  const motes = [
    { bx: 180, by: 260, sp: 0.35, r: 2.2 },
    { bx: 245, by: 340, sp: 0.28, r: 1.8 },
    { bx: 310, by: 410, sp: 0.42, r: 2.5 },
    { bx: 420, by: 300, sp: 0.31, r: 2.0 },
    { bx: 510, by: 380, sp: 0.38, r: 1.9 },
  ];
  return (
    <g opacity="0.45">
      {motes.map((m, i) => {
        const y = m.by + Math.sin(frame * 0.03 * m.sp + i) * 18;
        const x = m.bx + Math.cos(frame * 0.02 + i * 2) * 12;
        return <circle key={i} cx={x} cy={y} r={m.r} fill="#FFF3D1" />;
      })}
    </g>
  );
};

const Tree3Tone: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <ellipse cx="0" cy="150" rx="48" ry="12" fill="#7D684E" opacity="0.32" />
    <path d="M -14 150 Q -10 85 -8 10 L 8 10 Q 10 85 16 150 Z" fill="#6D4C34" stroke="#3A2416" strokeWidth="3" />
    <path d="M 0 150 Q 4 85 4 10 L 8 10 Q 10 85 16 150 Z" fill="#523724" opacity="0.55" />
    <path d="M -4 45 L -32 8 M 4 38 L 30 4" stroke="#3A2416" strokeWidth="6" strokeLinecap="round" />
    <path d="M -4 45 L -32 8 M 4 38 L 30 4" stroke="#6D4C34" strokeWidth="3" strokeLinecap="round" />
    <circle cx="-42" cy="-12" r="46" fill="#4E6B42" stroke="#3A2416" strokeWidth="3" />
    <circle cx="44" cy="-8" r="44" fill="#4E6B42" stroke="#3A2416" strokeWidth="3" />
    <circle cx="0" cy="-42" r="56" fill="#5F7E4E" stroke="#3A2416" strokeWidth="3" />
    <circle cx="-20" cy="-54" r="36" fill="#789960" opacity="0.85" />
    <circle cx="28" cy="-10" r="28" fill="#3D5533" opacity="0.45" />
    <circle cx="-24" cy="4" r="5" fill="#D99B38" stroke="#3A2416" strokeWidth="1.4" />
    <circle cx="24" cy="-22" r="5" fill="#D99B38" stroke="#3A2416" strokeWidth="1.4" />
  </g>
);

export const BackgroundScene: React.FC<{ bg: BgId; frame: number }> = ({ bg, frame }) => {
  switch (bg) {
    case 'black_intro':
      return (
        <g>
          <rect x="0" y="0" width="720" height="900" fill="#17100B" />
          <rect x="24" y="24" width="672" height="852" rx="18" fill="none" stroke="#8C6B48" strokeWidth="2.5" opacity="0.45" />
        </g>
      );

    case 'broken_hut_interior':
      return (
        <g>
          <rect x="0" y="0" width="720" height="620" fill="#D8C5A6" />
          <g stroke="#B89F7A" strokeWidth="2" opacity="0.55">
            {Array.from({ length: 18 }).map((_, i) => (
              <line key={`v${i}`} x1={i * 42} y1="0" x2={i * 42} y2="620" />
            ))}
            {Array.from({ length: 14 }).map((_, i) => (
              <line key={`h${i}`} x1="0" y1={i * 45} x2="720" y2={i * 45} />
            ))}
          </g>
          <polygon points="0,0 720,0 720,95 0,130" fill="#7A5B41" stroke="#3A2416" strokeWidth="3" />
          <rect x="460" y="185" width="155" height="175" rx="4" fill="#6D4B32" stroke="#3A2416" strokeWidth="3.5" />
          <rect x="474" y="199" width="127" height="147" fill="#C9D6D2" stroke="#3A2416" strokeWidth="2.5" />
          <line x1="537" y1="199" x2="537" y2="346" stroke="#3A2416" strokeWidth="3" />
          <line x1="474" y1="272" x2="601" y2="272" stroke="#3A2416" strokeWidth="3" />
          <polygon points="474,346 601,346 430,680 180,680" fill="#FFF1C9" opacity="0.16" />
          <rect x="0" y="620" width="720" height="280" fill="#B59B79" stroke="#3A2416" strokeWidth="3" />
          <ellipse cx="360" cy="755" rx="280" ry="68" fill="#C8AE86" stroke="#7A5B3E" strokeWidth="3" />
          <path d="M 140 755 L 580 755 M 165 730 L 555 730 M 165 780 L 555 780" stroke="#9E8058" strokeWidth="2" opacity="0.5" />
          <ellipse cx="520" cy="705" rx="58" ry="22" fill="#E8DCC8" stroke="#3A2416" strokeWidth="3" />
          <rect x="82" y="545" width="135" height="88" rx="6" fill="#5A6368" stroke="#3A2416" strokeWidth="3" />
          <line x1="82" y1="570" x2="217" y2="570" stroke="#3A2416" strokeWidth="2.5" />
          <SunbeamMotes frame={frame} />
        </g>
      );

    case 'hands_closeup_insert':
      return (
        <g>
          <rect x="0" y="0" width="720" height="900" fill="#D5BE9C" />
          <ellipse cx="360" cy="490" rx="310" ry="220" fill="#C6AD87" opacity="0.7" />
          {/* Mother's frail dry hands */}
          <g stroke="#3A2416" strokeWidth="4" strokeLinejoin="round">
            <path d="M 40 440 Q 210 420 330 465 Q 375 480 390 520 Q 345 550 280 530 Q 170 515 40 545 Z" fill="#D4AE86" />
            <path d="M 210 465 Q 255 462 295 478 M 225 490 Q 268 488 308 502" fill="none" stroke="#8F6746" strokeWidth="2.4" />
            {/* Kamal's warm strong hands clasping hers */}
            <path d="M 680 415 Q 520 430 395 450 Q 325 465 315 510 Q 325 565 405 565 Q 535 555 680 570 Z" fill="#EED2B5" />
            <path d="M 335 495 Q 375 485 420 495 M 338 525 Q 378 518 422 528" fill="none" stroke="#B68B66" strokeWidth="2.6" />
          </g>
          <SunbeamMotes frame={frame} />
        </g>
      );

    case 'flashback_new_house':
      return (
        <g>
          <rect x="0" y="0" width="720" height="470" fill="#DFD1B6" />
          <circle cx="585" cy="115" r="46" fill="#F0C875" opacity="0.75" />
          <FlyingBirds frame={frame} yBase={120} />
          <Tree3Tone x={105} y={345} scale={1.15} />
          <Tree3Tone x={625} y={355} scale={1.05} />
          {/* Detailed Bangladeshi brick house (v6.56) */}
          <g stroke="#3A2416" strokeWidth="3.2" strokeLinejoin="round">
            <rect x="170" y="340" width="380" height="190" fill="#E7D8BE" />
            <polygon points="145,340 360,245 575,340" fill="#A64B3C" />
            <polygon points="158,340 360,256 562,340" fill="#BD5A48" />
            <rect x="170" y="340" width="380" height="16" fill="#3A2416" opacity="0.18" stroke="none" />
            <rect x="155" y="518" width="410" height="22" fill="#B59876" />
            <rect x="305" y="540" width="110" height="14" fill="#C4A886" />
            <rect x="292" y="554" width="136" height="14" fill="#B29674" />
            {/* Verandah pillars */}
            {[205, 290, 430, 515].map((px) => (
              <rect key={px} x={px} y="340" width="16" height="178" fill="#D9C5A3" />
            ))}
            <rect x="322" y="405" width="76" height="113" fill="#6E4A2F" />
            <rect x="225" y="395" width="52" height="58" fill="#89A4AE" />
            <rect x="445" y="395" width="52" height="58" fill="#89A4AE" />
          </g>
          <rect x="0" y="530" width="720" height="370" fill="#C8B08A" stroke="#3A2416" strokeWidth="3" />
          <CourtyardPoultry frame={frame} y={760} />
          <rect x="0" y="0" width="720" height="900" fill="#A67C4E" opacity="0.12" />
        </g>
      );

    case 'flashback_paddy_loss':
      return (
        <g>
          <rect x="0" y="0" width="720" height="440" fill="#C9B79B" />
          <FlyingBirds frame={frame} yBase={100} />
          <rect x="0" y="440" width="720" height="460" fill="#B69C75" stroke="#3A2416" strokeWidth="3" />
          {/* Paddy warehouse / sacks */}
          <g stroke="#3A2416" strokeWidth="3" strokeLinejoin="round">
            <rect x="55" y="295" width="320" height="175" fill="#D4C0A0" />
            <polygon points="35,295 215,228 395,295" fill="#7D5A44" />
            <rect x="135" y="255" width="160" height="32" rx="5" fill="#3D5A45" />
            <text x="215" y="276" textAnchor="middle" fill="#F7EFE0" fontSize="16" fontFamily="'Li Kaium Simanto Unicode', sans-serif" stroke="none">ধানের আড়ত</text>
            {/* Stacked paddy sacks */}
            {[85, 145, 205, 515, 575].map((sx, idx) => (
              <ellipse key={idx} cx={sx} cy={515 + (idx % 2) * 14} rx="34" ry="24" fill="#C9A875" />
            ))}
          </g>
          <rect x="0" y="0" width="720" height="900" fill="#6B4C32" opacity="0.14" />
        </g>
      );

    case 'flashback_city_leave':
      return (
        <g>
          <rect x="0" y="0" width="720" height="430" fill="#D5C4A8" />
          <circle cx="145" cy="125" r="42" fill="#E8B968" opacity="0.7" />
          <FlyingBirds frame={frame} yBase={130} />
          <Tree3Tone x={95} y={325} scale={1.0} />
          <Tree3Tone x={630} y={335} scale={1.1} />
          {/* Distant village road */}
          <rect x="0" y="430" width="720" height="110" fill="#829963" stroke="#3A2416" strokeWidth="2.5" />
          <rect x="0" y="540" width="720" height="360" fill="#C4AD8A" stroke="#3A2416" strokeWidth="3" />
          <path d="M 0 650 Q 360 610 720 660 L 720 790 Q 360 740 0 800 Z" fill="#A9906C" opacity="0.7" />
        </g>
      );

    case 'phone_call_split':
      return (
        <g>
          <rect x="0" y="0" width="720" height="900" fill="#2A1D15" />
          {/* Top header */}
          <rect x="24" y="20" width="672" height="54" rx="14" fill="#3E2B1F" stroke="#C9A26B" strokeWidth="2" />
          <text x="64" y="54" fill="#F7EAD6" fontSize="21" fontWeight="700" fontFamily="'Li Kaium Simanto Unicode', sans-serif">ফোনে কথা বলা (ভয়েস কল)</text>
          <text x="656" y="54" textAnchor="end" fill="#E5BE73" fontSize="20" fontWeight="700" fontFamily="'Li Kaium Simanto Unicode', sans-serif">০২:১৪</text>
          {/* Left panel: Probash room */}
          <rect x="24" y="165" width="328" height="574" rx="18" fill="#CFD8D6" stroke="#D9A84E" strokeWidth="4" />
          <rect x="24" y="535" width="328" height="204" rx="18" fill="#A9967B" />
          {/* Right panel: Broken hut */}
          <rect x="368" y="165" width="328" height="574" rx="18" fill="#D8C5A6" stroke="#8C6B48" strokeWidth="3" />
          <rect x="368" y="535" width="328" height="204" rx="18" fill="#B59B79" />
          {/* Center golden audio waveform bridge */}
          <circle cx="360" cy="452" r="34" fill="#3A2518" stroke="#E5B75D" strokeWidth="3.5" />
          {[ -14, -7, 0, 7, 14 ].map((dx, i) => {
            const h = 8 + Math.abs(Math.sin(frame * 0.28 + i * 1.1)) * 18;
            return <line key={i} x1={360 + dx} y1={452 - h / 2} x2={360 + dx} y2={452 + h / 2} stroke="#F5C96B" strokeWidth="3.5" strokeLinecap="round" />;
          })}
          {/* Nameplate chips */}
          <rect x="42" y="688" width="150" height="34" rx="10" fill="#3A2518" stroke="#E5B75D" strokeWidth="2" />
          <text x="117" y="711" textAnchor="middle" fill="#F7EAD6" fontSize="16" fontFamily="'Li Kaium Simanto Unicode', sans-serif">কামাল (প্রবাস)</text>
          <rect x="386" y="688" width="150" height="34" rx="10" fill="#3A2518" stroke="#8C6B48" strokeWidth="2" />
          <text x="461" y="711" textAnchor="middle" fill="#F7EAD6" fontSize="16" fontFamily="'Li Kaium Simanto Unicode', sans-serif">মা (গ্রাম)</text>
          {/* Bottom controls cleanly above y=834 */}
          <circle cx="260" cy="788" r="24" fill="#4A3527" stroke="#C9A26B" strokeWidth="2" />
          <circle cx="360" cy="788" r="28" fill="#B83B32" stroke="#F7EAD6" strokeWidth="2.5" />
          <circle cx="460" cy="788" r="24" fill="#4A3527" stroke="#C9A26B" strokeWidth="2" />
        </g>
      );

    case 'biscuit_tin_closeup':
      return (
        <g>
          <rect x="0" y="0" width="720" height="900" fill="#CDB692" />
          <rect x="0" y="540" width="720" height="360" fill="#B0946E" stroke="#3A2416" strokeWidth="3" />
          {/* Pillow edge */}
          <ellipse cx="140" cy="520" rx="170" ry="75" fill="#E9DEC8" stroke="#3A2416" strokeWidth="3.5" />
          {/* Old rusted biscuit tin */}
          <g transform="translate(360, 560)" stroke="#3A2416" strokeWidth="3.5" strokeLinejoin="round">
            <rect x="-150" y="-85" width="300" height="170" rx="14" fill="#B56A48" />
            <rect x="-135" y="-68" width="270" height="136" rx="8" fill="#8C4B32" />
            {/* Crumpled Taka notes inside */}
            <rect x="-105" y="-42" width="120" height="58" rx="4" fill="#8DA884" transform="rotate(-8)" />
            <rect x="-25" y="-48" width="125" height="60" rx="4" fill="#C9A465" transform="rotate(6)" />
            <rect x="-65" y="-22" width="130" height="62" rx="4" fill="#9BB38E" transform="rotate(-3)" />
            <text x="0" y="16" textAnchor="middle" fill="#2A3B24" fontSize="22" fontWeight="700" fontFamily="'Li Kaium Simanto Unicode', sans-serif" stroke="none">৳ ৫০০</text>
            {/* Open tin lid */}
            <rect x="-155" y="-165" width="310" height="68" rx="12" fill="#C97C56" transform="rotate(-12, -155, -85)" />
          </g>
        </g>
      );

    case 'broken_hut_courtyard':
      return (
        <g>
          <rect x="0" y="0" width="720" height="460" fill="#D4B596" />
          <circle cx="560" cy="140" r="52" fill="#E89C56" opacity="0.65" />
          <FlyingBirds frame={frame} yBase={115} color="#523724" />
          <Tree3Tone x={100} y={335} scale={1.08} />
          <Tree3Tone x={635} y={345} scale={0.98} />
          {/* Broken tin-shed hut */}
          <g stroke="#3A2416" strokeWidth="3.2" strokeLinejoin="round">
            <rect x="195" y="345" width="320" height="175" fill="#C9B290" />
            <polygon points="175,345 355,270 535,345" fill="#7D6B5D" />
            <line x1="255" y1="312" x2="295" y2="345" stroke="#3A2416" strokeWidth="2.5" />
            <rect x="315" y="405" width="74" height="115" fill="#5D4029" />
            <rect x="225" y="400" width="52" height="52" fill="#4A3527" />
          </g>
          <rect x="0" y="520" width="720" height="380" fill="#BA9E79" stroke="#3A2416" strokeWidth="3" />
          <CourtyardPoultry frame={frame} y={775} />
        </g>
      );

    case 'highway_bus_dhaka': {
      const scroll = (frame * 6) % 720;
      return (
        <g>
          {/* Passing highway sky & fields outside bus window */}
          <rect x="0" y="0" width="720" height="520" fill="#D9CBB0" />
          <rect x="0" y="340" width="720" height="180" fill="#7F9B5E" />
          <g transform={`translate(${-scroll}, 0)`}>
            <Tree3Tone x={160} y={245} scale={0.8} />
            <Tree3Tone x={520} y={250} scale={0.75} />
            <Tree3Tone x={880} y={245} scale={0.8} />
            <Tree3Tone x={1240} y={250} scale={0.75} />
          </g>
          <FlyingBirds frame={frame} yBase={170} />
          {/* Warm-Sepia Bus Interior Cabin (v6.64) */}
          <path d="M 0 0 L 720 0 L 720 145 L 0 145 Z" fill="#C7B08E" stroke="#3A2416" strokeWidth="3.5" />
          <rect x="0" y="485" width="720" height="415" fill="#B59B78" stroke="#3A2416" strokeWidth="3.5" />
          {/* Window pillar */}
          <rect x="346" y="145" width="28" height="340" fill="#B89F7D" stroke="#3A2416" strokeWidth="3" />
          {/* Overhead grab straps */}
          {[140, 290, 440, 590].map((hx) => (
            <g key={hx} stroke="#3A2416" strokeWidth="2.5">
              <line x1={hx} y1="75" x2={hx} y2="132" />
              <circle cx={hx} cy="144" r="12" fill="none" strokeWidth="3.5" />
            </g>
          ))}
          {/* Cushioned bus seats */}
          <rect x="120" y="545" width="190" height="195" rx="18" fill="#7D4C3E" stroke="#3A2416" strokeWidth="3.5" />
          <rect x="410" y="545" width="190" height="195" rx="18" fill="#7D4C3E" stroke="#3A2416" strokeWidth="3.5" />
        </g>
      );
    }

    case 'white_saree_mirror':
      return (
        <g>
          <rect x="0" y="0" width="720" height="630" fill="#E6D9C2" />
          <rect x="0" y="630" width="720" height="270" fill="#C2AB8A" stroke="#3A2416" strokeWidth="3" />
          {/* Warm wooden wall mirror on right */}
          <g stroke="#3A2416" strokeWidth="3.5">
            <rect x="445" y="195" width="215" height="340" rx="14" fill="#7D5435" />
            <rect x="463" y="213" width="179" height="304" rx="8" fill="#D5E0E0" />
            <line x1="485" y1="245" x2="545" y2="305" stroke="#FFFFFF" strokeWidth="6" opacity="0.55" strokeLinecap="round" />
            <line x1="485" y1="280" x2="520" y2="315" stroke="#FFFFFF" strokeWidth="4" opacity="0.45" strokeLinecap="round" />
          </g>
          <SunbeamMotes frame={frame} />
        </g>
      );

    case 'door_padlock_closeup':
      return (
        <g>
          <rect x="0" y="0" width="720" height="900" fill="#8C623F" />
          <g stroke="#5E3E24" strokeWidth="4">
            <line x1="180" y1="0" x2="180" y2="900" />
            <line x1="360" y1="0" x2="360" y2="900" />
            <line x1="540" y1="0" x2="540" y2="900" />
          </g>
          {/* Iron latch & gleaming brass padlock */}
          <g transform="translate(360, 450)" stroke="#2C1A10" strokeWidth="4.5" strokeLinejoin="round">
            <rect x="-125" y="-55" width="250" height="44" rx="8" fill="#4F555A" />
            <circle cx="0" cy="-33" r="18" fill="#32373B" />
            {/* Shackle */}
            <path d="M -38 20 L -38 -25 C -38 -68, 38 -68, 38 -25 L 38 20" fill="none" stroke="#B8BEC2" strokeWidth="18" strokeLinecap="round" />
            <path d="M -38 20 L -38 -25 C -38 -68, 38 -68, 38 -25 L 38 20" fill="none" stroke="#2C1A10" strokeWidth="4" />
            {/* Brass body */}
            <rect x="-68" y="15" width="136" height="128" rx="16" fill="#D9A84E" />
            <rect x="-54" y="30" width="22" height="98" rx="8" fill="#F0C975" opacity="0.55" stroke="none" />
            <circle cx="0" cy="70" r="13" fill="#2C1A10" />
            <polygon points="-7,75 7,75 11,105 -11,105" fill="#2C1A10" />
          </g>
        </g>
      );

    case 'dhaka_small_room':
    default: {
      const minAngle = (frame * 0.4) % 360;
      return (
        <g>
          <rect x="0" y="0" width="720" height="630" fill="#EADEC7" />
          <rect x="0" y="545" width="720" height="85" fill="#DECFA8" opacity="0.5" />
          <rect x="0" y="630" width="720" height="270" fill="#C4AD8C" stroke="#3A2416" strokeWidth="3" />
          {/* Sunny morning window */}
          <g stroke="#3A2416" strokeWidth="3.2">
            <rect x="52" y="175" width="170" height="190" rx="4" fill="#7D5435" />
            <rect x="66" y="189" width="142" height="162" fill="#D9E6E2" />
            <line x1="137" y1="189" x2="137" y2="351" />
            <line x1="66" y1="270" x2="208" y2="270" />
          </g>
          <polygon points="66,351 208,351 450,740 160,740" fill="#FFF2C2" opacity="0.22" />
          {/* Ticking wall clock */}
          <g transform="translate(590, 215)" stroke="#3A2416" strokeWidth="3">
            <circle cx="0" cy="0" r="42" fill="#F7F2E4" />
            <line x1="0" y1="0" x2="0" y2="-22" strokeLinecap="round" transform="rotate(240)" />
            <line x1="0" y1="0" x2="0" y2="-30" strokeLinecap="round" strokeWidth="2.2" transform={`rotate(${minAngle})`} />
            <circle cx="0" cy="0" r="3.5" fill="#3A2416" />
          </g>
          {/* Small bed edge */}
          <rect x="440" y="555" width="250" height="90" rx="8" fill="#8C5E3C" stroke="#3A2416" strokeWidth="3" />
          <rect x="448" y="535" width="234" height="32" rx="6" fill="#E8DCC6" stroke="#3A2416" strokeWidth="2.8" />
          <SunbeamMotes frame={frame} />
        </g>
      );
    }
  }
};
