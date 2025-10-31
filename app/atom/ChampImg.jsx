const ChampImg = ({ src }) => {
  return (
    <div>
      <img
        src={src}
        className="grid grid-cols-6 w-3 h-3 object-cover rounded"
      ></img>
    </div>
  );
};

export default ChampImg;
