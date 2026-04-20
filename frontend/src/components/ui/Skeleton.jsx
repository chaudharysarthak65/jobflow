export default function Skeleton({ className = '', count = 1, type = 'rect' }) {
  const items = Array.from({ length: count }, (_, i) => i);

  if (type === 'card') {
    return items.map(i => (
      <div key={i} className="bg-white dark:bg-dark-800 rounded-2xl p-6 space-y-4">
        <div className="skeleton h-5 w-3/4 rounded-lg" />
        <div className="skeleton h-4 w-1/2 rounded-lg" />
        <div className="skeleton h-4 w-full rounded-lg" />
        <div className="skeleton h-4 w-5/6 rounded-lg" />
        <div className="flex space-x-2 mt-4">
          <div className="skeleton h-8 w-20 rounded-full" />
          <div className="skeleton h-8 w-20 rounded-full" />
        </div>
      </div>
    ));
  }

  return items.map(i => (
    <div key={i} className={`skeleton rounded-lg ${className}`} />
  ));
}
