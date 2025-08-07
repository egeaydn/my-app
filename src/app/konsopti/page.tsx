import Link from "next/link";

export default function KonsoptiPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-gray-900 to-gray-700 text-white">
      <h1 className="text-5xl font-extrabold mb-6">Konsopti</h1>
      <p className="max-w-2xl text-center mb-8 text-lg">
        Konsopti, modern yazılım geliştirme prensipleriyle hazırlanmış, güçlü ve esnek bir React mimarisidir. Performans, ölçeklenebilirlik ve kullanıcı deneyimi için en iyi uygulamalar kullanılır. Kodun her satırı, sürdürülebilirlik ve inovasyon için tasarlanmıştır.
      </p>
      <Link href="/" className="px-6 py-2 bg-white text-gray-900 rounded shadow hover:bg-gray-200 transition">Ana Sayfa</Link>
    </main>
  );
}
