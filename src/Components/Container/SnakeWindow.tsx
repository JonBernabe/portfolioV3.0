import { useState } from "react";

const SnakeGameLink = "https://simplewebgame-one.vercel.app/";

export default function SnakeWindow() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="fixed bottom-6 left-6 z-30 hidden md:block">
      {isOpen && (
        <iframe
          src={SnakeGameLink}
          title="Snake game"
          className="mb-2 aspect-[7/8] h-[min(480px,70dvh)] rounded-md border border-wood"
        />
      )}
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((o) => !o)}
        className="plank px-3 py-2 font-display text-xs font-bold"
      >
        {isOpen ? "CLOSE GAME" : "PLAY SNAKE"}
      </button>
    </div>
  );
}
