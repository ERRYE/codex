export default function StarCounter({ stars }) {
  return (
    <div className="flex items-center justify-center gap-2 rounded-full bg-yellow-100 px-6 py-3 text-2xl font-bold text-yellow-600 shadow">
      <span className="bounce-star">⭐</span>
      <span>{stars}</span>
    </div>
  );
}
