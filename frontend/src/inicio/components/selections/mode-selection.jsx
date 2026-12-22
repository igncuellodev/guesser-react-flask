import { useState } from "react";
import RadioInput from "../inputs/radio-inputs";

export default function ModeSelection({ sala }) {
  const [personajes, setPersonajes] = useState(sala.personajes);
  function comenzarPartida(e) {
    e.preventDefault();
    fetch(`http://127.0.0.1:5000/api/salas/${sala.codigo}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ personajes }),
    })
      .then((response) => response.json())
      .then((data) => console.log(data));
  }
  return (
    <form action="">
      <fieldset className="border border-zinc-800 text-left p-8 rounded-2xl grid grid-cols-3 gap-4">
        <legend className="text-zinc-300">Modos de juego</legend>
        <RadioInput mode="Simpsons" tag="Simpsons" eleccion={setPersonajes} />
        <RadioInput mode="JugadoresNBA" tag="NBA" eleccion={setPersonajes} />
      </fieldset>

      <button className="button-base-100" onClick={(e) => comenzarPartida(e)}>
        Comenzar partida
      </button>
    </form>
  );
}
