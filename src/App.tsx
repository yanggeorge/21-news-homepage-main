import "./App.css";

import { useAtom } from "jotai";

import { scoreAtom } from "./atoms";
import JotaiDevTools from "./utils/jotai-devtools";

function App() {
  const [score, _] = useAtom(scoreAtom);
  console.log("🚀 ~ App.tsx:11 ~ App ~ score:", score);
  return (
    <>
      <JotaiDevTools />
      <main className="flex-1 grid place-items-center bg-green-200 py-8 px-4 md:py-32 md:px-0"></main>
    </>
  );
}

export default App;
