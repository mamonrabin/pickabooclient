
import React from "react";
import Link from "next/link";

const CopyRight = () => {
  return (
    <div className="bg-[#002F67] border-t border-white/15">
      <div className="Container mx-auto px-4 sm:px-6 py-4
        flex flex-col sm:flex-row items-center
        justify-between gap-2.5">

        {/* COPYRIGHT */}
        <p className="text-[11px] sm:text-xs
          text-blue-100/60 text-center">
          © {new Date().getFullYear()}{" "}
          <Link
            href="/"
            className="text-white/90 font-medium
              hover:text-blue-300 transition-colors"
          >
            titaswebs.vercel.app
          </Link>
          . All Rights Reserved.
        </p>

        {/* DEVELOPER */}
        <p className="text-[11px] sm:text-xs
          text-blue-100/60 flex items-center gap-1">
          Designed & Developed by
          <Link
            href="https://titaswebs.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-white
              hover:text-blue-300 transition-colors"
          >
            Titasweb
          </Link>
        </p>

      </div>
    </div>
  );
};

export default CopyRight;
