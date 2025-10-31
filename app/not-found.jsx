import GoHome from "@/src/GoHome";

const notfound = () => {
  return (
    <div className="flex flex-col">
      <span>그런 페이지 없습니다</span>
      <GoHome />
    </div>
  );
};

export default notfound;
