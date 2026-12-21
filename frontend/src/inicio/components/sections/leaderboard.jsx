export default function LeaderBoard({ sala }) {
  const jugadoresOrdenados = sala.jugadores.toSorted(
    (a, b) => b.puntos - a.puntos,
  );
  return (
    <section>
      <table>
        <thead>
          <tr>
            <th>Posición</th>
            <th>Jugador</th>
            <th>Puntaje</th>
          </tr>
        </thead>

        <tbody>
          {jugadoresOrdenados.map((jugador, index) => (
            <tr key={jugador.id}>
              <td>{index + 1}</td>
              <td>{jugador.nombre}</td>
              <td>{jugador.puntos}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
