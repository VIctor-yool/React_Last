import ChampCard from "../molecules/ChampCard";
import champion from "./app/champion.js";

const ChampGrid = () => {
  // championData.data 객체에서 값만 배열로 변환
  const champions = Object.values(champion.data);

  return (
    <div className="grid grid-cols-6 gap-2 p-4 bg-gray-900">
      {champions.map((champ) => (
        <ChampCard
          key={champ.id}
          champ={{
            name: champ.name,
            image: `/champion/${champ.image.full}`, // public/champion 폴더에 이미지 저장 가정
          }}
        />
      ))}
    </div>
  );
};

export default ChampGrid;
