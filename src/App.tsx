// Importations de React, useState et useEffect
import React, { useState, useEffect } from 'react';
import superHerosData from './SuperHeros.json';
import './App.css';

// Définition du type pour nos objets super-héros
type SuperHero = {
  id: number;
  name: string;
};

// Étape N°1: Premier composant
function App() {
  
  // Étape N°1: Ajout de la variable nom
  const nom = "Toto"; 

  // Étape N°2: Gestion de l'état avec useState 
  // Déclaration de l'état 'compteur' initialisé à 0 
  const [compteur, setCompteur] = useState(0);

  // Fonctions pour gérer les clics des boutons
  const incrementer = () => {
    setCompteur(compteurActuel => compteurActuel + 1); 
  };

  const reinitialiser = () => {
    setCompteur(0); 
  };

  // Étape N°3: Utilisation de useEffect
  // Cet effet se déclenche à chaque changement de 'compteur' 
  useEffect(() => {
    // Met à jour le titre de la page 
    document.title = `Compteur : ${compteur}`;
  }, [compteur]); // Le tableau [compteur] indique que l'effet dépend de la variable 'compteur'

  // Étape N°4: Importation d'un JSON 
  // 'superHerosData' est déjà importé en haut du fichier 
  const totalHeros = superHerosData.length; 

  // État pour le champ de recherche 
  const [recherche, setRecherche] = useState("");

  // Filtrage de la liste basé sur l'état de recherche 
  const herosFiltres: SuperHero[] = superHerosData.filter(hero =>
    hero.name.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <div className="App">
      {/* Étape N°1: Affichage */}
      <h1>Bonjour {nom}, je découvre React !</h1>

      <hr />

      {/* Étape N°2: Compteur  */}
      <h2>Compteur</h2>
      <p>Valeur actuelle : {compteur}</p>
      <button onClick={incrementer}>+</button> {}
      <button onClick={reinitialiser}>Réinitialiser</button> {}

      <hr />

      {/* Étape N°4: Affichage du total */}
      <h2>Super Héros</h2>
      <p>Il y a {totalHeros} super-héros dans la base.</p> {}

      {/* Bonus: Champ de recherche  */}
      <input
        type="text"
        placeholder="Rechercher un héros..."
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
      /> {}

      {/* Étape N°5: Affichage dynamique de la liste */}
      <ul>
        {}
        {herosFiltres.map((hero) => (
          
          <li key={hero.id}>
            {hero.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;