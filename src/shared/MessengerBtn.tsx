
"use client";

import { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { FaWhatsapp, FaFacebookMessenger } from "react-icons/fa";

const MessengerBtn = () => {
  const [showOptions, setShowOptions] = useState(false);

  return (
    <div className="fixed bottom-6 right-4 z-50 flex flex-col items-center gap-3">
      {/* Popup Options */}
      <div
        className={`flex flex-col items-center gap-3 transition-all duration-300 ${
          showOptions
            ? "translate-y-0 opacity-100 visible"
            : "translate-y-4 opacity-0 invisible pointer-events-none"
        }`}
      >
        {/* WhatsApp */}
        <a
          href="https://wa.me/8801746770324"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl"
        >
          <FaWhatsapp size={22} />
        </a>

        {/* Messenger */}
        <a
          href="https://m.me/107585752267101"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on Messenger"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0766FF] text-white shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl"
        >
          <FaFacebookMessenger size={21} />
        </a>
      </div>

      {/* Main Button */}
      <button
        type="button"
        onClick={() => setShowOptions((prev) => !prev)}
        aria-label={showOptions ? "Close chat options" : "Open chat options"}
        aria-expanded={showOptions}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1B5DD5] text-white shadow-lg shadow-blue-900/20 transition-all duration-300 hover:scale-110 hover:bg-[#002F67] active:scale-95"
      >
        <span className="transition-transform duration-300">
          {showOptions ? <X size={22} /> : <MessageCircle size={22} />}
        </span>
      </button>
    </div>
  );
};

export default MessengerBtn;
