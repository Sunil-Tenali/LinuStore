'use client';

import { useEffect, useRef, useState } from "react";

/**
 * Banner component that loads a low-res image initially and swaps to high-res when loaded
 * Improves perceived performance by showing content quickly with progressive enhancement
 */
export default function ImageBanner() {
  // Track if the medium-res image has finished loading
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef();

  useEffect(() => {
    // If image is already cached, set loaded state immediately
    if (imgRef.current.complete) {
      setIsLoaded(true);
    }
  }, []);

  return (
    <div className="banner-images">
      {/* Low-res placeholder - shown immediately */}
      <img className="low-res" src="/low_res/banner.jpeg" alt="banner-low-res" />

      {/* Medium-res image - fades in when loaded */}
      <img
        ref={imgRef}
        className="med-res"
        src="/med_res/banner.png"
        alt="banner-medium-res"
        style={{ opacity: isLoaded ? 1 : 0 }}
        onLoad={() => setIsLoaded(true)}
      />

      {/* Call-to-action buttons overlay */}
      <div className="cta-btns-container">
        <div>
          <div>
            <h3>Welcome to</h3>
            <h1>LinuStore</h1>
          </div>
          <div>
            <button>Shop Stickers</button>
            <button>Shop Planner</button>
          </div>
        </div>
      </div>
    </div>
  );
}