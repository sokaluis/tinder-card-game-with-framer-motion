"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { TinderCardStack, SwipeDirection } from "@/components/tinder-card";
import { BgPattern } from "@/components/ui";
import SvgIconAnswerBad from "@/components/svg/icon-answer-bad.svg";
import SvgIconAnswerGood from "@/components/svg/icon-answer-good.svg";
import { DragBoundary } from "@/components/tinder-card";

// Tipo de datos para las tarjetas de ejemplo
interface DemoCard {
  id: number;
  title: string;
  description: string;
  color: string;
}

// Datos de ejemplo
const initialCards: DemoCard[] = [
  {
    id: 1,
    title: "Tarjeta 1",
    description: "Esta es la primera tarjeta de ejemplo",
    color: "bg-blue-500",
  },
  {
    id: 2,
    title: "Tarjeta 2",
    description: "Esta es la segunda tarjeta de ejemplo",
    color: "bg-green-500",
  },
  {
    id: 3,
    title: "Tarjeta 3",
    description: "Esta es la tercera tarjeta de ejemplo",
    color: "bg-purple-500",
  },
  {
    id: 4,
    title: "Tarjeta 4",
    description: "Esta es la cuarta tarjeta de ejemplo",
    color: "bg-red-500",
  },
  {
    id: 5,
    title: "Tarjeta 5",
    description: "Esta es la quinta tarjeta de ejemplo",
    color: "bg-yellow-500",
  },
];

export default function CardsDemoPage() {
  const [cards, setCards] = useState<DemoCard[]>(initialCards);
  const [swipedCards, setSwipedCards] = useState<Array<{ card: DemoCard; direction: SwipeDirection }>>([]);

  const handleSwipe = (
    direction: SwipeDirection,
    card: DemoCard,
    index: number
  ) => {
    console.log(`Swiped ${direction} on card:`, card);
    setSwipedCards((prev) => [...prev, { card, direction }]);
  };

  const handleStackEmpty = () => {
    console.log("Stack is empty!");
  };

  const handleReplay = () => {
    setCards(initialCards);
    setSwipedCards([]);
  };

  // Renderizar el contenido de cada tarjeta
  const renderCard = (card: DemoCard, index: number, totalCards: number) => {
    return (
      <div className="bg-white p-8 rounded-lg text-center w-full h-full flex flex-col items-center justify-center shadow-card">
        <div className={`w-24 h-24 rounded-full ${card.color} mb-4`} />
        <h2 className="text-2xl font-bold mb-2">{card.title}</h2>
        <p className="text-gray-600 mb-4">{card.description}</p>
        <div className="text-sm text-gray-400">
          {index + 1} / {totalCards}
        </div>
      </div>
    );
  };

  // Renderizar los botones de acción
  const renderActions = ({
    onSwipeLeft,
    onSwipeRight,
    leftButtonScale,
    rightButtonScale,
    isDragOffBoundary,
  }: {
    onSwipeLeft: () => void;
    onSwipeRight: () => void;
    leftButtonScale: number;
    rightButtonScale: number;
    isDragOffBoundary: DragBoundary;
  }) => {
    return (
      <>
        <motion.button
          onClick={onSwipeLeft}
          whileTap={{ scale: 0.9 }}
        >
          <motion.div
            className="flex items-center justify-center w-[60px] h-[60px] rounded-full bg-answerBad-500 shadow"
            style={{ scale: leftButtonScale }}
          >
            <SvgIconAnswerBad
              className={`w-[24px] h-[24px] duration-100 ease-out ${
                isDragOffBoundary === "left"
                  ? "text-white"
                  : "text-[#701823]"
              }`}
            />
          </motion.div>
        </motion.button>
        <motion.button
          onClick={onSwipeRight}
          whileTap={{ scale: 0.9 }}
        >
          <motion.div
            className="flex items-center justify-center w-[60px] h-[60px] rounded-full bg-answerGood-500 shadow"
            style={{ scale: rightButtonScale }}
          >
            <SvgIconAnswerGood
              className={`w-[24px] h-[24px] duration-100 ease-out ${
                isDragOffBoundary === "right"
                  ? "text-white"
                  : "text-[#2C5B10]"
              }`}
            />
          </motion.div>
        </motion.button>
      </>
    );
  };

  return (
    <main className="min-h-screen h-full mx-auto bg-gameSwipe-neutral">
      <BgPattern />
      <div className="relative z-10 flex p-5 min-h-screen h-full flex-col items-center justify-center">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Tinder Cards Demo</h1>
          <p className="text-gray-600 mb-2">
            Desliza las tarjetas o usa los botones
          </p>
          <p className="text-sm text-gray-500">
            Tarjetas deslizadas: {swipedCards.length} / {initialCards.length}
          </p>
        </div>

        <div className="w-full max-w-md">
          {cards.length > 0 ? (
            <TinderCardStack
              cards={cards}
              onSwipe={handleSwipe}
              onStackEmpty={handleStackEmpty}
              renderCard={renderCard}
              renderActions={renderActions}
              className="min-h-[500px]"
            />
          ) : (
            <div className="text-center py-20">
              <h2 className="text-2xl font-bold mb-4">¡Todas las tarjetas deslizadas!</h2>
              <motion.button
                onClick={handleReplay}
                whileTap={{ scale: 0.9 }}
                className="bg-blue-500 text-white px-6 py-3 rounded-lg font-medium"
              >
                Replay
              </motion.button>
            </div>
          )}
        </div>

        {/* Historial de swipes */}
        {swipedCards.length > 0 && (
          <div className="mt-8 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-2">Historial:</h3>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {swipedCards.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white p-2 rounded text-sm flex justify-between"
                >
                  <span>{item.card.title}</span>
                  <span
                    className={
                      item.direction === "right"
                        ? "text-answerGood-500"
                        : "text-answerBad-500"
                    }
                  >
                    {item.direction === "right" ? "→" : "←"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

