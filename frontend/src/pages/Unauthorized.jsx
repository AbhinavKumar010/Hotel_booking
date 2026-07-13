export default function Unauthorized() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow w-full max-w-md">
        <h1 className="text-xl font-semibold">Unauthorized</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-300">You don’t have access to this page.</p>
      </div>
    </div>
  );
}

