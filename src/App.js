
import './App.css';
import { useState } from 'react';

function App() {
  const [compteur, setCompteur] = useState(0);
  const listeNames = ["Sara", "Yasmin", "Arya", "Lina"]
  const [names, setNames] = useState(listeNames)
  const [nameInput, setNameInput] = useState('')
  console.log(nameInput);
  
  return (
    <div className="App">
      <header className="App-header">
        <label> Listes des noms:</label>
        <input
        type="text"
        value={nameInput}
        onChange={(e) => setNameInput(e.target.value)}
        />
        <button onClick={() => {
          const trimmed = nameInput.trim();
          if (!trimmed) return;
          setNames([...names, trimmed]);
          setNameInput('');
        }}>Ajouter</button>
        <ul>
          {names.map((name, index) =>(
            <li key={index}>{name}</li>
          ))}
          </ul>
        <p>Compteur: {compteur}</p>
        <button className="App-button" onClick={() => setCompteur(compteur + 1)}>Incrementer</button>
        <button className="App-button" onClick={() => setCompteur(compteur - 1)}>Decrementer</button>
      </header>
    </div>
  );
}

export default App;
