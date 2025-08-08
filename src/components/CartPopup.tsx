import React from 'react';
import { useCart } from './CartContext';

export default function CartPopup({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { cart, removeFromCart, clearCart } = useCart();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-lg w-full relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-xl text-gray-500 hover:text-red-500">×</button>
        <h2 className="text-2xl font-bold mb-4 text-blue-700">Sepetiniz</h2>
        {cart.length === 0 ? (
          <p className="text-gray-500">Sepetiniz boş.</p>
        ) : (
          <ul className="space-y-4">
            {cart.map(item => (
              <li key={item.id} className="border p-4 rounded-xl flex flex-col gap-2 bg-blue-50">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-blue-700">{item.from} → {item.to}</span>
                  <span className="text-green-700 font-bold">₺{item.price}</span>
                </div>
                <div className="text-sm text-gray-600">{item.date} {item.time} | {item.airline}</div>
                <button onClick={() => removeFromCart(item.id)} className="text-red-600 hover:underline self-end">Kaldır</button>
              </li>
            ))}
          </ul>
        )}
        {cart.length > 0 && (
          <div className="mt-6 flex justify-between items-center">
            <button onClick={clearCart} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition">Sepeti Temizle</button>
            <button className="bg-green-600 text-white px-6 py-2 rounded font-bold hover:bg-green-700 transition">Satın Al</button>
          </div>
        )}
      </div>
    </div>
  );
}
