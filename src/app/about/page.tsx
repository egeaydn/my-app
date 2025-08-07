import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600 text-white">
      <h1 className="text-4xl font-bold mb-4">Hakkımızda</h1>
      <p className="max-w-xl text-center mb-8">
        Bu proje, modern Next.js ve Tailwind CSS ile oluşturulmuş, ölçeklenebilir ve yenilikçi bir React uygulamasıdır. Kod kalitesi, performans ve kullanıcı deneyimi ön plandadır.
      </p>
      <Link href="/" className="px-6 py-2 bg-white text-blue-600 rounded shadow hover:bg-blue-100 transition">Ana Sayfa</Link>
    </main>
  );
}
