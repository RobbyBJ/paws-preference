const CatCard = ({ cat, isTop, swipeDir }) => {
  return (
    <div className="relative w-full h-full bg-white shadow-2xl border border-gray-200 select-none p-4 pb-16 flex flex-col justify-start rotate-[random]">
      {/* Polaroid Image Area */}
      <div className="w-full bg-slate-100 overflow-hidden border border-gray-300" style={{ height: 'calc(100% - 10px)' }}>
        <img
          src={cat.url}
          alt={`Cat ${cat.id}`}
          className="w-full h-full object-cover pointer-events-none"
          draggable={false}
        />
      </div>

      {/* Polaroid Caption Area */}
      <div className="absolute bottom-1 w-full left-0 flex justify-center items-center h-14 pointer-events-none">
        <span className="font-handwriting text-3xl text-slate-800 rotate-[-2deg]">
          Such a cutie!
        </span>
      </div>

      {/* LIKE stamp */}
      {swipeDir === 'right' && isTop && (
        <div className="absolute top-1/3 right-8 text-green-500 border-4 border-green-500 font-black text-4xl px-4 py-2 bg-white/40 rounded-lg shadow-sm rotate-[15deg] uppercase tracking-wider backdrop-blur-sm z-20">
          LIKE
        </div>
      )}

      {/* NOPE stamp */}
      {swipeDir === 'left' && isTop && (
        <div className="absolute top-1/3 left-8 text-red-500 border-4 border-red-500 font-black text-4xl px-4 py-2 bg-white/40 rounded-lg shadow-sm rotate-[-15deg] uppercase tracking-wider backdrop-blur-sm z-20">
          NOPE
        </div>
      )}
    </div>
  );
};

export default CatCard;
