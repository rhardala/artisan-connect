"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function DemandePage() {

  const [typeTravaux, setTypeTravaux] = useState("");
  const [description, setDescription] = useState("");
  const [ville, setVille] = useState("");
  const [message, setMessage] = useState("");


  async function envoyerDemande() {

    const { error } = await supabase
      .from("demandes")
      .insert([
        {
          type_travaux: typeTravaux,
          description: description,
          ville: ville
        }
      ]);


    if (error) {
      setMessage("Erreur : " + error.message);
    } else {
      setMessage("✅ Demande envoyée ! Un artisan pourra bientôt vous répondre.");
      
      setTypeTravaux("");
      setDescription("");
      setVille("");
    }
  }


  return (
    <main className="min-h-screen bg-gray-50 p-8">

      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow p-8">

        <h1 className="text-3xl font-bold mb-6">
          Décris ton besoin
        </h1>


        <label>Type de travaux</label>

        <select
          className="w-full border p-3 rounded mb-5"
          value={typeTravaux}
          onChange={(e)=>setTypeTravaux(e.target.value)}
        >
          <option value="">
            Choisir
          </option>

          <option>
            Plomberie
          </option>

          <option>
            Électricité
          </option>

          <option>
            Peinture
          </option>

          <option>
            Rénovation
          </option>

        </select>


        <label>Description</label>

        <textarea
          className="w-full border p-3 rounded mb-5"
          rows={5}
          value={description}
          onChange={(e)=>setDescription(e.target.value)}
          placeholder="Décris le problème..."
        />


        <label>Ville</label>

        <input
          className="w-full border p-3 rounded mb-5"
          value={ville}
          onChange={(e)=>setVille(e.target.value)}
          placeholder="Votre ville"
        />


        <button
          onClick={envoyerDemande}
          className="bg-black text-white px-6 py-3 rounded-lg w-full"
        >
          Envoyer ma demande
        </button>


        <p className="mt-5">
          {message}
        </p>


      </div>

    </main>
  );
}