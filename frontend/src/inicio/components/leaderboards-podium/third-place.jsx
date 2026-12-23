import Third from "../../../assets/3rd.svg";
export default function ThirdPlace({ jugador }) {
  return (
    <article className="flex justify-center">
      <div className="w-full flex flex-col items-center gap-2 absolute top-12">
        <img className="w-20" src={Third} alt="" />
        <p className="text-lg text-zinc-300"> {jugador}</p>
      </div>
    </article>
  );
}
