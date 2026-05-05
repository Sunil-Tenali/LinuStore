'use client';

import { useState } from "react";
import Portal from "./portal";
import { useProducts } from "@/context/ProductContext.jsx";

/**
 * Products display component showing planner and sticker collections
 * Includes image preview modals and add-to-cart functionality
 */
export default function Products(props) {
  const { planner, stickers } = props;

  // Track which image is currently displayed in the preview modal
  const [portalImage, setPortalImage] = useState(null);

  const { handleIncrement } = useProducts();
    return (
    <>
      {/* Image preview modal */}
      {portalImage && (
        <Portal handleClosePortal={() => setPortalImage(null)}>
          <div className="portal-content">
            <img className="img-display" src={`med_res/${portalImage}.jpeg`} alt={`${portalImage}-preview`} />
          </div>
        </Portal>
      )}

      {/* Planner section */}
      <div className="section-container">
        <div className="section-header">
          <h2>Browse our collection</h2>
          <p>From organisation to accessorization</p>
        </div>
        <div className="planner-container">
          <div>
            <button onClick={() => setPortalImage('planner')} className="img-btn">
              <img src="low_res/planner.jpeg" alt="planner-preview" />
            </button>
          </div>
          <div className="planner-info">
            <p className="text-large planner-header">Medieval Dragon themed month planner</p>
            <h4>
              <span>₹</span>
              {planner.prices[0].unit_amount / 100}
            </h4>
            <p>
              Step into a realm of fantasy and organization with our <strong>Medieval Dragon Month Planner</strong>! This high-resolution PNG asset combines the fierce elegance of dragons with intricate medieval designs to create a planner that's not only functional but also a work of art. Whether you&apos;re jotting down quests, planning battles, or just scheduling your weekly grocery run, this planner is your ultimate companion.
            </p>
            <ul>
              <li>
                <strong>Epic Dragon Artwork:</strong> Stunning hand-drawn dragon motifs and medieval-inspired borders make every month feel legendary.
              </li>
              <li>
                <strong>Fully Printable:</strong> Designed at ultra-high resolution, it&apos;s perfect for printing on any size paper, from A4 to poster-sized displays.
              </li>
            </ul>
            <div className="purchase-btn">
              <button
                onClick={() => {
                  const plannerPriceId = planner.prices[0].id;
                  handleIncrement(plannerPriceId, 1, planner);
                }}
              >
                Add to cart
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tech stickers section */}
      <div className="section-container">
        <div className="sticker-header">
          <h2>Browse our Tech collection</h2>
          <p>Choose from our custom designed tech logos</p>
        </div>
        <div className="sticker-container">
          {stickers.map((sticker, stickerIndex) => {
            const stickerName = sticker.name.replaceAll(' ', '_');
            return (
              <div key={stickerIndex} className="sticker-card">
                <button onClick={() => setPortalImage(stickerName)} className="img-btn">
                  <img src={`low_res/${stickerName}.jpeg`} alt={`${stickerName}-preview`} />
                </button>
                <div className="sticker-info">
                  <p className="text-medium">{stickerName.replaceAll('_', ' ')} Sticker.png</p>
                  <p>{sticker.description}</p>
                  <h4>
                    <span>₹</span>
                    {sticker.prices[0].unit_amount / 100}
                  </h4>
                  <button
                    onClick={() => {
                      const stickerPriceId = sticker.prices[0].id;
                      handleIncrement(stickerPriceId, 1, sticker);
                    }}
                  >
                    Add to cart
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}