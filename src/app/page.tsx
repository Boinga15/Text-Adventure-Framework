import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div>
      <div>
        <p className="text-center text-3xl mt-4">Text Adventure Game</p>
      </div>
      <div className="absolute top-0 w-full h-screen grid grid-rows-[auto_1fr]">
        <div className="flex items-center justify-center w-full h-screen">
          <a href="game">
            <Button className="h-[80px] w-[300px] bg-green-600 hover:bg-green-800" variant="default">
              <p className="text-3xl">Start Game</p>
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
}
