import React from "react";

export default function EmailVerifyModal({ onConfirm, onRetry }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg shadow-lg w-11/12 max-w-md p-6">
        <h2 className="text-2xl font-bold mb-4">Almost There!</h2>
        <p className="mb-6">
          We’ve just sent you a confirmation email. Please check your inbox and
          click the link/verify the message to prove your address is valid.
        </p>
        <div className="flex justify-end space-x-4">
          <button
            onClick={onRetry}
            className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
          >
            Didn’t get it
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-[#800000] text-white rounded hover:bg-[#9b0000]"
          >
            I got it
          </button>
        </div>
      </div>
    </div>
  );
}
