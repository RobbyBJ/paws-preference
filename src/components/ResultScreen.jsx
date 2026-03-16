const ResultScreen = ({ likedCats, onRestart }) => {
  const count = likedCats.length;

  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-12 bg-slate-50 text-slate-900">
      {/* ── Header ──────────────────────────────────────── */}
      <div className="text-center mb-10 w-full max-w-2xl px-4">
        <h1 className="text-4xl font-extrabold mb-3 text-slate-800 tracking-tight">
          All Done!
        </h1>
        <p className="text-xl text-slate-600 font-medium">
          You found {count} {count === 1 ? 'cat' : 'cats'} you really like.
        </p>
      </div>

      {/* ── Liked cats grid ────────────────────────────── */}
      {count > 0 ? (
        <div className="w-full max-w-2xl px-4 mb-12">
          <h2 className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-6 text-center">
            Your Favourite Kitties
          </h2>
          <div className="liked-grid">
            {likedCats.map((cat) => (
              <div
                key={cat.id}
                className="aspect-square rounded-xl border border-slate-200 overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow"
              >
                <img
                  src={cat.url}
                  alt={`Liked cat ${cat.id}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center mb-12 max-w-sm shadow-sm w-full mx-4">
          <div className="text-5xl mb-4">😿</div>
          <p className="text-slate-700 text-lg font-medium">
            No cats liked this time. They're waiting for you!
          </p>
        </div>
      )}

      {/* ── Restart button ──────────────────────────────── */}
      <button
        onClick={onRestart}
        className="w-fit whitespace-nowrap px-10 py-2 rounded-full bg-blue-600 hover:bg-blue-700 transition-colors text-white font-bold text-lg shadow-md hover:shadow-lg cursor-pointer inline-flex items-center justify-center gap-2"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
        Try Again
      </button>
    </div>
  );
};

export default ResultScreen;
