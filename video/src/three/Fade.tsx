import React, {createContext, useContext} from 'react';
import type {ReactNode} from 'react';

const FadeContext = createContext(1);

export const useFade = () => useContext(FadeContext);

/**
 * Opacity for 3D content.
 *
 * A CSS `opacity` below 1 is a grouping property: on an element that also
 * carries `transform-style: preserve-3d` it forces the style back to `flat`,
 * which collapses a whole model into a single 2D card for as long as it is
 * fading. So groups never set opacity themselves — they publish a multiplier
 * here and `Box` applies it on each individual face, which is a leaf and safe
 * to make translucent.
 */
export const Fade: React.FC<{value: number; children?: ReactNode}> = ({value, children}) => {
  const inherited = useContext(FadeContext);
  const combined = inherited * value;
  if (combined === 1) return <>{children}</>;
  return <FadeContext.Provider value={combined}>{children}</FadeContext.Provider>;
};
