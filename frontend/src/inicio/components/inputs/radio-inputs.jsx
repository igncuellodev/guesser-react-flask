export default function RadioInput({ mode }) {
  return (
    <div className="flex gap-4 bg-zinc-950 p-6 rounded-xl items-center">
      <input
        type="radio"
        id={mode}
        name="modo"
        defaultChecked={mode === "Personas"}
        className="w-6 h-5 appearance-none border rounded-2xl border-zinc-800 checked:bg-green-500 checked:border-zinc-800 checked:border-4 transition ease-in cursor-pointer"
      />
      <label
        htmlFor={mode}
        className="text-zinc-300 cursor-pointer w-full hover:text-zinc-600 transition"
      >
        {mode}
      </label>
    </div>
  );
}
