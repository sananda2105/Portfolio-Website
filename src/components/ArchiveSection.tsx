'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ART_PIECES, JAIPUR_PHOTOS } from '@/data/portfolio';

interface LightboxItem {
  src: string;
  alt: string;
  title: string;
  caption?: string;
}

export default function ArchiveSection() {
  const [filter, setFilter] = useState<'all' | 'art' | 'photo'>('all');

  useEffect(() => {
    const tab = new URLSearchParams(window.location.search).get('tab');
    if (tab === 'art' || tab === 'photo') setFilter(tab);
  }, []);
  const [viewAllPhotos, setViewAllPhotos] = useState(false);
  const [lightbox, setLightbox] = useState<{
    items: LightboxItem[];
    index: number;
  } | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const stripRef = useRef<HTMLDivElement | null>(null);

  const artItems: LightboxItem[] = ART_PIECES.map((a) => ({
    src: a.src,
    alt: a.alt,
    title: a.title,
    caption: a.caption,
  }));

  const photoItems: LightboxItem[] = JAIPUR_PHOTOS.map((p) => ({
    src: p.src,
    alt: `${p.title}, Jaipur, photograph by Sananda`,
    title: p.title,
    caption: p.description,
  }));

  const openLightbox = (
    items: LightboxItem[],
    index: number,
    el: HTMLButtonElement,
  ) => {
    triggerRef.current = el;
    setLightbox({ items, index });
  };

  const closeLightbox = useCallback(() => {
    setLightbox(null);
    window.setTimeout(() => triggerRef.current?.focus(), 0);
  }, []);

  const stepLightbox = useCallback((dir: -1 | 1) => {
    setLightbox((prev) => {
      if (!prev) return null;
      const len = prev.items.length;
      return { ...prev, index: (prev.index + dir + len) % len };
    });
  }, []);

  const scrollStrip = (dir: -1 | 1) => {
    const el = stripRef.current;
    if (!el) return;
    el.scrollBy({
      left: dir * Math.max(320, el.clientWidth * 0.72),
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    if (!lightbox) return;
    closeBtnRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') stepLightbox(-1);
      else if (e.key === 'ArrowRight') stepLightbox(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox, closeLightbox, stepLightbox]);

  const activeItem = lightbox ? lightbox.items[lightbox.index] : null;

  return (
    <section className="archive" id="archive" aria-labelledby="arch-h">
      <div className="ain">
        <div className="arch-top">
          <div>
            <p className="lbl">
              <span className="chap">Off the river</span>Archive
            </p>
            <h1 className="serif" id="arch-h">
              Things I make for myself.
            </h1>
            <p className="aintro">
              Painting and photography. Not case studies, but where most of the
              art on this site started.
            </p>
          </div>
          <Link href="/" className="arch-back-top">
            &larr; Back to the river
          </Link>
        </div>

        <div className="tabs" role="tablist" aria-label="Archive filter">
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'all'}
            onClick={() => setFilter('all')}
          >
            All <span className="cnt">{ART_PIECES.length + JAIPUR_PHOTOS.length}</span>
          </button>
          <button
            type="button"
            role="tab"
            id="tab-art"
            aria-selected={filter === 'art'}
            onClick={() => setFilter('art')}
          >
            Art <span className="cnt">{ART_PIECES.length}</span>
          </button>
          <button
            type="button"
            role="tab"
            id="tab-photo"
            aria-selected={filter === 'photo'}
            onClick={() => setFilter('photo')}
          >
            Photography <span className="cnt">{JAIPUR_PHOTOS.length}</span>
          </button>
        </div>

        {(filter === 'all' || filter === 'art') && (
          <div id="pan-art" className="arch-block">
            <div className="col-head">
              <div className="col-title">
                <span className="col-num">01</span>
                <h2 className="serif">Art &amp; Studies</h2>
                <p className="col-desc">
                  Digital paintings and acrylic studies that shaped the river,
                  lotus, fish, and tiger across the site.
                </p>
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
                <span>@euphoricsandy</span>
              </a>
            </div>
            <div className="art-grid">
              {ART_PIECES.map((art, i) => (
                <figure
                  key={art.src}
                  className={`pc art-card${i < 2 ? ' feat' : ''}`}
                >
                  <button
                    type="button"
                    className="pc-btn"
                    onClick={(e) => openLightbox(artItems, i, e.currentTarget)}
                    aria-label={`View ${art.title} full size`}
                  >
                    <div className="pc-img">
                      <img src={art.src} alt={art.alt} loading="lazy" />
                      <div className="pc-hover" aria-hidden="true">
                        <p>{art.caption}</p>
                        <span>Open piece &rarr;</span>
                      </div>
                    </div>
                    <figcaption className="moment-cap">
                      <b className="serif">{art.title}</b>
                      <span className="moment-num">
                        {String(i + 1).padStart(2, '0')} / {ART_PIECES.length}
                      </span>
                    </figcaption>
                  </button>
                </figure>
              ))}
            </div>
          </div>
        )}

        {(filter === 'all' || filter === 'photo') && (
          <div id="pan-photo" className="arch-block">
            <div className="col-head">
              <div className="col-title">
                <span className="col-num">{filter === 'all' ? '02' : '01'}</span>
                <h2 className="serif">Jaipur, Rajasthan</h2>
                <p className="col-desc">
                  October 2024 · from a photography course on light, texture,
                  pattern and framing. Hover or focus any frame to read its note,
                  or click to inspect full size.
                </p>
              </div>
              <div className="col-actions">
                {!viewAllPhotos && (
                  <div className="strip-arrows" aria-label="Scroll frames">
                    <button
                      type="button"
                      onClick={() => scrollStrip(-1)}
                      aria-label="Scroll photography left"
                    >
                      &larr;
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollStrip(1)}
                      aria-label="Scroll photography right"
                    >
                      &rarr;
                    </button>
                  </div>
                )}
                <button
                  type="button"
                  className="view-all"
                  onClick={() => setViewAllPhotos((v) => !v)}
                >
                  {viewAllPhotos
                    ? 'COLLAPSE TO ROW'
                    : `VIEW ALL ${JAIPUR_PHOTOS.length}`}
                </button>
              </div>
            </div>

            <div
              ref={stripRef}
              className={viewAllPhotos ? 'photo-grid' : 'photo-strip'}
            >
              {JAIPUR_PHOTOS.map((photo, i) => (
                <figure key={photo.src} className="pc moment-card">
                  <button
                    type="button"
                    className="pc-btn"
                    onClick={(e) => openLightbox(photoItems, i, e.currentTarget)}
                    aria-label={`View ${photo.title} full size`}
                  >
                    <div className="pc-img">
                      <img
                        src={photo.src}
                        alt={`${photo.title}, Jaipur, photograph by Sananda`}
                        loading="lazy"
                      />
                      <div className="pc-hover" aria-hidden="true">
                        <p>{photo.description}</p>
                        <span>Open frame &rarr;</span>
                      </div>
                    </div>
                    <figcaption className="moment-cap">
                      <b className="serif">{photo.title}</b>
                      <span className="moment-num">
                        {String(i + 1).padStart(2, '0')} / {JAIPUR_PHOTOS.length}
                      </span>
                    </figcaption>
                  </button>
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
        )}

        <p className="back">
          <Link href="/">&larr; Back to the river</Link>
        </p>
      </div>

      {lightbox && activeItem && (
        <div
          className="lb"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
        >
          <div className="lb-bar">
            <span className="lb-count">
              {lightbox.index + 1} / {lightbox.items.length}
            </span>
            <button
              type="button"
              ref={closeBtnRef}
              className="lb-close"
              onClick={closeLightbox}
              aria-label="Close image viewer"
            >
              &times;
            </button>
          </div>
          <div className="lb-stage">
            <button
              type="button"
              className="lb-nav prev"
              onClick={() => stepLightbox(-1)}
              aria-label="Previous image"
            >
              &larr;
            </button>
            <figure className="lb-fig">
              <img src={activeItem.src} alt={activeItem.alt} />
              <figcaption>
                <b className="serif">{activeItem.title}</b>
                {activeItem.caption && <span>{activeItem.caption}</span>}
              </figcaption>
            </figure>
            <button
              type="button"
              className="lb-nav next"
              onClick={() => stepLightbox(1)}
              aria-label="Next image"
            >
              &rarr;
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
