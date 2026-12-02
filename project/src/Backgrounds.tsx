import React from 'react';

export type BgId =
  | 'bg_saudi_construction'
  | 'bg_saudi_mess_night'
  | 'bg_village_house_jabbar'
  | 'bg_voice_call_split'
  | 'bg_gifts_closeup'
  | 'bg_journey_bus_boat'
  | 'bg_village_path_return'
  | 'bg_stranger_house_banyan'
  | 'bg_market_doba_shed'
  | 'bg_broken_shed_interior';

interface BgProps {
  bg: BgId;
  frame: number;
  activeSpeakerSide?: 'left' | 'right';
  droppedLock?: boolean;
  journeyMode?: 'bus' | 'boat';
}

const FlyingBirds: React.FC<{ frame: number; yBase?: number }> = ({ frame, yBase = 110 }) => {
  const bx1 = ((frame * 1.1) % 860) - 70;
  const bx2 = ((frame * 0.9 + 240) % 860) - 70;
  const bx3 = ((frame * 1.25 + 480) % 860) - 70;
  const flap1 = Math.sin(frame * 0.28) * 6;
  const flap2 = Math.sin(frame * 0.25 + 1.4) * 5;
  const flap3 = Math.sin(frame * 0.31 + 2.6) * 5.5;
  return (
    <g stroke="#3d2b1f" strokeWidth={2.2} fill="none" strokeLinecap="round" opacity={0.78}>
      <path d={`M ${bx1 - 12} ${yBase + flap1} Q ${bx1 - 5} ${yBase - 6} ${bx1} ${yBase} Q ${bx1 + 5} ${yBase - 6} ${bx1 + 12} ${yBase + flap1}`} />
      <path d={`M ${bx2 - 10} ${yBase + 26 + flap2} Q ${bx2 - 4} ${yBase + 21} ${bx2} ${yBase + 26} Q ${bx2 + 4} ${yBase + 21} ${bx2 + 10} ${yBase + 26 + flap2}`} />
      <path d={`M ${bx3 - 9} ${yBase - 18 + flap3} Q ${bx3 - 4} ${yBase - 23} ${bx3} ${yBase - 18} Q ${bx3 + 4} ${yBase - 23} ${bx3 + 9} ${yBase - 18 + flap3}`} />
    </g>
  );
};

const CourtyardPoultry: React.FC<{ frame: number }> = ({ frame }) => {
  const henX = 115 + Math.sin(frame * 0.035) * 28;
  const peck = Math.sin(frame * 0.22) > 0.65 ? 9 : 0;
  const duckX = 585 - ((frame * 0.45) % 120);
  const waddle = Math.sin(frame * 0.25) * 2.5;
  return (
    <g stroke="#3a261b" strokeWidth={2} strokeLinejoin="round">
      {/* Deshi Hen */}
      <g transform={`translate(${henX.toFixed(1)}, 748)`}>
        <ellipse cx={0} cy={12} rx={15} ry={4} fill="#3a261b" opacity={0.2} stroke="none" />
        <line x1={-4} y1={4} x2={-5} y2={12} />
        <line x1={4} y1={4} x2={5} y2={12} />
        <ellipse cx={0} cy={-2} rx={13} ry={9} fill="#9c5a3c" />
        <path d="M -11 -4 L -19 -11 L -13 0 Z" fill="#7c4329" />
        <g transform={`translate(11, ${-6 + peck})`}>
          <circle cx={0} cy={0} r={5.5} fill="#b56c47" />
          <path d="M -2 -5 Q 0 -9 3 -5" fill="#b83b2a" stroke="none" />
          <polygon points="5,-1 10,1 5,3" fill="#d9a13b" />
          <circle cx={1.8} cy={-1.2} r={1} fill="#23160e" stroke="none" />
        </g>
      </g>
      {/* White Duck */}
      <g transform={`translate(${duckX.toFixed(1)}, ${(776 + waddle).toFixed(1)})`}>
        <ellipse cx={0} cy={10} rx={16} ry={4} fill="#3a261b" opacity={0.18} stroke="none" />
        <ellipse cx={0} cy={0} rx={15} ry={8.5} fill="#f2ead9" />
        <path d="M -11 -4 Q -14 -14 -10 -18" fill="none" stroke="#f2ead9" strokeWidth={6} strokeLinecap="round" />
        <circle cx={-11} cy={-18} r={5.5} fill="#f2ead9" />
        <polygon points="-16,-19 -23,-17 -16,-15" fill="#d99036" />
        <circle cx={-12.5} cy={-19} r={1} fill="#23160e" stroke="none" />
      </g>
    </g>
  );
};

