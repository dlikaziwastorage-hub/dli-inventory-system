export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold">
        Dashboard
      </h1>

      <p className="text-gray-600 mt-2">
        Welcome to DLI Kaziwa Construction ERP
      </p>

      <div className="grid grid-cols-4 gap-6 mt-8">

        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-gray-500">Inventory Value</h2>
          <p className="text-3xl font-bold mt-2">$0.00</p>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-gray-500">Projects</h2>
          <p className="text-3xl font-bold mt-2">0</p>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-gray-500">Locations</h2>
          <p className="text-3xl font-bold mt-2">0</p>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-gray-500">Suppliers</h2>
          <p className="text-3xl font-bold mt-2">0</p>
        </div>

      </div>
    </div>
  );
}