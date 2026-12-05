import { useState } from "react";
import FormCrear from "./inicio/components/forms/form-crear";
import FormUnirse from "./inicio/components/forms/from-unirse";
import ActionSlection from "./inicio/components/selections/action-selection";
import SalaView from "./inicio/components/sections/sala";

export default function App() {
  const [sala, setSala] = useState();
  const [error, setError] = useState("");
  const [nombre, setNombre] = useState("");
  const [creaPartida, setCrearPartida] = useState(true);

  console.log(sala);

  return (
    <section className="app-wrapper">
      <div className="flex flex-col w-full min-h-screen justify-center items-center">
        {!sala && (
          <h1 className="text-white text-center font-bold text-6xl">Guesser</h1>
        )}

        {sala ? (
          <SalaView sala={sala} setSala={setSala} />
        ) : (
          <div className="mt-10 min-h-fit bg-zinc-900 p-10 rounded-3xl border border-zinc-800">
            <ActionSlection
              accion={creaPartida}
              activarAccion={setCrearPartida}
            />
            {creaPartida ? (
              <FormCrear
                sala={setSala}
                nombreCrear={setNombre}
                nombre={nombre}
                error={setError}
              />
            ) : (
              <FormUnirse />
            )}
          </div>
        )}
      </div>
    </section>
  );
}