const SunbeamMotes: React.FC<{ frame: number }> = ({ frame }) => (
  <g fill="#f7e3b5" opacity={0.32}>
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const mx = 110 + i * 95 + Math.sin(frame * 0.03 + i) * 14;
      const my = 180 + ((frame * 0.4 + i * 75) % 420);
      return <circle key={i} cx={mx} cy={my} r={2.2 + (i % 2)} />;
    })}
  </g>
);

const LayeredTree: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} stroke="#3a261b" strokeWidth={2.4} strokeLinejoin="round">
    <ellipse cx={0} cy={8} rx={44} ry={10} fill="#3a261b" opacity={0.22} stroke="none" />
    {/* Organic tapered trunk with flared roots */}
    <path d="M -16 8 Q -10 -26 -8 -78 L 8 -78 Q 10 -26 17 8 Z" fill="#6d4c32" />
    <path d="M 0 -78 L 8 -78 Q 10 -26 17 8 L 2 8 Z" fill="#543823" stroke="none" />
    {/* Y-forked branches */}
    <path d="M -3 -64 L -26 -96 M 3 -68 L 24 -94" stroke="#543823" strokeWidth={6} strokeLinecap="round" />
    {/* 3-tone scalloped canopy */}
    <circle cx={-34} cy={-106} r={34} fill="#465e36" />
    <circle cx={34} cy={-104} r={35} fill="#3d542e" />
    <circle cx={0} cy={-126} r={44} fill="#597542" />
    <circle cx={-16} cy={-136} r={24} fill="#769457" stroke="none" opacity={0.75} />
    <circle cx={20} cy={-98} r={26} fill="#3a502c" stroke="none" opacity={0.55} />
  </g>
);

