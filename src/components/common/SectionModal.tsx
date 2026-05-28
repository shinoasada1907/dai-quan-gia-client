"use client";

import { Modal } from "@/components/ui/modal";

type SectionModalProps = {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  /** Override outer container width/spacing classes. Defaults to `max-w-lg mx-4`. */
  className?: string;
};

export default function SectionModal({
  isOpen,
  onClose,
  title,
  children,
  className = "max-w-lg mx-4",
}: SectionModalProps) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      showCloseButton={false}
      className={`${className} border border-gray-200 shadow-xl dark:border-gray-800`}
    >
      <div className="flex items-center justify-between border-b border-gray-200 p-6 dark:border-gray-800">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
          {title}
        </h3>
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng"
          className="rounded-lg p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      <div className="p-6">{children}</div>
    </Modal>
  );
}
