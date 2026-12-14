import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface QualityCareItem {
  issue: string;
  title: string;
  desc: string;
  link: string;
}

interface QualityCareCardsProps {
  items: QualityCareItem[];
}

type CarouselDirection = -1 | 1;

const AUTOPLAY_DWELL_MS = 2000;

function ArrowIcon({ direction }: { direction: CarouselDirection }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d={direction === -1 ? 'M12.5 4 6.5 10l6 6M7 10h8' : 'm7.5 4 6 6-6 6M13 10H5'}
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M6 3v14M14 3v14"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 3l12 7-12 7V3z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="currentColor"
      />
    </svg>
  );
}

export default function QualityCareCards({ items }: QualityCareCardsProps) {
  const [activeIndex, setActiveIndex] = useState(items.length > 1 ? 1 : 0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);
  const movingRef = useRef(false);
  const reduced = useReducedMotion();
  const itemCount = items.length;
  const slides = itemCount > 1 ? [items[itemCount - 1], ...items, items[0]] : items;
  const currentItemIndex = itemCount
    ? (activeIndex - 1 + itemCount) % itemCount
    : 0;

  useEffect(() => {
    const root = rootRef.current;
    if (!root || itemCount < 2) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
        if (entry.isIntersecting) {
          setIsPlaying(true);
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(root);
    return () => observer.disconnect();
  }, [itemCount]);

  const move = useCallback(
    (direction: CarouselDirection) => {
      if (itemCount < 2 || movingRef.current) return;

      if (reduced) {
        setActiveIndex((index) => {
          const nextItemIndex = (index - 1 + direction + itemCount) % itemCount;
          return nextItemIndex + 1;
        });
        return;
      }

      movingRef.current = true;
      setIsTransitioning(true);
      setActiveIndex((index) => index + direction);
    },
    [itemCount, reduced],
  );

  useEffect(() => {
    if (
      reduced ||
      !isVisible ||
      !isPlaying ||
      isHovered ||
      isFocused ||
      isTransitioning ||
      itemCount < 2
    ) {
      return;
    }

    const timeoutId = window.setTimeout(
      () => move(1),
      AUTOPLAY_DWELL_MS,
    );

    return () => window.clearTimeout(timeoutId);
  }, [
    isFocused,
    isHovered,
    isPlaying,
    isTransitioning,
    isVisible,
    itemCount,
    move,
    reduced,
  ]);

  const handleTransitionEnd = () => {
    if (activeIndex === 0 || activeIndex === itemCount + 1) {
      setIsTransitioning(false);
      setActiveIndex(activeIndex === 0 ? itemCount : 1);
      window.requestAnimationFrame(() => {
        movingRef.current = false;
      });
      return;
    }

    movingRef.current = false;
    setIsTransitioning(false);
  };

  if (itemCount === 0) return null;

  return (
    <div
      ref={rootRef}
      className="qc-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="The gaps we close"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsFocused(false);
        }
      }}
    >
      <div className="qc-viewport" aria-live="off">
        <div
          className={`qc-track${isTransitioning ? ' qc-track--transitioning' : ''}`}
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          onTransitionEnd={handleTransitionEnd}
        >
          {slides.map((item, slideIndex) => {
            const isActive = slideIndex === activeIndex;
            const displayedNumber =
              itemCount === 1
                ? 1
                : ((slideIndex - 1 + itemCount) % itemCount) + 1;

            return (
              <div
                className="qc-slide"
                key={`${item.title}-${slideIndex}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`${displayedNumber} of ${itemCount}: ${item.title}`}
                aria-hidden={!isActive}
              >
                <article className="qc-card">
                  <div className="qc-card-heading">
                    <span className="qc-card-num" aria-hidden="true">
                      {String(displayedNumber).padStart(2, '0')}
                    </span>
                    <div>
                      <p className="qc-card-issue">&ldquo;{item.issue}&rdquo;</p>
                      <h3 className="qc-card-title">{item.title}</h3>
                    </div>
                  </div>

                  <div className="qc-card-content">
                    <p className="qc-card-desc">{item.desc}</p>
                    <a
                      href={item.link}
                      className="qc-card-link"
                      aria-label={`Learn more: ${item.title}`}
                      data-astro-prefetch="viewport"
                      tabIndex={isActive ? 0 : -1}
                    >
                      Learn more
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M3 8h10M9 4l4 4-4 4"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </a>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>

      <div className="qc-carousel-footer">
        <div className="qc-carousel-count" aria-label={`Card ${currentItemIndex + 1} of ${itemCount}`}>
          <span aria-hidden="true">{String(currentItemIndex + 1).padStart(2, '0')}</span>
          <span className="qc-carousel-count-divider" aria-hidden="true" />
          <span aria-hidden="true">{String(itemCount).padStart(2, '0')}</span>
        </div>

        <div className="qc-carousel-controls">
          <button
            type="button"
            className="qc-carousel-button"
            aria-label={isPlaying ? 'Pause autoplay' : 'Resume autoplay'}
            disabled={itemCount < 2}
            onClick={() => setIsPlaying(!isPlaying)}
          >
            {isPlaying ? <PauseIcon /> : <PlayIcon />}
          </button>
          <button
            type="button"
            className="qc-carousel-button"
            aria-label="Show previous gap"
            disabled={itemCount < 2 || isTransitioning}
            onClick={() => move(-1)}
          >
            <ArrowIcon direction={-1} />
          </button>
          <button
            type="button"
            className="qc-carousel-button"
            aria-label="Show next gap"
            disabled={itemCount < 2 || isTransitioning}
            onClick={() => move(1)}
          >
            <ArrowIcon direction={1} />
          </button>
        </div>
      </div>
    </div>
  );
}
