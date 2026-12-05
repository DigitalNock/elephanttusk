'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { gsap, prefersReducedMotion } from '@/lib/gsap';

/* Realistic elephant photo (transparent PNG) standing in the forest.
   GSAP adds gentle life: slow breathing and a slight weight shift.
   Put the image at public/images/elephant-standing.png */

export const ELEPHANT_SRC = '/images/elephant-standing.png';

const StandingElephant = forwardRef(function StandingElephant(_, ref) {
  const boxRef = useRef(null);
  useImperativeHandle(ref, () => boxRef.current);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      // breathing: chest rises a little
      gsap.to('.rele-img', { scaleY: 1.012, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1 });
      // weight shift from one side to the other, pivoting at the feet
      gsap.to('.rele-sway', { rotation: 0.8, duration: 3.4, ease: 'sine.inOut', yoyo: true, repeat: -1 });
    }, boxRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="rele rele--static" ref={boxRef} aria-hidden="true">
      <span className="rele-shadow" />
      <div className="rele-sway">
        <div className="rele-flip">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="rele-img"
          src={ELEPHANT_SRC}
          alt=""
          draggable={false}
          onError={() =>
            console.warn(`[StandingElephant] ${ELEPHANT_SRC} not found - add the transparent PNG to public/images/`)
          }
        />
        </div>
      </div>
    </div>
  );
});

export default StandingElephant;
