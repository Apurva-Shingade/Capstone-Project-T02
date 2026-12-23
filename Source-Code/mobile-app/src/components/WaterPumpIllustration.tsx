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

interface WaterPumpIllustrationProps {
  active?: boolean;
  isDark?: boolean;
}

export function WaterPumpIllustration({
  active = true,
  isDark = false,
}: WaterPumpIllustrationProps) {
  const motorMain = active ? '#2563EB' : '#64748B';
  const motorDark = active ? '#1D4ED8' : '#475569';
  const motorLight = active ? '#60A5FA' : '#94A3B8';
  const pipeColor = active ? '#3B82F6' : '#64748B';
  const grassBack = isDark ? '#166534' : '#4ADE80';
  const grassFront = isDark ? '#15803D' : '#22C55E';

  return (
    <Svg width={86} height={68} viewBox="0 0 110 86" fill="none">
      <Defs>
        <LinearGradient id="motorGrad" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={motorLight} />
          <Stop offset="0.55" stopColor={motorMain} />
          <Stop offset="1" stopColor={motorDark} />
        </LinearGradient>
      </Defs>

      {/* Soft grass mound */}
      <Ellipse cx={54} cy={74} rx={42} ry={7} fill={grassBack} opacity={0.45} />
      <Path d="M 18 74 Q 24 63 30 74 Z" fill={grassFront} />
      <Path d="M 27 74 Q 32 66 37 74 Z" fill={grassBack} />
      <Path d="M 76 74 Q 82 64 88 74 Z" fill={grassFront} />

      {/* Mounting base plate */}
      <Rect x={24} y={66} width={52} height={7} rx={2} fill={motorDark} />
      <Rect x={28} y={63} width={44} height={4} rx={1} fill="#1E293B" opacity={0.35} />

      {/* Motor body */}
      <Rect x={28} y={36} width={34} height={27} rx={6} fill="url(#motorGrad)" />
      {/* Cooling ribs */}
      <Rect x={33} y={40} width={22} height={2.4} rx={1} fill={motorDark} opacity={0.55} />
      <Rect x={33} y={45} width={22} height={2.4} rx={1} fill={motorDark} opacity={0.55} />
      <Rect x={33} y={50} width={22} height={2.4} rx={1} fill={motorDark} opacity={0.55} />
      <Rect x={33} y={55} width={22} height={2.4} rx={1} fill={motorDark} opacity={0.55} />

      {/* Top terminal box */}
      <Rect x={36} y={29} width={14} height={8} rx={2} fill={motorDark} />

      {/* Impeller volute housing */}
      <Circle cx={68} cy={49} r={14} fill={motorDark} />
      <Circle cx={68} cy={49} r={10} fill="url(#motorGrad)" />
      <Circle cx={68} cy={49} r={4} fill="#E0F2FE" opacity={0.8} />

      {/* Vertical discharge pipe + elbow */}
      <Rect x={63} y={16} width={10} height={21} rx={2} fill={pipeColor} />
      <Path
        d="M 63 20 Q 63 11 73 11 L 85 11 L 85 19 L 73 19 Q 71 19 71 21 Z"
        fill={motorLight}
      />
      <Rect x={82} y={10} width={5} height={10} rx={1.5} fill={motorDark} />

      {/* Water jet & droplets when active */}
      {active ? (
        <>
          <Path
            d="M 88 15 Q 96 15 99 24"
            stroke="#38BDF8"
            strokeWidth={3.5}
            strokeLinecap="round"
          />
          <Circle cx={94} cy={9} r={2} fill="#38BDF8" />
          <Circle cx={101} cy={14} r={2.2} fill="#7DD3FC" />
          <Circle cx={102} cy={27} r={2.5} fill="#38BDF8" />
          <Circle cx={95} cy={29} r={1.8} fill="#7DD3FC" />
        </>
      ) : null}
    </Svg>
  );
}
