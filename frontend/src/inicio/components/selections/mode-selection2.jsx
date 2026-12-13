import RadioInput from "../inputs/radio-inputs";

export default function ModeSelection() {
  return (
    <form action="" className="w-full">
      <fieldset className="border border-zinc-800 text-left p-4 rounded-2xl grid grid-cols-2 gap-4 w-full">
        <legend className="text-zinc-300">Modos de juego</legend>
        <RadioInput mode="Personas" />
        <RadioInput mode="Objetos" />
        <RadioInput mode="Eventos" />
        <RadioInput mode="Marcas" />
        <RadioInput mode="Mixto" />
        <RadioInput mode="Películas" />
      </fieldset>
    </form>
  );
}
