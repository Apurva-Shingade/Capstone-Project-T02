import React from 'react';
import Svg, { Path } from 'react-native-svg';

interface GoogleGlyphProps {
  size?: number;
}

export function GoogleGlyph({ size = 18 }: GoogleGlyphProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M21.805 12.23c0-.72-.065-1.41-.185-2.07H12v3.92h5.49a4.69 4.69 0 0 1-2.035 3.08v2.56h3.295c1.925-1.77 3.055-4.38 3.055-7.49Z"
        fill="#4285F4"
      />
      <Path
        d="M12 22c2.755 0 5.065-.91 6.75-2.48l-3.295-2.56c-.915.61-2.08.97-3.455.97-2.655 0-4.905-1.79-5.71-4.2H2.89v2.64A10 10 0 0 0 12 22Z"
        fill="#34A853"
      />
      <Path
        d="M6.29 13.73A5.99 5.99 0 0 1 5.97 12c0-.6.11-1.18.32-1.73V7.63H2.89A10 10 0 0 0 2 12c0 1.61.385 3.14 1.09 4.37l3.2-2.64Z"
        fill="#FBBC05"
      />
      <Path
        d="M12 6.07c1.495 0 2.84.515 3.9 1.525l2.925-2.925C17.06 3.03 14.75 2 12 2A10 10 0 0 0 2.89 7.63l3.4 2.64C7.095 7.86 9.345 6.07 12 6.07Z"
        fill="#EA4335"
      />
    </Svg>
  );
}
