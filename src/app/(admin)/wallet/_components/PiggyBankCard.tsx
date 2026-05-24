"use client";

import { useState } from "react";

export default function PiggyBankCard() {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <div className="rounded-2xl border border-gray-200 bg-gradient-to-br from-pink-50 to-pink-100 p-6 dark:border-gray-800 dark:from-pink-900/20 dark:to-pink-800/20">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-pink-700 dark:text-pink-400">
            Heo đất
          </p>
          <p className="mt-2 text-3xl font-bold text-pink-900 dark:text-pink-100">
            {isVisible ? "0 đ" : "******"}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsVisible(!isVisible)}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-pink-600 transition-colors hover:bg-pink-200/50 dark:text-pink-400 dark:hover:bg-pink-800/30"
            aria-label={isVisible ? "Ẩn số dư" : "Hiện số dư"}
          >
            {isVisible ? (
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                />
              </svg>
            ) : (
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                />
              </svg>
            )}
          </button>
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-pink-200 dark:bg-pink-800/50">
            <svg
              className="h-6 w-6 text-pink-600 dark:text-pink-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
          </div>
        </div>
      </div>
      <div className="mt-4 flex items-center text-sm">
        <span className="text-pink-700 dark:text-pink-400">
          Số tiền tiết kiệm trong ống heo
        </span>
      </div>
    </div>
  );
}
