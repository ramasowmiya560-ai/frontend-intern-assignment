export default function BottomNav() {
  return (
    <nav
      className="
      lg:hidden
      fixed
      bottom-0
      left-0
      right-0
      bg-gray-900
      border-t
      border-gray-700
      p-4
      flex
      justify-around
    "
    >
      <button>🏠</button>
      <button>📚</button>
      <button>⚙️</button>
    </nav>
  );
}