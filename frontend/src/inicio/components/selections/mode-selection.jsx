import RadioInput from "../inputs/radio-inputs";

export default function ModeSelection() {
  return (
    <div className="w-full border border-zinc-800 bg-zinc-900 p-10 rounded-2xl">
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
      </form>

      <button className="button-base-100">Comenzar partida</button>
    </div>
  );
}
