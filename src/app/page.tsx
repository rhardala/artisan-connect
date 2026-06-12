export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">

      <nav className="flex justify-between items-center p-6 bg-white shadow">
        <h1 className="text-2xl font-bold">
          ArtisanConnect
        </h1>

        <div className="space-x-4">
          <button className="px-4 py-2 rounded-lg">
            Se connecter
          </button>

          <button className="bg-black text-white px-4 py-2 rounded-lg">
            Devenir artisan
          </button>
        </div>
      </nav>


      <section className="max-w-5xl mx-auto py-24 px-6">

        <h2 className="text-5xl font-bold mb-6">
          Trouvez un artisan fiable près de chez vous
        </h2>

        <p className="text-xl text-gray-600 mb-10">
          Décrivez votre problème, recevez des artisans vérifiés
          et comparez les propositions.
        </p>


        <div className="bg-white p-8 rounded-xl shadow">

          <h3 className="text-2xl font-bold mb-4">
            Quel est votre besoin ?
          </h3>

          <textarea
            className="w-full border p-4 rounded-lg"
            placeholder="Ex: Je cherche un plombier pour une fuite..."
          />

          <button
            className="mt-4 bg-blue-600 text-white px-6 py-3 rounded-lg"
          >
            Trouver un artisan
          </button>

        </div>

      </section>

    </main>
  );
}