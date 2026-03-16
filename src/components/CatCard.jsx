const CatCard = ({ cat, isTop, swipeDir }) => {
  return (
    <div className="relative w-full h-full rounded-2xl overflow-hidden bg-white shadow-xl border border-slate-200 select-none">
      <img
        src={cat.url}
        alt={`Cat ${cat.id}`}
        className="w-full h-full object-cover pointer-events-none"
        draggable={false}
      />

      {/* LIKE stamp */}
      {swipeDir === 'right' && isTop && (
        <div className="absolute top-8 right-6 text-green-500 border-4 border-green-500 font-black text-3xl px-3 py-1 bg-white/90 rounded-lg shadow-sm rotate-12 uppercase tracking-wider backdrop-blur-sm">
          LIKE
        </div>
      )}

      {/* NOPE stamp */}
      {swipeDir === 'left' && isTop && (
        <div className="absolute top-8 left-6 text-red-500 border-4 border-red-500 font-black text-3xl px-3 py-1 bg-white/90 rounded-lg shadow-sm -rotate-12 uppercase tracking-wider backdrop-blur-sm">
          NOPE
        </div>
      )}
    </div>
  );
};

export default CatCard;
