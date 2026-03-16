import { useState, useEffect, useCallback } from 'react';
import SwipeDeck from './components/SwipeDeck';
import ResultScreen from './components/ResultScreen';

// ── Config ──────────────────────────────────────────────
const CAT_COUNT = 15;
const API_URL = `https://cataas.com/api/cats?limit=${CAT_COUNT}`;

// Builds a direct image URL from a cat ID
const catImageUrl = (id) => `https://cataas.com/cat/${id}`;

const App = () => {
  const [cats, setCats] = useState([]);         // Full ordered list
  const [likedCats, setLikedCats] = useState([]); // Cats swiped right
  const [currentIndex, setCurrentIndex] = useState(-1); // Index of top card
  const [isFinished, setIsFinished] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ── Fetch cats on mount
  useEffect(() => {
    const fetchCats = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(API_URL);
        if (!res.ok) throw new Error(`API error: ${res.status}`);

        const data = await res.json();

        // Build cat objects with id + image URL
        const catList = data
          .filter((c) => c.id && c.mimetype !== 'image/gif')  // safety: skip any without an id, and exclude GIFs
          .slice(0, CAT_COUNT)
          .map((c) => ({ id: c.id, url: catImageUrl(c.id) }));

        catList.forEach((cat) => {
          const img = new Image();
          img.src = cat.url;
        });

        setCats(catList);
        setCurrentIndex(catList.length - 1);
      } catch (err) {
        setError(err.message || 'Failed to load cats. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchCats();
  }, []);

  //Handle a swipe 
  const handleSwipe = useCallback(
    (direction, cat) => {
      // Add to liked list if swiped right
      if (direction === 'right') {
        setLikedCats((prev) => [...prev, cat]);
      }

      setCurrentIndex((prev) => {
        const next = prev - 1;
        if (next < 0) {
          // All cards swiped — show results after animation settles
          setTimeout(() => setIsFinished(true), 400);
        }
        return next;
      });
    },
    []
  );

  // Restart logic
  const handleRestart = useCallback(() => {
    setIsFinished(false);
    setLikedCats([]);

    // Shuffle cat order so it feels fresh on restart
    const shuffled = [...cats].sort(() => Math.random() - 0.5);
    setCats(shuffled);
    setCurrentIndex(shuffled.length - 1);
  }, [cats]);

  // ── Render: Loading ─────────────────────────────────
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-slate-800">
        <div className="text-5xl animate-bounce drop-shadow-md">🐾</div>
        <p className="text-xl font-bold text-slate-700/80 tracking-wide drop-shadow-sm">Finding cute cats…</p>
      </div>
    );
  }

  // ── Render: Error ────────────────────────────────────
  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-slate-800 px-6 p-4">
        <div className="bg-white/40 backdrop-blur-md border border-white/50 p-8 rounded-3xl shadow-xl flex flex-col items-center max-w-sm text-center">
          <div className="text-5xl mb-3 drop-shadow-md">😿</div>
          <p className="text-lg font-medium text-slate-700 mb-6">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="w-max whitespace-nowrap px-8 py-3 bg-gradient-to-r from-slate-700 to-slate-800 hover:from-slate-800 hover:to-slate-900 transition-all text-white rounded-full font-bold shadow-lg hover:shadow-xl hover:-translate-y-0.5 inline-flex items-center justify-center"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // ── Render: Results ──────────────────────────────────
  if (isFinished) {
    return <ResultScreen likedCats={likedCats} onRestart={handleRestart} />;
  }

  // ── Render: Main Swipe UI ────────────────────────────
  return (
    <div className="min-h-screen flex flex-col items-center justify-start px-4 pt-10 pb-6 text-slate-900">
      {/* App header */}
      <header className="text-center mb-8">
        <h1 className="text-4xl font-extrabold text-slate-800 tracking-tight flex items-center justify-center gap-3 drop-shadow-sm">
          <span>🐾</span> Paws &amp; Preferences
        </h1>
        <p className="text-slate-600/90 text-sm mt-3 font-semibold uppercase tracking-widest drop-shadow-sm">Swipe right to like, left to skip</p>
      </header>

      {/* Swipe Deck */}
      <main className="flex-1 flex flex-col items-center justify-start w-full max-w-lg mx-auto">
        {currentIndex >= 0 ? (
          <SwipeDeck
            cats={cats}
            currentIndex={currentIndex}
            onSwipe={handleSwipe}
          />
        ) : (
          <div className="text-slate-600/80 text-xl font-bold mt-32 drop-shadow-sm animate-pulse">Tallying results…</div>
        )}
      </main>
    </div>
  );
};

export default App;
