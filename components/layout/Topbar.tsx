export default function Topbar() {
  return (
    <header className="h-16 bg-white shadow flex items-center justify-between px-8">
      <div>
        <h2 className="text-2xl font-bold">
          DLI Kaziwa
        </h2>

        <p className="text-gray-500 text-sm">
          Construction Inventory & Project Management System
        </p>
      </div>

      <div className="text-right">
        <p className="font-semibold">
          Administrator
        </p>

        <p className="text-sm text-gray-500">
          Welcome back
        </p>
      </div>
    </header>
  );
}