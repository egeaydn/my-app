'use client';
import React, { useState } from 'react';
import { flights, Flight } from '../data/flights';
import { useCart } from './CartContext';
import CartPopup from './CartPopup';

const cities = Array.from(new Set(flights.flatMap(f => [f.from, f.to])));

export default function FlightSearch() {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState('');
  const [results, setResults] = useState<Flight[]>([]);
  const [popupOpen, setPopupOpen] = useState(false);
  const [selectedFlight, setSelectedFlight] = useState<Flight | null>(null);
  const { addToCart } = useCart();

  const handleSearch = () => {
    setResults(
      flights.filter(f =>
        (!from || f.from === from) &&
        (!to || f.to === to) &&
        (!date || f.date === date)
      )
    );
  };

  const handleBuyClick = (flight: Flight) => {
    setSelectedFlight(flight);
    setPopupOpen(true);
  };

  const handleAddToCart = () => {
    if (selectedFlight) {
      addToCart(selectedFlight);
      setPopupOpen(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-8 bg-white/90 rounded-3xl shadow-2xl mt-24 mb-16 border border-blue-200">
      <h2 className="text-3xl font-extrabold mb-6 text-blue-800 text-center tracking-tight drop-shadow">Uçuş Ara</h2>
      <div className="flex flex-col md:flex-row gap-4 mb-6 justify-center items-center">
        <select value={from} onChange={e => setFrom(e.target.value)} className="border-2 border-blue-400 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-40 bg-white">
          <option value="">Nereden</option>
          {cities.map(city => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>
        <select value={to} onChange={e => setTo(e.target.value)} className="border-2 border-blue-400 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-40 bg-white">
          <option value="">Nereye</option>
          {cities.map(city => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>
        <input type="date" value={date} onChange={e => setDate(e.target.value)} className="border-2 border-blue-400 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-40 bg-white" />
        <button onClick={handleSearch} className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-8 rounded-xl font-bold shadow hover:scale-105 transition">Ara</button>
      </div>
      <div>
        {results.length === 0 ? (
          <p className="text-gray-500 text-center text-lg">Uçuş bulunamadı.</p>
        ) : (
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {results.map(f => (
              <li key={f.id} className="border-2 border-blue-200 bg-white rounded-2xl shadow-lg p-6 flex flex-col justify-between hover:shadow-2xl transition">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xl font-bold text-blue-700">{f.from}</span>
                  <span className="text-2xl text-blue-400">→</span>
                  <span className="text-xl font-bold text-purple-700">{f.to}</span>
                </div>
                <div className="flex flex-col gap-1 mb-2">
                  <span className="text-sm text-gray-600">Tarih: <span className="font-semibold">{f.date}</span></span>
                  <span className="text-sm text-gray-600">Saat: <span className="font-semibold">{f.time}</span></span>
                  <span className="text-sm text-blue-600">Havayolu: <span className="font-semibold">{f.airline}</span></span>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="font-extrabold text-2xl text-green-700">₺{f.price}</span>
                  <button onClick={() => handleBuyClick(f)} className="bg-gradient-to-r from-green-500 to-green-700 text-white px-5 py-2 rounded-xl font-bold shadow hover:scale-105 transition">Bilet Al</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Detaylı popup */}
      {popupOpen && selectedFlight && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full relative">
            <button onClick={() => setPopupOpen(false)} className="absolute top-4 right-4 text-xl text-gray-500 hover:text-red-500">×</button>
            <h3 className="text-xl font-bold mb-2 text-blue-700">Uçuş Detayı</h3>
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="font-bold text-blue-700 text-lg">{selectedFlight.from}</span>
                <span className="text-xl text-blue-400">→</span>
                <span className="font-bold text-purple-700 text-lg">{selectedFlight.to}</span>
              </div>
              <div className="text-sm text-gray-600 mb-1">Tarih: <span className="font-semibold">{selectedFlight.date}</span></div>
              <div className="text-sm text-gray-600 mb-1">Saat: <span className="font-semibold">{selectedFlight.time}</span></div>
              <div className="text-sm text-blue-600 mb-1">Havayolu: <span className="font-semibold">{selectedFlight.airline}</span></div>
              <div className="text-2xl font-extrabold text-green-700 mt-2">₺{selectedFlight.price}</div>
            </div>
            <button onClick={handleAddToCart} className="bg-gradient-to-r from-green-500 to-green-700 text-white px-6 py-2 rounded-xl font-bold shadow hover:scale-105 transition w-full">Sepete Ekle</button>
          </div>
        </div>
      )}

      {/* Sepet popup */}
      <CartPopup open={false} onClose={() => {}} />
    </div>
  );
}
