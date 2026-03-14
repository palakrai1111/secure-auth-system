export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-3xl font-bold">Secure Auth System</h1>
      <p className="mt-4 text-gray-600">
        Welcome to the Secure Authentication System
      </p>

      <a
        href="/auth"
        className="mt-6 bg-blue-500 text-white px-4 py-2 rounded"
      >
        Login / Sign Up
      </a>
    </div>
  );
}