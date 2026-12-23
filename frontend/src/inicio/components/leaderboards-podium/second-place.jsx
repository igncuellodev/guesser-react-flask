import Second from "../../../assets/2nd.svg";

export default function SecondPlace({ jugador }) {
  return (
    <article className="flex justify-center">
      <div className="w-full flex flex-col items-center gap-2 absolute top-10">
        <img className="w-20" src={Second} alt="" />
        <p className="text-xl text-zinc-300">{jugador}</p>
      </div>
    </article>
  );
}
