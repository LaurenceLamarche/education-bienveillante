"use client";

import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Connect to email service
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-50">
      {/* Hero Section */}
      <section className="px-6 py-20 md:py-32 max-w-4xl mx-auto text-center">
        <p className="text-amber-700 font-medium tracking-wide uppercase text-sm mb-4">
          Formation en ligne
        </p>
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
          Éducation Bienveillante
          <span className="block text-amber-600">Sans Laisser-Aller</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
          Comment poser des limites avec amour — sans crier, sans punir, et sans 
          perdre le contrôle. Basé sur 30 ans d'expérience en CPE.
        </p>
        
        {!submitted ? (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Ton courriel"
              required
              className="flex-1 px-5 py-4 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-500 text-gray-900"
            />
            <button
              type="submit"
              className="px-8 py-4 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-full transition-colors"
            >
              Je veux être notifié(e)
            </button>
          </form>
        ) : (
          <div className="bg-green-100 text-green-800 px-6 py-4 rounded-2xl inline-block">
            ✓ Merci! Tu seras notifié(e) au lancement.
          </div>
        )}
        
        <p className="text-sm text-gray-500 mt-4">
          Lancement bientôt — places limitées
        </p>
      </section>

      {/* Problem Section */}
      <section className="px-6 py-16 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Tu te reconnais?
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              "Tu as peur d'être « trop sévère » et de briser le lien avec ton enfant",
              "Tu répètes 10 fois la même chose sans résultat",
              "Tu finis par crier... et tu te sens coupable après",
              "Tu ne sais pas comment réagir aux crises sans céder",
              "Tu veux être douce, mais tu as l'impression de perdre le contrôle",
              "Tu lis des livres sur la parentalité, mais c'est dur à appliquer au quotidien"
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-4 bg-amber-50 rounded-xl">
                <span className="text-amber-600 text-xl">😔</span>
                <p className="text-gray-700">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="px-6 py-16 bg-gradient-to-b from-amber-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Il existe une autre façon
          </h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            L'éducation bienveillante, ce n'est PAS laisser l'enfant tout décider. 
            C'est être <strong>ferme sur les limites</strong> et <strong>douce dans la manière</strong>.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                emoji: "🎯",
                title: "Des limites claires",
                desc: "Ton enfant a besoin de savoir où sont les règles pour se sentir en sécurité."
              },
              {
                emoji: "💛",
                title: "De l'empathie",
                desc: "Valider l'émotion sans céder au comportement. Les deux sont possibles."
              },
              {
                emoji: "🔄",
                title: "De la constance",
                desc: "Les mêmes règles, tout le temps. C'est ça qui crée la confiance."
              }
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm">
                <div className="text-4xl mb-4">{item.emoji}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What You'll Learn */}
      <section className="px-6 py-16 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Ce que tu vas apprendre
          </h2>
          <div className="space-y-4">
            {[
              "Comment poser des limites sans crier (et te faire respecter)",
              "La technique du « ET » pour valider l'émotion tout en maintenant le cadre",
              "Offrir des choix pour que ton enfant coopère (sans négocier 20 minutes)",
              "Conséquences logiques vs punitions: la différence qui change tout",
              "Comment gérer les crises sans céder NI exploser",
              "Les 30 secondes qui évitent 30 minutes de conflit",
              "Quoi faire quand tu as « tout essayé » et que rien ne marche"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 p-5 bg-gradient-to-r from-amber-50 to-transparent rounded-xl">
                <span className="w-8 h-8 bg-amber-600 text-white rounded-full flex items-center justify-center font-semibold text-sm flex-shrink-0">
                  {i + 1}
                </span>
                <p className="text-gray-800 text-lg">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="px-6 py-16 bg-amber-50">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="w-32 h-32 bg-gradient-to-br from-amber-200 to-amber-400 rounded-full flex items-center justify-center text-5xl flex-shrink-0">
                👩‍🏫
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  30 ans d'expérience en CPE
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  J'ai accompagné des centaines d'enfants et de familles. J'ai vu ce qui fonctionne — 
                  et ce qui ne fonctionne pas. Cette formation, c'est le concentré de tout ce que 
                  j'aurais aimé transmettre à chaque parent que j'ai croisé.
                </p>
                <p className="text-gray-600 leading-relaxed mt-4">
                  Pas de théorie abstraite. Des outils concrets, testés sur le terrain, 
                  que tu peux appliquer dès aujourd'hui.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20 bg-gradient-to-b from-white to-amber-50">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Prêt(e) à transformer ta relation avec ton enfant?
          </h2>
          <p className="text-xl text-gray-600 mb-10">
            Inscris-toi pour être notifié(e) au lancement et obtenir un prix spécial.
          </p>
          
          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 justify-center">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Ton courriel"
                required
                className="flex-1 px-5 py-4 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-500 text-gray-900"
              />
              <button
                type="submit"
                className="px-8 py-4 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-full transition-colors"
              >
                Je m'inscris
              </button>
            </form>
          ) : (
            <div className="bg-green-100 text-green-800 px-6 py-4 rounded-2xl inline-block">
              ✓ Merci! Tu seras notifié(e) au lancement.
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 bg-gray-900 text-center">
        <p className="text-gray-400 text-sm">
          © 2026 Éducation Bienveillante. Tous droits réservés.
        </p>
      </footer>
    </div>
  );
}
