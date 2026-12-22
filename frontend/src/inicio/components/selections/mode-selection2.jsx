import RadioInput from "../inputs/radio-inputs";

export default function ModeSelection({ setPersonajes }) {
  return (
    <fieldset className="border border-zinc-800 text-left p-4 rounded-2xl grid grid-cols-2 gap-4 w-full">
      <legend className="text-zinc-300">Modos de juego</legend>
      <RadioInput mode="Simpsons" tag="Simpsons" eleccion={setPersonajes} />
      <RadioInput mode="JugadoresNBA" tag="NBA" eleccion={setPersonajes} />
    </fieldset>
  );
}
