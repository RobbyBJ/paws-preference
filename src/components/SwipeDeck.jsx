import { useRef, useState, useCallback } from 'react';
import TinderCard from 'react-tinder-card';
import CatCard from './CatCard';

const SwipeDeck = ({ cats, currentIndex, onSwipe }) => {
  const [swipeDir, setSwipeDir] = useState(null);
  const cardRefs = useRef([]);

  if (cardRefs.current.length !== cats.length) {
    cardRefs.current = cats.map(() => ({ current: null }));
  }

  const handleSwipe = useCallback(
    (direction, cat) => {
      if (direction === 'left' || direction === 'right') {
        onSwipe(direction, cat);
      }
      setSwipeDir(null);
    },
    [onSwipe]
  );

  const triggerSwipe = useCallback(async (direction) => {
    if (currentIndex < 0 || currentIndex >= cats.length) return;
    const ref = cardRefs.current[currentIndex];
    if (ref && ref.current && ref.current.swipe) {
      await ref.current.swipe(direction);
    }
  }, [currentIndex, cats.length]);

  const total = cats.length;
  const swiped = total - 1 - currentIndex;
  const progressPct = total > 0 ? (swiped / total) * 100 : 0;

  return (
    <div className="flex flex-col items-center gap-6 w-full">
      {/* ── Progress indicator ────────────────────────── */}
      <div className="w-full max-w-sm px-4">
        <div className="flex justify-between text-slate-700 text-sm mb-2 font-bold uppercase tracking-wide drop-shadow-sm">
          <span>{Math.min(swiped + 1, total)} of {total}</span>
          <span>{swiped} swiped</span>
        </div>
        <div className="progress-bar-track">
          <div className="progress-bar-fill" style={{ width: `${progressPct}%` }} />
        </div>
      </div>

      {/* ── Card stack ───────────────────────────────── */}
      <div className="card-stack">
        {cats.map((cat, index) => {
          const isTop = index === currentIndex;
          const isVisible = index <= currentIndex && index >= currentIndex - 2;

          if (!isVisible) return null;

          const depth = currentIndex - index;
          const scale = 1 - depth * 0.05;
          const translateY = depth * 12;
          
          // Generate a consistent pseudo-random rotation per card based on its ID so it doesn't flicker on re-renders
          const seed = cat.id ? cat.id.charCodeAt(0) : index;
          const rotation = isTop ? 0 : (seed % 7) - 3; // -3 to +3 degrees

          return (
            <TinderCard
              key={cat.id}
              ref={(el) => {
                cardRefs.current[index] = { current: el };
              }}
              className="swipe-card"
              onSwipe={(dir) => handleSwipe(dir, cat)}
              onCardLeftScreen={() => {}}
              onSwipeRequirementFulfilled={(dir) => setSwipeDir(dir)}
              onSwipeRequirementUnfulfilled={() => setSwipeDir(null)}
              preventSwipe={isTop ? ['up', 'down'] : ['up', 'down', 'left', 'right']}
              swipeRequirementType="position"
              swipeThreshold={80}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  transform: `scale(${scale}) translateY(${translateY}px) rotate(${rotation}deg)`,
                  transition: 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                  transformOrigin: 'bottom center',
                  zIndex: isTop ? 10 : 1,
                }}
              >
                <CatCard cat={cat} isTop={isTop} swipeDir={isTop ? swipeDir : null} />
              </div>
            </TinderCard>
          );
        })}
      </div>

      {/* ── Action buttons ───────────────────────────── */}
      <div className="flex justify-center gap-8 mt-4">
        <button
          className="btn-action btn-dislike"
          onClick={() => triggerSwipe('left')}
          title="Nope"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
        <button
          className="btn-action btn-like"
          onClick={() => triggerSwipe('right')}
          title="Like"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
        </button>
      </div>
    </div>
  );
};

export default SwipeDeck;
