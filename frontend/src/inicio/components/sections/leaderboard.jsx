export default function LeaderBoard({ sala }) {
  const jugadoresOrdenados = sala.jugadores.toSorted(
    (a, b) => b.puntos - a.puntos,
  );
  return (
    <section>
      <ul>
        {jugadoresOrdenados.map((jugador) => (
          <li>
            {jugador.nombre}
            {jugador.puntos}
          </li>
        ))}
      </ul>
    </section>
  );
}
