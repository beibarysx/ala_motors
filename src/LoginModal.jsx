import React from "react";

export default function LoginModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: integrate authentication
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="relative w-1000 max-w-md mx-4 p-6 bg-gray-900 rounded-lg shadow-lg border border-gray-800">
        <h3 className="text-xl font-semibold mb-4">Login</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm text-gray-300">Email</label>
            <input
              type="email"
              required
              className="w-full mt-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded text-white"
            />
          </div>
          <div>
            <label className="text-sm text-gray-300">Password</label>
            <input
              type="password"
              required
              className="w-full mt-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded text-white"
            />
          </div>
          <div className="flex justify-end gap-3 mt-80">
            <button
              type="button"
              onClick={onClose}
              className="mt-100 px-4 py-2 rounded border border-gray-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded bg-red-600 text-white"
            >
              Sign In
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
