export default function Loading() {
  return (
    <main className="min-h-screen bg-black p-6">
      <div className="grid gap-4">

        <div className="h-32 rounded-xl bg-gray-800 animate-pulse"></div>

        <div className="grid md:grid-cols-2 gap-4">

          <div className="h-40 rounded-xl bg-gray-800 animate-pulse"></div>

          <div className="h-40 rounded-xl bg-gray-800 animate-pulse"></div>

          <div className="h-40 rounded-xl bg-gray-800 animate-pulse"></div>

          <div className="h-40 rounded-xl bg-gray-800 animate-pulse"></div>

        </div>

      </div>
    </main>
  );
}