'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import styles from './Community.module.css';

interface CommunityItem {
  id: number;
  title: string;
  description: string;
  image: string;
}

export default function Community({ items }: { items: CommunityItem[] }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState('');

  const openLightbox = (image: string) => {
    setCurrentImage(image);
    setLightboxOpen(true);
  };

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
    setCurrentImage('');
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, closeLightbox]);

  return (
    <section className={styles.community} id="community" aria-label="Community work">
      <div className={styles.container}>
        <h2 className="section-title">Community Work</h2>

        <div className={styles.grid} role="list">
          {items.map((item) => (
            <div
              key={item.id}
              className={styles.card}
              role="button"
              tabIndex={0}
              aria-label={`View larger image: ${item.title}`}
              onClick={() => openLightbox(item.image)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openLightbox(item.image);
                }
              }}
            >
              <div className={styles.imageWrapper}>
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className={styles.image}
                />
              </div>
              <div className={styles.content}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {lightboxOpen && (
          <div
            className={styles.lightbox}
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label="Image lightbox"
          >
            <button className={styles.closeBtn} onClick={closeLightbox} aria-label="Close lightbox">
              <span aria-hidden="true">&times;</span>
              <span className="sr-only">Close</span>
            </button>
            <Image
              src={currentImage}
              alt="Enlarged community work image"
              width={1200}
              height={800}
              className={styles.lightboxImage}
            />
          </div>
        )}
      </div>
    </section>
  );
}