export const SceneBackground: React.FC<BgProps> = ({
  bg,
  frame,
  activeSpeakerSide = 'left',
  droppedLock = false,
  journeyMode = 'bus',
}) => {
  switch (bg) {
    case 'bg_saudi_construction':
      return (
        <g>
          <defs>
            <linearGradient id="saudiSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d99d59" />
              <stop offset="55%" stopColor="#e8c387" />
              <stop offset="100%" stopColor="#f0d9ae" />
            </linearGradient>
          </defs>
          <rect width={720} height={900} fill="url(#saudiSky)" />
          <circle cx={585} cy={135} r={54} fill="#fce2a2" opacity={0.92} />
          <circle cx={585} cy={135} r={74} fill="#fce2a2" opacity={0.28} />
          <FlyingBirds frame={frame} yBase={95} />
          {/* Distant desert dunes & skyline */}
          <path d="M 0 540 Q 190 480 390 530 T 720 515 L 720 900 L 0 900 Z" fill="#c9a571" />
          {/* Under-construction concrete tower + crane */}
          <g stroke="#3a261b" strokeWidth={2.6} strokeLinejoin="round">
            <rect x={410} y={240} width={220} height={340} fill="#b59d7d" />
            {[0, 1, 2, 3, 4].map((row) => (
              <g key={row}>
                <line x1={410} y1={295 + row * 56} x2={630} y2={295 + row * 56} stroke="#3a261b" strokeWidth={3} />
                <rect x={432} y={258 + row * 56} width={40} height={32} fill="#6e5a44" />
                <rect x={496} y={258 + row * 56} width={40} height={32} fill="#6e5a44" />
                <rect x={560} y={258 + row * 56} width={40} height={32} fill="#6e5a44" />
              </g>
            ))}
            {/* Tower Crane */}
            <rect x={140} y={145} width={24} height={440} fill="#8a6c4c" />
            <rect x={80} y={145} width={330} height={18} fill="#9e7a52" />
            <line x1={152} y1={145} x2={340} y2={108} strokeWidth={2.5} />
            <line x1={340} y1={163} x2={340} y2={275} strokeDasharray="5 4" />
            <rect x={316} y={275} width={48} height={22} fill="#7d5939" />
          </g>
          {/* Construction ground + cement bags & rebar */}
          <rect x={0} y={565} width={720} height={335} fill="#b58d5b" />
          <line x1={0} y1={565} x2={720} y2={565} stroke="#3a261b" strokeWidth={3} />
          <g stroke="#3a261b" strokeWidth={2.2}>
            <rect x={58} y={675} width={88} height={30} rx={8} fill="#d6c5a7" />
            <rect x={70} y={650} width={84} height={28} rx={8} fill="#cbb896" />
            <rect x={510} y={695} width={150} height={16} fill="#7d644b" />
            <rect x={524} y={679} width={136} height={16} fill="#8f7255" />
          </g>
        </g>
      );

    case 'bg_saudi_mess_night':
      return (
        <g>
          <rect width={720} height={900} fill="#36281e" />
          {/* Warm tungsten wall */}
          <rect x={0} y={0} width={720} height={620} fill="#4d3a2c" />
          {/* Hanging warm bulb glow */}
          <line x1={360} y1={0} x2={360} y2={135} stroke="#23160e" strokeWidth={3} />
          <circle cx={360} cy={145} r={14} fill="#f7d588" stroke="#3a261b" strokeWidth={2.5} />
          <circle cx={360} cy={145} r={120 + Math.sin(frame * 0.1) * 6} fill="#f5c66c" opacity={0.14} />
          {/* Night window */}
          <g stroke="#291c14" strokeWidth={3}>
            <rect x={85} y={185} width={155} height={175} fill="#252e3a" />
            <circle cx={192} cy={228} r={16} fill="#f2deb3" stroke="none" />
            <line x1={162} y1={185} x2={162} y2={360} />
            <line x1={85} y1={272} x2={240} y2={272} />
          </g>
          {/* Ticking Wall Clock */}
          <g transform="translate(565, 225)">
            <circle cx={0} cy={0} r={38} fill="#efe4ce" stroke="#291c14" strokeWidth={3.5} />
            <line x1={0} y1={0} x2={0} y2={-22} stroke="#291c14" strokeWidth={3} strokeLinecap="round" />
            <line x1={0} y1={0} x2={16} y2={6} stroke="#291c14" strokeWidth={2.6} strokeLinecap="round" />
            <line
              x1={0}
              y1={0}
              x2={Math.sin(frame * 0.12) * 26}
              y2={-Math.cos(frame * 0.12) * 26}
              stroke="#a83b2c"
              strokeWidth={1.6}
            />
            <circle cx={0} cy={0} r={3.5} fill="#291c14" />
          </g>
          {/* Floor & woven mat (pati) */}
          <rect x={0} y={620} width={720} height={280} fill="#6b513b" />
          <line x1={0} y1={620} x2={720} y2={620} stroke="#291c14" strokeWidth={3.5} />
          <polygon points="110,670 610,670 650,820 70,820" fill="#a88454" stroke="#3a261b" strokeWidth={2.8} />
          {/* Half-eaten steel plate & water glass */}
          <g transform="translate(465, 745)" stroke="#3a261b" strokeWidth={2.2}>
            <ellipse cx={0} cy={0} rx={36} ry={12} fill="#cfd4d6" />
            <ellipse cx={-4} cy={-1} rx={16} ry={6} fill="#efe9da" stroke="none" />
            <rect x={48} y={-24} width={18} height={26} rx={3} fill="#d7e3e8" />
          </g>
          <SunbeamMotes frame={frame} />
        </g>
      );

    case 'bg_village_house_jabbar':
      return (
        <g>
          <defs>
            <linearGradient id="villSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d9c49e" />
              <stop offset="100%" stopColor="#efe0c2" />
            </linearGradient>
          </defs>
          <rect width={720} height={540} fill="url(#villSky)" />
          <circle cx={120} cy={110} r={42} fill="#faecc6" opacity={0.85} />
          <FlyingBirds frame={frame} yBase={92} />
          {/* Background 3-tone trees */}
          <LayeredTree x={92} y={530} scale={1.15} />
          <LayeredTree x={630} y={532} scale={1.08} />
          {/* High-detail Bangladeshi brick village house (v6.56) */}
          <g stroke="#3a261b" strokeWidth={2.8} strokeLinejoin="round">
            {/* Roof + eaves */}
            <polygon points="155,340 365,248 575,340" fill="#7c3d2d" />
            <rect x={150} y={336} width={430} height={14} fill="#5e2d21" />
            {/* Front wall + roof cast shadow */}
            <rect x={180} y={350} width={370} height={190} fill="#d9c3a3" />
            <rect x={180} y={350} width={370} height={16} fill="#3a261b" opacity={0.18} stroke="none" />
            {/* Verandah pillars & railings */}
            <rect x={198} y={350} width={16} height={190} fill="#c4aa87" />
            <rect x={516} y={350} width={16} height={190} fill="#c4aa87" />
            {/* Paneled door */}
            <rect x={328} y={405} width={74} height={135} fill="#6e472b" />
            <rect x={338} y={418} width={22} height={46} fill="#5a3820" />
            <rect x={370} y={418} width={22} height={46} fill="#5a3820" />
            {/* Gridded windows */}
            <rect x={235} y={408} width={58} height={54} fill="#52463a" />
            <line x1={264} y1={408} x2={264} y2={462} />
            <line x1={235} y1={435} x2={293} y2={435} />
            <rect x={436} y={408} width={58} height={54} fill="#52463a" />
            <line x1={465} y1={408} x2={465} y2={462} />
            <line x1={436} y1={435} x2={494} y2={435} />
            {/* Plinth & 3 entrance steps */}
            <rect x={165} y={536} width={400} height={24} fill="#9c8265" />
            <rect x={305} y={548} width={120} height={12} fill="#b59c7e" />
            <rect x={290} y={560} width={150} height={12} fill="#a68d70" />
          </g>
          {/* Green hand tubewell */}
          <g transform="translate(605, 535)" stroke="#3a261b" strokeWidth={2.4}>
            <rect x={-16} y={24} width={42} height={12} fill="#9e9280" />
            <rect x={0} y={-22} width={12} height={48} fill="#3d7349" />
            <path d="M 12 -14 L 32 -26" strokeWidth={4} strokeLinecap="round" />
            <path d="M 0 -8 L -14 -4" strokeWidth={4} strokeLinecap="round" />
          </g>
          {/* Sunlit village courtyard */}
          <rect x={0} y={560} width={720} height={340} fill="#c8ae86" />
          <CourtyardPoultry frame={frame} />
        </g>
      );

    case 'bg_voice_call_split':
      return (
        <g>
          {/* v6.62 Dark-Sepia Voice Call Split-Screen Frame */}
          <rect width={720} height={900} fill="#261c15" />
          {/* Top Call Header Bar (y=0..73) */}
          <rect x={0} y={0} width={720} height={73} fill="#33251b" />
          <line x1={0} y1={73} x2={720} y2={73} stroke="#5c4532" strokeWidth={2} />
          <circle cx={34} cy={36} r={8} fill="#5ec269" />
          <text x={54} y={44} fill="#f7ecd8" fontSize={23} fontFamily="'Li Kaium Simanto Unicode', sans-serif" fontWeight={700}>
            ফোনে কথা বলা (ভয়েস কল)
          </text>
          <rect x={582} y={19} width={114} height={34} rx={17} fill="#4a3728" stroke="#ebb84c" strokeWidth={1.6} />
          <text x={639} y={43} textAnchor="middle" fill="#f7e3b5" fontSize={19} fontFamily="'Li Kaium Simanto Unicode', sans-serif" fontWeight={700}>
            ০২:১৪
          </text>

          {/* Left Panel (Kamal in Saudi Room) */}
          <rect
            x={16}
            y={165}
            width={335}
            height={574}
            rx={20}
            fill="#4d3a2c"
            stroke={activeSpeakerSide === 'left' ? '#ebb84c' : '#7e6244'}
            strokeWidth={activeSpeakerSide === 'left' ? 5 : 2.5}
          />
          {/* Mini Saudi window inside left panel */}
          <rect x={44} y={200} width={96} height={115} fill="#2c3542" stroke="#291c14" strokeWidth={2.2} />

          {/* Right Panel (Mother in Village Room) */}
          <rect
            x={369}
            y={165}
            width={335}
            height={574}
            rx={20}
            fill="#7a5e44"
            stroke={activeSpeakerSide === 'right' ? '#ebb84c' : '#7e6244'}
            strokeWidth={activeSpeakerSide === 'right' ? 5 : 2.5}
          />
          {/* Mini village window inside right panel */}
          <rect x={576} y={200} width={96} height={115} fill="#c4b08d" stroke="#3a261b" strokeWidth={2.2} />

          {/* Nameplate chips at bottom-left of each panel */}
          <rect x={30} y={688} width={186} height={36} rx={10} fill={activeSpeakerSide === 'left' ? '#8c2d23' : '#2e2219'} stroke="#ebb84c" strokeWidth={1.5} />
          <text x={123} y={713} textAnchor="middle" fill="#fdf5e6" fontSize={18} fontFamily="'Li Kaium Simanto Unicode', sans-serif" fontWeight={700}>
            কামাল (সৌদি আরব)
          </text>

          <rect x={383} y={688} width={174} height={36} rx={10} fill={activeSpeakerSide === 'right' ? '#8c2d23' : '#2e2219'} stroke="#ebb84c" strokeWidth={1.5} />
          <text x={470} y={713} textAnchor="middle" fill="#fdf5e6" fontSize={18} fontFamily="'Li Kaium Simanto Unicode', sans-serif" fontWeight={700}>
            মা (গ্রামের বাড়ি)
          </text>

          {/* Animated equalizer bars on active speaker */}
          <g transform={`translate(${activeSpeakerSide === 'left' ? 305 : 658}, 192)`}>
            {[0, 1, 2].map((b) => {
              const h = 10 + Math.abs(Math.sin(frame * 0.35 + b * 1.4)) * 18;
              return <rect key={b} x={b * 9} y={28 - h} width={6} height={h} rx={3} fill="#ebb84c" />;
            })}
          </g>

          {/* Centered Circular Golden Audio-Waveform Connector */}
          <g transform="translate(360, 453)">
            <circle cx={0} cy={0} r={30} fill="#33251b" stroke="#ebb84c" strokeWidth={3.2} />
            {[-12, -4, 4, 12].map((dx, i) => {
              const bh = 8 + Math.abs(Math.sin(frame * 0.3 + i)) * 18;
              return <line key={i} x1={dx} y1={-bh / 2} x2={dx} y2={bh / 2} stroke="#f5d27a" strokeWidth={3.2} strokeLinecap="round" />;
            })}
          </g>

          {/* Bottom Controls Bar (y=759..815, cleanly above static watermark y=834) */}
          <g transform="translate(0, 787)">
            <circle cx={255} cy={0} r={24} fill="#4a3728" stroke="#8a6c4c" strokeWidth={2} />
            <circle cx={360} cy={0} r={27} fill="#c43b2b" stroke="#f7e3b5" strokeWidth={2} />
            <rect x={348} y={-4} width={24} height={8} rx={4} fill="#ffffff" />
            <circle cx={465} cy={0} r={24} fill="#4a3728" stroke="#8a6c4c" strokeWidth={2} />
          </g>
        </g>
      );

    case 'bg_gifts_closeup':
      return (
        <g>
          {/* Warm wooden table top close-up detail insert */}
          <rect width={720} height={900} fill="#78563a" />
          <rect x={0} y={0} width={720} height={240} fill="#4f3928" />
          {[0, 1, 2, 3, 4].map((i) => (
            <line key={i} x1={0} y1={280 + i * 130} x2={720} y2={280 + i * 130} stroke="#5c402a" strokeWidth={3} opacity={0.45} />
          ))}
          {/* Folded White Saree with thin border (চিকন পাড়ের সাদা শাড়ি) */}
          <g transform="translate(115, 330)" stroke="#3a261b" strokeWidth={3.2} strokeLinejoin="round">
            <rect x={0} y={0} width={285} height={210} rx={16} fill="#f4efe3" />
            <rect x={0} y={168} width={285} height={24} fill="#6e7a84" />
            <line x1={0} y1={174} x2={285} y2={174} stroke="#d9b25f" strokeWidth={3} />
            <path d="M 30 30 Q 142 52 255 30" fill="none" stroke="#d9cfc0" strokeWidth={3} />
            <path d="M 30 75 Q 142 96 255 75" fill="none" stroke="#d9cfc0" strokeWidth={3} />
          </g>
          {/* Shiny New Brass Padlock + Key (নতুন তালা) */}
          <g transform="translate(525, 455)" stroke="#3a261b" strokeWidth={3.6} strokeLinejoin="round">
            <ellipse cx={0} cy={96} rx={68} ry={16} fill="#3a261b" opacity={0.25} stroke="none" />
            <path d="M -34 -22 C -34 -96, 34 -96, 34 -22" fill="none" stroke="#9aa1a6" strokeWidth={15} strokeLinecap="round" />
            <path d="M -34 -22 C -34 -96, 34 -96, 34 -22" fill="none" stroke="#c8ced2" strokeWidth={6} strokeLinecap="round" />
            <rect x={-56} y={-24} width={112} height={106} rx={14} fill="#d9a13b" />
            <rect x={-44} y={-12} width={26} height={82} rx={6} fill="#f0c769" stroke="none" opacity={0.45} />
            <circle cx={0} cy={22} r={11} fill="#3a261b" />
            <polygon points="-5,28 5,28 8,54 -8,54" fill="#3a261b" />
          </g>
          <SunbeamMotes frame={frame} />
        </g>
      );

    case 'bg_journey_bus_boat':
      if (journeyMode === 'boat') {
        const waveShift = (frame * 2.5) % 80;
        return (
          <g>
            <rect width={720} height={470} fill="#dfcba6" />
            <circle cx={580} cy={125} r={44} fill="#faecc6" opacity={0.85} />
            <FlyingBirds frame={frame} yBase={100} />
            <path d="M 0 430 Q 180 390 380 422 T 720 412 L 720 480 L 0 480 Z" fill="#5e7849" />
            {/* River */}
            <rect x={0} y={465} width={720} height={435} fill="#7e9491" />
            {[0, 1, 2, 3, 4].map((r) => (
              <path
                key={r}
                d={`M ${-80 + waveShift} ${520 + r * 72} Q 140 ${508 + r * 72} 360 ${520 + r * 72} T 800 ${520 + r * 72}`}
                fill="none"
                stroke="#b2c4c0"
                strokeWidth={3}
                opacity={0.55}
              />
            ))}
            {/* Traditional Wooden Boat */}
            <g transform={`translate(360, ${(655 + Math.sin(frame * 0.14) * 5).toFixed(1)})`} stroke="#3a261b" strokeWidth={3.2}>
              <path d="M -255 -20 Q 0 80 255 -20 L 210 42 Q 0 92 -210 42 Z" fill="#6b4528" />
              <path d="M -115 -18 Q 0 -108 115 -18 Z" fill="#9c7a4c" />
            </g>
          </g>
        );
      }
      // v6.64 Warm-Sepia Bus Interior Window Seat
      const scrollX = (frame * 8) % 720;
      return (
        <g>
          {/* Passing Bangladeshi paddy fields & 3-tone trees outside window */}
          <rect width={720} height={900} fill="#dfcba6" />
          <rect x={0} y={355} width={720} height={140} fill="#7a9454" />
          <g transform={`translate(${-scrollX}, 0)`}>
            <LayeredTree x={160} y={370} scale={0.95} />
            <LayeredTree x={540} y={375} scale={0.85} />
            <LayeredTree x={880} y={370} scale={0.95} />
            <LayeredTree x={1260} y={375} scale={0.85} />
          </g>
          <FlyingBirds frame={frame} yBase={215} />
          {/* Warm-Sepia Bus Cabin Frame */}
          <path
            d="M 0 0 L 720 0 L 720 900 L 0 900 Z M 48 158 L 672 158 L 672 496 L 48 496 Z"
            fill="#d6c2a2"
            fillRule="evenodd"
          />
          <rect x={48} y={158} width={624} height={338} rx={16} fill="none" stroke="#3a261b" strokeWidth={5} />
          <line x1={360} y1={158} x2={360} y2={496} stroke="#3a261b" strokeWidth={6} />
          {/* Overhead luggage rack & hanging straps */}
          <rect x={0} y={64} width={720} height={18} fill="#8c6848" stroke="#3a261b" strokeWidth={2.5} />
          {[140, 310, 480, 620].map((sx, idx) => (
            <g key={idx} transform={`translate(${sx}, 82)`} stroke="#3a261b" strokeWidth={2.5} fill="none">
              <line x1={0} y1={0} x2={0} y2={38} />
              <circle cx={0} cy={46} r={9} />
            </g>
          ))}
          {/* Cushioned Crimson-Brown Bus Seat Backrest */}
          <rect x={145} y={480} width={225} height={265} rx={22} fill="#7a4030" stroke="#3a261b" strokeWidth={3.5} />
          <rect x={165} y={495} width={185} height={46} rx={10} fill="#efe5d1" stroke="#3a261b" strokeWidth={2} />
        </g>
      );

    case 'bg_village_path_return':
      return (
        <g>
          <defs>
            <linearGradient id="pathSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d9c094" />
              <stop offset="100%" stopColor="#f2e1be" />
            </linearGradient>
          </defs>
          <rect width={720} height={510} fill="url(#pathSky)" />
          <circle cx={590} cy={120} r={45} fill="#fcf0cc" opacity={0.9} />
          <FlyingBirds frame={frame} yBase={105} />
          {/* Sunlit paddy fields */}
          <rect x={0} y={465} width={720} height={435} fill="#8aa158" />
          {/* Winding village dirt road */}
          <path d="M 275 465 Q 350 610 190 900 L 560 900 Q 430 620 400 465 Z" fill="#c7ab82" stroke="#3a261b" strokeWidth={2.5} />
          <LayeredTree x={112} y={505} scale={1.18} />
          <LayeredTree x={612} y={495} scale={1.12} />
        </g>
      );

    case 'bg_stranger_house_banyan':
      return (
        <g>
          <defs>
            <linearGradient id="strangerSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#cfb792" />
              <stop offset="100%" stopColor="#ebdcc0" />
            </linearGradient>
          </defs>
          <rect width={720} height={520} fill="url(#strangerSky)" />
          <FlyingBirds frame={frame} yBase={96} />
          {/* Iconic Ancient Banyan Tree on Left */}
          <g transform="translate(105, 535)" stroke="#3a261b" strokeWidth={2.8} strokeLinejoin="round">
            <path d="M -38 20 Q -28 -65 -20 -150 L 22 -150 Q 28 -65 42 20 Z" fill="#5e4129" />
            {/* Hanging aerial banyan roots */}
            <line x1={-48} y1={-130} x2={-52} y2={-15} stroke="#5e4129" strokeWidth={3.5} />
            <line x1={52} y1={-125} x2={56} y2={-20} stroke="#5e4129" strokeWidth={3.2} />
            <circle cx={-55} cy={-175} r={54} fill="#3f5730" />
            <circle cx={52} cy={-170} r={52} fill="#364d28" />
            <circle cx={0} cy={-205} r={66} fill="#506b3b" />
            <circle cx={-18} cy={-222} r={34} fill="#6b874f" stroke="none" opacity={0.7} />
          </g>
          {/* High Unfamiliar Boundary Wall & Iron Gate with Stranger's Nameplate */}
          <g stroke="#3a261b" strokeWidth={2.8} strokeLinejoin="round">
            <rect x={225} y={325} width={495} height={240} fill="#b89f82" />
            {/* Wall coping */}
            <rect x={218} y={315} width={502} height={18} fill="#8f785d" />
            {/* Brick joints hint */}
            <line x1={225} y1={395} x2={720} y2={395} stroke="#9c8468" strokeWidth={1.8} />
            <line x1={225} y1={465} x2={720} y2={465} stroke="#9c8468" strokeWidth={1.8} />
            {/* Heavy Iron Gate */}
            <rect x={360} y={365} width={220} height={200} fill="#464c52" />
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <line key={i} x1={385 + i * 28} y1={365} x2={385 + i * 28} y2={565} stroke="#2a2e33" strokeWidth={3.5} />
            ))}
            {/* Stranger's Nameplate Plaque on Gate Pillar */}
            <rect x={242} y={388} width={104} height={44} rx={5} fill="#2e241c" stroke="#d9b25f" strokeWidth={2} />
            <text x={294} y={416} textAnchor="middle" fill="#f5e7c8" fontSize={16} fontFamily="'Li Kaium Simanto Unicode', sans-serif" fontWeight={700}>
              চৌধুরী ভিলা
            </text>
          </g>
          {/* Dirt ground in front of gate */}
          <rect x={0} y={565} width={720} height={335} fill="#bfa47d" />
          <line x1={0} y1={565} x2={720} y2={565} stroke="#3a261b" strokeWidth={3} />
          {/* Dropped new brass padlock on ground when droppedLock is true */}
          {droppedLock && (
            <g transform="translate(310, 775) rotate(24)" stroke="#3a261b" strokeWidth={2.4}>
              <ellipse cx={0} cy={14} rx={22} ry={6} fill="#3a261b" opacity={0.28} stroke="none" />
              <path d="M -9 -6 C -9 -22, 9 -22, 9 -6" fill="none" stroke="#9aa1a6" strokeWidth={4} />
              <rect x={-14} y={-6} width={28} height={22} rx={4} fill="#d9a13b" />
              <circle cx={0} cy={4} r={2.5} fill="#3a261b" />
            </g>
          )}
        </g>
      );

    case 'bg_market_doba_shed':
      return (
        <g>
          <rect width={720} height={510} fill="#cbb99b" />
          <FlyingBirds frame={frame} yBase={102} />
          <LayeredTree x={615} y={515} scale={1.05} />
          {/* Murky pond (ডোবা) with water hyacinth on left */}
          <path d="M 0 565 L 285 565 Q 245 730 190 900 L 0 900 Z" fill="#5e6e58" stroke="#3a261b" strokeWidth={2.5} />
          <ellipse cx={85} cy={665} rx={46} ry={16} fill="#465e36" />
          <ellipse cx={165} cy={715} rx={38} ry={13} fill="#4f693d" />
          {/* Ground */}
          <path d="M 285 565 L 720 565 L 720 900 L 190 900 Q 245 730 285 565 Z" fill="#b39a78" />
          {/* Broken Rusty Tin Shed (ভাঙা টিনের চালা) */}
          <g stroke="#3a261b" strokeWidth={2.8} strokeLinejoin="round">
            {/* Crooked rusty roof */}
            <polygon points="215,355 455,290 645,365 620,382 208,370" fill="#824d36" />
            <polygon points="295,335 455,290 520,318 355,360" fill="#6b3b28" stroke="none" opacity={0.55} />
            {/* Patched tin walls */}
            <rect x={235} y={365} width={375} height={205} fill="#8c867a" />
            <rect x={265} y={395} width={75} height={110} fill="#7a533c" opacity={0.75} />
            <rect x={495} y={420} width={85} height={95} fill="#6e685e" />
            {/* Dark crooked wooden door */}
            <rect x={375} y={415} width={88} height={155} fill="#3d2b1f" />
            <line x1={398} y1={415} x2={398} y2={570} stroke="#23160e" strokeWidth={2} />
            <line x1={438} y1={415} x2={438} y2={570} stroke="#23160e" strokeWidth={2} />
          </g>
        </g>
      );

    case 'bg_broken_shed_interior':
    default:
      return (
        <g>
          {/* Dim emotional interior of the broken tin shed */}
          <rect width={720} height={610} fill="#524234" />
          {/* Corrugated tin interior lines */}
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <line key={i} x1={i * 90} y1={0} x2={i * 90} y2={610} stroke="#3d3024" strokeWidth={2.5} opacity={0.5} />
          ))}
          {/* Open doorway letting in warm afternoon light shaft */}
          <rect x={45} y={185} width={145} height={425} fill="#d6be96" stroke="#2e2016" strokeWidth={4} />
          <polygon points="190,185 520,660 190,660" fill="#f7e3b5" opacity={0.11} />
          {/* Mud floor */}
          <rect x={0} y={610} width={720} height={290} fill="#7d644b" />
          <line x1={0} y1={610} x2={720} y2={610} stroke="#2e2016" strokeWidth={3.5} />
          {/* Torn kantha (ছেঁড়া কাঁথা) on floor */}
          <g transform="translate(465, 765)" stroke="#3a261b" strokeWidth={2.4}>
            <polygon points="-135,-36 145,-36 175,45 -165,45" fill="#c7b293" />
            <line x1={-110} y1={-15} x2={125} y2={-15} stroke="#8c4b3b" strokeWidth={2} strokeDasharray="8 6" />
            <line x1={-125} y1={12} x2={140} y2={12} stroke="#526b5c" strokeWidth={2} strokeDasharray="8 6" />
            {/* Patched torn corner */}
            <polygon points="88,-18 134,-12 126,24 82,18" fill="#a68b6b" />
          </g>
          <SunbeamMotes frame={frame} />
        </g>
      );
  }
};
