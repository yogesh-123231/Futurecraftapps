/*
 * From Uiverse.io by Yaya12085 - https://uiverse.io/Yaya12085/witty-firefox-53
 * MIT License, Copyright (c) Yaya12085 (Yaya Mohamed)
 */
export default function PlayButton({ href, className = "" }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center rounded-full border-2 border-black bg-black px-6 py-2.5 text-center text-white transition-all duration-200 ease-[ease] hover:bg-transparent hover:text-black ${className}`}
    >
      <svg viewBox="0 0 512 512" fill="currentColor" className="h-6 w-6" aria-hidden="true">
        <path d="M99.617 8.057a50.191 50.191 0 00-38.815-6.713l230.932 230.933 74.846-74.846L99.617 8.057zM32.139 20.116c-6.441 8.563-10.148 19.077-10.148 30.199v411.358c0 11.123 3.708 21.636 10.148 30.199l235.877-235.877L32.139 20.116zM464.261 212.087l-67.266-37.637-81.544 81.544 81.548 81.548 67.273-37.64c16.117-9.03 25.738-25.442 25.738-43.908s-9.621-34.877-25.749-43.907zM291.733 279.711L60.815 510.629c3.786.891 7.639 1.371 11.492 1.371a50.275 50.275 0 0027.31-8.07l266.965-149.372-74.849-74.847z" />
      </svg>
      <span className="ml-4 flex flex-col items-start leading-none">
        <span className="mb-1 text-xs leading-4">GET IT ON</span>
        <span className="font-semibold">Google Play</span>
      </span>
    </a>
  );
}