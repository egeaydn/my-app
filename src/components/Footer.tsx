import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full bg-gradient-to-r from-blue-700 to-purple-700 text-white py-6 px-6 mt-20 shadow-lg flex flex-col md:flex-row items-center justify-between">
      <div className="font-bold text-lg">© 2025 SkyTicket Havayolu</div>
      <div className="flex gap-4 mt-2 md:mt-0">
        <a href="/about" className="hover:text-yellow-300 transition">Hakkımızda</a>
        <a href="/konsopti" className="hover:text-yellow-300 transition">Konsopti</a>
        <a href="https://nextjs.org" target="_blank" rel="noopener" className="hover:text-yellow-300 transition">Next.js</a>
      </div>
    </footer>
  );
}
