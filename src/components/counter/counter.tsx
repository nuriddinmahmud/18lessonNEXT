"use client";
import { memo, useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount((p) => p + 1);
  };

  const handleDecrement = () => {
    setCount((p) => p - 1);
  };

  return (
    <div className="flex justify-center flex-col items-center min-h-screen bg-white">
      <div className="flex justify-center text-5xl font-extrabold text-green-700">
        <h2>Count: {count}</h2>
      </div>

      <div className="flex gap-5 mt-10">
        <button
          onClick={handleIncrement}
          className="px-5 py-2 rounded-lg bg-green-500 text-white font-semibold shadow-md hover:bg-green-600 transition-colors"
        >
          ➕ Inc
        </button>

        <button
          disabled={count <= 0}
          onClick={handleDecrement}
          className={`px-5 py-2 rounded-lg font-semibold shadow-md transition-colors
          ${count <= 0 
            ? "bg-gray-300 text-gray-500 cursor-not-allowed" 
            : "bg-green-600 text-white hover:bg-green-700"}`}
        >
          ➖ Dec
        </button>

        <button
          onClick={() => setCount(0)}
          className="px-5 py-2 rounded-lg bg-green-400 text-white font-semibold shadow-md hover:bg-green-500 transition-colors"
        >
          ♻ Reset
        </button>
      </div>
    </div>
  );
};

export default memo(Counter);
