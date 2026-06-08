export default function Loading() {
  return (
    <main className="min-h-screen p-6 bg-black text-white">

      <div className="animate-pulse space-y-4">

        <div className="h-32 bg-gray-800 rounded-xl"></div>

        <div className="grid grid-cols-2 gap-4">

          <div className="h-40 bg-gray-800 rounded-xl"></div>

          <div className="h-40 bg-gray-800 rounded-xl"></div>

          <div className="h-40 bg-gray-800 rounded-xl"></div>

          <div className="h-40 bg-gray-800 rounded-xl"></div>

        </div>

      </div>

    </main>
  );
}