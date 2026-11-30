'use client';

import { useState } from 'react';
import { ART_PIECES, JAIPUR_PHOTOS } from '@/data/portfolio';

export default function ArchiveSection() {
  const [archiveTab, setArchiveTab] = useState<'art' | 'photo'>('art');

  return (
    <section
      className="archive"
      id="archive"
      aria-labelledby="arch-h"
      hidden
    >
      <div className="ain">
        <p className="lbl">
          <span className="chap">Off the river</span>Archive
        </p>
        <h1 className="serif" id="arch-h">
          Things I make for myself.
        </h1>
        <p className="aintro">
          Painting and photography. Not case studies, but where most of the art
          on this site started.
        </p>
        <div className="tabs" role="tablist" aria-label="Archive">
          <button
            role="tab"
            id="tab-art"
            aria-selected={archiveTab === 'art'}
            aria-controls="pan-art"
            onClick={() => setArchiveTab('art')}
          >
            Art
          </button>
          <button
            role="tab"
            id="tab-photo"
            aria-selected={archiveTab === 'photo'}
            aria-controls="pan-photo"
            onClick={() => setArchiveTab('photo')}
          >
            Photography
          </button>
        </div>
        <div
          id="pan-art"
          role="tabpanel"
          aria-labelledby="tab-art"
          hidden={archiveTab !== 'art'}
        >
          <div className="wall">
            {ART_PIECES.map((art) => (
              <figure key={art.src} className="pc">
                <img src={art.src} alt={art.alt} loading="lazy" />
                <figcaption>
                  <b>{art.title}</b>
                  {art.caption}
                </figcaption>
              </figure>
            ))}
          </div>
          <a
            className="igl big"
            href="https://www.instagram.com/euphoricsandy/"
            target="_blank"
            rel="noopener"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle
                cx="17.5"
                cy="6.5"
                r="1"
                fill="currentColor"
                stroke="none"
              />
            </svg>
            <span>More on @euphoricsandy</span>
          </a>
        </div>
        <div
          id="pan-photo"
          role="tabpanel"
          aria-labelledby="tab-photo"
          hidden={archiveTab !== 'photo'}
        >
          <p className="series">
            <b className="serif">Jaipur, Rajasthan</b> October 2024 · from a
            photography course on light, texture, pattern and framing.
          </p>
          <div className="wall pw">
            {JAIPUR_PHOTOS.map((photo) => (
              <figure key={photo.src} className="pc">
                <img
                  src={photo.src}
                  alt={`${photo.title}, Jaipur, photograph by Sananda`}
                  loading="lazy"
                />
                <figcaption>
                  <b>{photo.title}</b>
                </figcaption>
              </figure>
            ))}
          </div>
          <a
            className="igl big"
            href="https://www.instagram.com/segmentedframes/"
            target="_blank"
            rel="noopener"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle
                cx="17.5"
                cy="6.5"
                r="1"
                fill="currentColor"
                stroke="none"
              />
            </svg>
            <span>More on @segmentedframes</span>
          </a>
        </div>
        <p className="back">
          <a href="#top" className="js-home">
            &larr; Back to the river
          </a>
        </p>
      </div>
    </section>
  );
}
