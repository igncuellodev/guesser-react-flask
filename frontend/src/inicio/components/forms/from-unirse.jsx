import { useState } from "react";
import SalaView from "../sections/sala";
export default function FormUnirse({ sala }) {
  const [codigo, setCodigo] = useState();
  const [nombre, setNombre] = useState();
  const [error, setError] = useState();

  async function unirseSala(e) {
    e.preventDefault();
    const respuesta = await fetch(
      `http://127.0.0.1:5000/api/salas/${codigo}/jugadores`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre }),
      },
    );
    const datos = await respuesta.json();
    if (respuesta.ok) sala(datos);
    else {
      setError(datos.error);
      return alert("No existe la sala con el código que introdujiste");
    }
  }

  return (
    <div>
      <form
        className="flex flex-col mt-12 items-center justify-center gap-4"
        onSubmit={(e) => unirseSala(e)}
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="" className="w-full text-zinc-400">
            Nombre
          </label>
          <input
            id="nombre"
            type="text"
            className="input-style"
            placeholder="Escribe tu nombre"
            onChange={(e) => setNombre(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-2 mt-4">
          <label htmlFor="" className="w-full text-zinc-400">
            Código
          </label>
          <input
            id="codigo"
            type="text"
            className="input-style"
            placeholder="Escribe el código de la sala"
            onChange={(e) => setCodigo(e.target.value)}
          />
        </div>

        <button className="button-base-100">Unirse a sala</button>
      </form>
    </div>
  );
}
