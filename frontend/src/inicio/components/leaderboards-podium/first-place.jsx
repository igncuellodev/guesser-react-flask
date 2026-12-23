import First from "../../../assets/1st.svg";

export default function FirstPlace({ jugador }) {
  return (
    <article className="flex justify-center">
      <div className="w-full flex flex-col items-center gap-2">
        <img className="w-20" src={First} alt="" />
        <p className="text-2xl text-zinc-300">{jugador}</p>
      </div>
    </article>
  );
}
