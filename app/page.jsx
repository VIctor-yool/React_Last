import Image from "next/image";
import ChampGrid from "./organism/ChampGrid";

export default function Page() {
  return (
    <main className="min-h-screen flex justify-center items-center bg-gray-800">
      <ChampGrid />
    </main>
  );
}
