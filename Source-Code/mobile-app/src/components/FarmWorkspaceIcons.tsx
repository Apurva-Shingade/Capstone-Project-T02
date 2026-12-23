import React from 'react';
import Svg, { Circle, Path, Rect, Text as SvgText } from 'react-native-svg';

export function AiChipGlyph({ color = '#16A34A', size = 44 }: { color?: string; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      {/* Circuit pins top & bottom */}
      <Path d="M18 4V11 M24 4V11 M30 4V11" stroke={color} strokeWidth={2} strokeLinecap="round" />
      <Path d="M18 37V44 M24 37V44 M30 37V44" stroke={color} strokeWidth={2} strokeLinecap="round" />
      {/* Circuit pins left & right */}
      <Path d="M4 18H11 M4 24H11 M4 30H11" stroke={color} strokeWidth={2} strokeLinecap="round" />
      <Path d="M37 18H44 M37 24H44 M37 30H44" stroke={color} strokeWidth={2} strokeLinecap="round" />
      {/* Corner pin dots */}
      <Circle cx={18} cy={4} r={1.8} fill={color} />
      <Circle cx={30} cy={4} r={1.8} fill={color} />
      <Circle cx={18} cy={44} r={1.8} fill={color} />
      <Circle cx={30} cy={44} r={1.8} fill={color} />
      <Circle cx={4} cy={18} r={1.8} fill={color} />
      <Circle cx={4} cy={30} r={1.8} fill={color} />
      <Circle cx={44} cy={18} r={1.8} fill={color} />
      <Circle cx={44} cy={30} r={1.8} fill={color} />
      {/* Core AI chip */}
      <Rect
        x={11}
        y={11}
        width={26}
        height={26}
        rx={6}
        stroke={color}
        strokeWidth={2.2}
        fill="none"
      />
      <SvgText
        x={24}
        y={28.5}
        textAnchor="middle"
        fontSize={12.5}
        fontWeight="800"
        fill={color}>
        AI
      </SvgText>
    </Svg>
  );
}

export function SprinklerGlyph({ color = '#16A34A', size = 24 }: { color?: string; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Water spray droplets */}
      <Path
        d="M12 3V5 M7.5 4.8L9 6.5 M16.5 4.8L15 6.5 M4.5 8.2L6.8 9 M19.5 8.2L17.2 9"
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
      {/* Sprinkler dome & base */}
      <Path
        d="M8.5 13C8.5 10.8 10 9.5 12 9.5C14 9.5 15.5 10.8 15.5 13H8.5Z"
        fill={color}
      />
      <Rect x={10.2} y={13} width={3.6} height={6} rx={1} fill={color} />
      <Path d="M6 19.5H18" stroke={color} strokeWidth={2.2} strokeLinecap="round" />
    </Svg>
  );
}

export function DirectPipeGlyph({ color = '#4B5563', size = 24 }: { color?: string; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M4 16V11C4 8.8 5.8 7 8 7H16C18.2 7 20 8.8 20 11V16"
        stroke={color}
        strokeWidth={2.6}
        strokeLinecap="round"
      />
      <Rect x={2} y={15} width={4} height={4} rx={1} fill={color} />
      <Rect x={18} y={15} width={4} height={4} rx={1} fill={color} />
      <Rect x={10} y={5} width={4} height={4} rx={1} fill={color} />
    </Svg>
  );
}
