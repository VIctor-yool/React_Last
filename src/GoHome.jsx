"use client";
import { useState } from "react";
import Link from "next/link";

const GoHome = () => {
  const [num, setNum] = useState(0);
  return (
    <div>
      <Link className="text=[30px]" href={"/"}>
        메인 페이지 돌아가기
      </Link>
      <button
        onClick={() => {
          setNum((v) => v + 1);
        }}
        className="text=3xl"
      >
        {num}
      </button>
    </div>
  );
};

export default GoHome;
