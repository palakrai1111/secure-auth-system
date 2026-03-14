export default function Dashboard() {
  return (
    <div className="flex min-h-screen">

      {/* Sidebar */}
      <div className="w-64 bg-gray-900 text-white p-6">
        <h2 className="text-xl font-bold mb-6">Menu</h2>

        <ul className="space-y-3">
          <li className="cursor-pointer hover:text-gray-300">Dashboard</li>
          <li className="cursor-pointer hover:text-gray-300">Profile</li>
          <li className="cursor-pointer hover:text-gray-300">Settings</li>
          <li className="cursor-pointer hover:text-gray-300">Logout</li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-10 bg-gray-100">
        <h1 className="text-3xl font-bold">Dashboard</h1>

        <div className="mt-6 bg-white p-6 rounded shadow">
          <p className="text-lg font-semibold">User Information</p>
          <p className="text-gray-600 mt-2">Appointments / Data</p>
        </div>

        <button className="mt-6 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
          Sign Out
        </button>
      </div>

    </div>
  );
}