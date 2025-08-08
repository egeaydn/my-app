import FlightSearch from '../components/FlightSearch';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-300 flex flex-col items-center justify-center p-6">
      <div className="mb-10 text-center">
        <h1 className="text-5xl font-extrabold text-blue-800 drop-shadow-lg mb-4">SkyTicket Havayolu</h1>
        <p className="text-lg text-gray-700 max-w-xl mx-auto">Yenilikçi, hızlı ve güvenli uçak bileti satın alma deneyimi. Modern arayüz, güçlü arama ve kolay rezervasyon ile havayolu yolculuğunuzu bir üst seviyeye taşıyın.</p>
      </div>
      <FlightSearch />
    </main>
  );
}
