import React from 'react';

export default function Navbar() {
  return (
    <nav className="w-full bg-gradient-to-r from-blue-700 to-purple-700 shadow-lg py-4 px-6 flex items-center justify-between fixed top-0 left-0 z-50">
      <div className="flex items-center gap-2">
        <span className="text-2xl font-extrabold text-white tracking-wide drop-shadow">SkyTicket</span>
      </div>
      <ul className="flex gap-6 text-white font-semibold">
        <li><a href="/" className="hover:text-yellow-300 transition">Ana Sayfa</a></li>
        <li><a href="/about" className="hover:text-yellow-300 transition">Hakkımızda</a></li>
        <li><a href="/konsopti" className="hover:text-yellow-300 transition">Konsopti</a></li>
      </ul>
      <div>
        <button className="bg-yellow-400 text-blue-900 font-bold px-4 py-2 rounded-full shadow hover:bg-yellow-300 transition">Giriş Yap</button>
      </div>
    </nav>
  );
}
