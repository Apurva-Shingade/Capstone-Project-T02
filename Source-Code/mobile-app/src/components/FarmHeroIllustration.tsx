import React from 'react';
import Svg, {
  Circle,
  Defs,
  Ellipse,
  LinearGradient,
  Path,
  Rect,
  Stop,
} from 'react-native-svg';

interface FarmHeroIllustrationProps {
  isDark?: boolean;
}

export function FarmHeroIllustration({ isDark = false }: FarmHeroIllustrationProps) {
  const distantHill = isDark ? '#1A2D20' : '#DCECE0';
  const midHill = isDark ? '#1F3A28' : '#C3E6CC';
  const fieldBase = isDark ? '#163D24' : '#86D693';
  const fieldStripe = isDark ? '#1E5230' : '#4EBA66';
  const treeCanopyBack = isDark ? '#1A4D2A' : '#329B47';
  const treeCanopyFront = isDark ? '#226B38' : '#43B85A';
  const trunkColor = isDark ? '#6D4C34' : '#6F4E37';
  const tractorBody = '#15803D';
  const tractorRoof = '#16A34A';
  const tireColor = isDark ? '#0B120E' : '#1E2922';

  return (
    <Svg
      width="100%"
      height="100%"
      viewBox="0 0 380 155"
      preserveAspectRatio="xMaxYMax slice">
      <Defs>
        <LinearGradient id="heroFieldGrad" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor={fieldBase} stopOpacity="0.9" />
          <Stop offset="1" stopColor={fieldStripe} stopOpacity="0.95" />
        </LinearGradient>
        <LinearGradient id="distantFade" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={distantHill} stopOpacity="0.25" />
          <Stop offset="1" stopColor={distantHill} stopOpacity="0.85" />
        </LinearGradient>
      </Defs>

      {/* Soft distant hills */}
      <Path
        d="M 110 85 Q 190 36 270 66 Q 330 88 380 48 L 380 155 L 110 155 Z"
        fill="url(#distantFade)"
      />
      <Path
        d="M 145 102 Q 225 58 305 84 Q 345 96 380 72 L 380 155 L 145 155 Z"
        fill={midHill}
        opacity={isDark ? 0.65 : 0.78}
      />

      {/* Foreground rolling crop field */}
      <Path
        d="M 60 155 Q 185 95 380 100 L 380 155 Z"
        fill="url(#heroFieldGrad)"
      />

      {/* Crop rows */}
      <Path
        d="M 120 155 Q 230 116 380 114"
        stroke={fieldStripe}
        strokeWidth={3}
        fill="none"
        opacity={0.7}
      />
      <Path
        d="M 165 155 Q 258 124 380 124"
        stroke={fieldStripe}
        strokeWidth={3.5}
        fill="none"
        opacity={0.75}
      />
      <Path
        d="M 215 155 Q 286 134 380 135"
        stroke={fieldStripe}
        strokeWidth={4}
        fill="none"
        opacity={0.8}
      />
      <Path
        d="M 270 155 Q 318 144 380 146"
        stroke={fieldStripe}
        strokeWidth={4}
        fill="none"
        opacity={0.85}
      />

      {/* Leafy Tree on right */}
      <Path
        d="M 334 114 L 339 74 L 346 74 L 349 114 Z"
        fill={trunkColor}
      />
      <Path
        d="M 340 90 L 328 79"
        stroke={trunkColor}
        strokeWidth={3}
        strokeLinecap="round"
      />
      <Circle cx={332} cy={62} r={20} fill={treeCanopyBack} />
      <Circle cx={354} cy={60} r={19} fill={treeCanopyBack} />
      <Circle cx={343} cy={46} r={21} fill={treeCanopyFront} />
      <Circle cx={327} cy={52} r={14} fill={treeCanopyFront} />
      <Circle cx={357} cy={53} r={14} fill={treeCanopyFront} />

      {/* Green Tractor on rolling ridge */}
      <Ellipse cx={268} cy={112} rx={22} ry={4} fill={isDark ? '#0B2413' : '#359348'} opacity={0.45} />
      {/* Cab + Hood */}
      <Rect x={250} y={89} width={16} height={15} rx={3} fill={tractorRoof} />
      <Rect x={253} y={91} width={10} height={8} rx={1.5} fill={isDark ? '#86EFAC' : '#DCFCE7'} />
      <Rect x={265} y={95} width={18} height={10} rx={2.5} fill={tractorBody} />
      {/* Exhaust pipe */}
      <Rect x={277} y={87} width={2.5} height={9} rx={1} fill={tireColor} />
      {/* Rear large wheel */}
      <Circle cx={256} cy={106} r={8.5} fill={tireColor} />
      <Circle cx={256} cy={106} r={4} fill="#D1D5DB" />
      {/* Front small wheel */}
      <Circle cx={279} cy={108} r={5.5} fill={tireColor} />
      <Circle cx={279} cy={108} r={2.5} fill="#D1D5DB" />
    </Svg>
  );
}
