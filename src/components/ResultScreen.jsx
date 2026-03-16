const ResultScreen = ({ likedCats, onRestart }) => {
  const count = likedCats.length;

  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-12 text-slate-900">
      <div className="text-center mb-10 w-full max-w-2xl px-4">
        <h1 className="text-5xl font-extrabold mb-4 text-slate-800 tracking-tight drop-shadow-sm">
          All Done!
        </h1>
        <p className="text-2xl text-slate-700/90 font-bold drop-shadow-sm">
          You found {count} {count === 1 ? 'cat' : 'cats'} you really like.
        </p>
      </div>

      {count > 0 ? (
        <div className="w-full max-w-2xl px-4 mb-12">
          <h2 className="text-slate-700/80 text-sm font-bold uppercase tracking-widest mb-6 text-center drop-shadow-sm">
            Your Favourite Kitties
          </h2>
          <div className="liked-grid">
            {likedCats.map((cat) => (
              <div
                key={cat.id}
                className="polaroid-mini flex flex-col bg-white shadow-md border border-gray-200 p-2 pb-8 cursor-pointer relative"
              >
                <div className="w-full aspect-square bg-slate-100 overflow-hidden border border-gray-300">
                  <img
                    src={cat.url}
                    alt={`Liked cat ${cat.id}`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="absolute bottom-0 w-full left-0 flex justify-center items-center h-8 pointer-events-none">
                  <span className="font-handwriting text-xl text-slate-800 rotate-[-1deg] overflow-hidden whitespace-nowrap px-1">
                    Purrfect
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-white/40 backdrop-blur-md border border-white/50 rounded-3xl p-10 text-center mb-12 max-w-sm shadow-xl w-full mx-4">
          <div className="text-6xl mb-5 drop-shadow-md">😿</div>
          <p className="text-slate-800 text-xl font-bold">
            No cats liked this time. They're waiting for you!
          </p>
        </div>
      )}

      {/* Restart button */}
      <button
        onClick={onRestart}
        className="w-max whitespace-nowrap px-10 py-20 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 transition-all text-white font-extrabold text-xl shadow-lg hover:shadow-2xl hover:-translate-y-1 cursor-pointer inline-flex items-center justify-center gap-3"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
        Try Again
      </button>
    </div>
  );
};

export default ResultScreen;
