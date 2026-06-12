import { supabase } from "@/lib/supabase";

export default async function ArtisansPage() {

  const { data: demandes } = await supabase
    .from("demandes")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <main className="min-h-screen bg-gray-50 p-8">

      <h1 className="text-3xl font-bold mb-6">
        Demandes clients
      </h1>

      <div className="grid gap-4 max-w-3xl">

        {demandes?.map((d) => (
          <div key={d.id} className="bg-white p-4 rounded shadow">

            <h2 className="font-bold text-lg">
              {d.type_travaux}
            </h2>

            <p className="text-gray-600">
              {d.description}
            </p>

            <p className="text-sm mt-2">
              📍 {d.ville}
            </p>

          </div>
        ))}

      </div>

    </main>
  );
}