import RadioInput from "../inputs/radio-inputs";

export default function ModeSelection() {
  return (
    <form action="">
      <fieldset className="border border-zinc-800 text-left p-8 rounded-2xl grid grid-cols-3 gap-4">
        <legend className="text-zinc-300">Modos de juego</legend>
        <RadioInput mode="Personas" />
        <RadioInput mode="Objetos" />
        <RadioInput mode="Eventos" />
        <RadioInput mode="Marcas" />
        <RadioInput mode="Mixto" />
        <RadioInput mode="Películas" />
      </fieldset>

      <button className="button-base-100">Comenzar partida</button>
    </form>
  );
}
