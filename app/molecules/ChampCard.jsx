import ChampImg from "../atom/ChampImg";
import ChampName from "../atom/ChampName";

const ChampCard = ({ champ }) => (
  <div className="flex flex-col items-center m-1">
    <ChampImg src={champ.image} />
    <ChampName name={champ.name} />
  </div>
);
