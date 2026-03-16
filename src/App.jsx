import { useState, useEffect, useCallback } from 'react';
import SwipeDeck from './components/SwipeDeck';
import ResultScreen from './components/ResultScreen';

// ── Config ──────────────────────────────────────────────
const CAT_COUNT = 15;
// Fetch extra to account for any GIFs we filter out afterwards
const API_URL = `https://cataas.com/api/cats?limit=${CAT_COUNT}`;

// Builds a direct image URL from a cat ID
const catImageUrl = (id) => `https://cataas.com/cat/${id}`;

const App = () => {
  // ── State ─────────────────────────────────────────────
  const [cats, setCats] = useState([]);         // Full ordered list
  const [likedCats, setLikedCats] = useState([]); // Cats swiped right
  const [currentIndex, setCurrentIndex] = useState(-1); // Index of top card
  const [isFinished, setIsFinished] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ── Fetch cats on mount ───────────────────────────────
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

        // 🚀 Preload images for instantaneous loading when swiping
        catList.forEach((cat) => {
          const img = new Image();
          img.src = cat.url;
        });

        setCats(catList);
        // Top card = last index (so cards are rendered bottom-up)
        setCurrentIndex(catList.length - 1);
      } catch (err) {
        setError(err.message || 'Failed to load cats. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchCats();
  }, []);

  // ── Handle a swipe ──────────────────────────────────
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

  // ── Restart the game ────────────────────────────────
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
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-slate-50 text-slate-800">
        <div className="text-4xl animate-bounce">🐾</div>
        <p className="text-lg font-medium text-slate-600">Finding cute cats…</p>
      </div>
    );
  }

  // ── Render: Error ────────────────────────────────────
  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-slate-50 text-slate-800 px-6 p-4">
        <div className="text-4xl mb-2">😿</div>
        <p className="text-center text-lg">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="w-fit whitespace-nowrap px-6 py-2 bg-slate-800 hover:bg-slate-700 transition-colors text-white rounded-full font-medium shadow-sm cursor-pointer mt-2"
        >
          Try Again
        </button>
      </div>
    );
  }

  // ── Render: Results ──────────────────────────────────
  if (isFinished) {
    return <ResultScreen likedCats={likedCats} onRestart={handleRestart} />;
  }

  // ── Render: Main Swipe UI ────────────────────────────
  return (
    <div className="min-h-screen flex flex-col items-center justify-start px-4 pt-10 pb-6 bg-slate-50 text-slate-900">
      {/* ── App header ─────────────────────────────────── */}
      <header className="text-center mb-8">
        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight flex items-center justify-center gap-2">
          <span>🐾</span> Paws &amp; Preferences
        </h1>
        <p className="text-slate-500 text-sm mt-2 font-medium">Swipe right to like, left to skip</p>
      </header>

      {/* ── Swipe Deck ─────────────────────────────────── */}
      <main className="flex-1 flex flex-col items-center justify-start w-full max-w-lg mx-auto">
        {currentIndex >= 0 ? (
          <SwipeDeck
            cats={cats}
            currentIndex={currentIndex}
            onSwipe={handleSwipe}
          />
        ) : (
          <div className="text-slate-500 text-lg mt-32 font-medium">Tallying results…</div>
        )}
      </main>
    </div>
  );
};

export default App;
