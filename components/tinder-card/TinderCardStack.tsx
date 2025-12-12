"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  TinderCardStackProps,
  SwipeDirection,
  DragBoundary,
  TinderCardData,
} from "./types";
import { TinderCard } from "./TinderCard";
import { defaultEasings, defaultThemeColors, defaultConfig } from "./config";

const defaultOffsetBoundary = defaultConfig.offsetBoundary;

export function TinderCardStack<T extends TinderCardData>({
  cards,
  onSwipe,
  onStackEmpty,
  renderCard,
  renderActions,
  offsetBoundary = defaultOffsetBoundary,
  dragElastic,
  className = "",
}: TinderCardStackProps<T>) {
  const [currentCards, setCurrentCards] = useState<T[]>(cards);
  const [direction, setDirection] = useState<SwipeDirection | "">("");
  const [isDragOffBoundary, setIsDragOffBoundary] =
    useState<DragBoundary>(null);
  const [cardDrivenProps, setCardDrivenProps] = useState({
    cardWrapperX: 0,
    buttonScaleLeft: 1,
    buttonScaleRight: 1,
    backgroundColor: defaultThemeColors.gameSwipe.neutral,
  });
  const [isDragging, setIsDragging] = useState(false);

  // Sincronizar cards cuando cambian desde fuera
  useEffect(() => {
    setCurrentCards(cards);
  }, [cards]);

  // Manejar el swipe
  const handleSwipe = (direction: SwipeDirection, card: T) => {
    const cardIndex = currentCards.findIndex((c) => c.id === card.id);
    onSwipe(direction, card, cardIndex);
    setDirection(direction);
  };

  // Efecto para remover la tarjeta después del swipe
  useEffect(() => {
    if (["left", "right"].includes(direction)) {
      setCurrentCards((prev) => prev.slice(0, -1));
      setDirection("");
    }
  }, [direction]);

  // Notificar cuando el stack está vacío
  useEffect(() => {
    if (currentCards.length === 0 && onStackEmpty) {
      onStackEmpty();
    }
  }, [currentCards.length, onStackEmpty]);

  // Variantes de animación para las tarjetas
  const cardVariants = {
    current: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.3, ease: defaultEasings.easeOutExpo },
    },
    upcoming: {
      opacity: 0.5,
      y: 67,
      scale: 0.9,
      transition: { duration: 0.3, ease: defaultEasings.easeOutExpo, delay: 0 },
    },
    remainings: {
      opacity: 0,
      y: 20,
      scale: 0.9,
    },
    exit: {
      opacity: 0,
      x: direction === "left" ? -300 : 300,
      y: 40,
      rotate: direction === "left" ? -20 : 20,
      transition: { duration: 0.3, ease: defaultEasings.easeOutExpo },
    },
  };

  const handleActionBtnClick = (btn: SwipeDirection) => {
    if (currentCards.length > 0) {
      const lastCard = currentCards[currentCards.length - 1];
      handleSwipe(btn, lastCard);
    }
  };

  if (currentCards.length === 0) {
    return null;
  }

  return (
    <motion.div
      className={`flex flex-col justify-center items-center overflow-hidden ${className} ${
        isDragging ? "cursor-grabbing" : ""
      }`}
      style={{ backgroundColor: cardDrivenProps.backgroundColor }}
    >
      <div className="flex flex-col gap-6 w-full items-center justify-center relative z-10">
        {/* Stack de tarjetas */}
        <div className="w-full aspect-[100/150] max-w-xs mb-[20px] relative z-10">
          <AnimatePresence>
            {currentCards.map((card, i) => {
              const isLast = i === currentCards.length - 1;
              const isUpcoming = i === currentCards.length - 2;

              return (
                <motion.div
                  key={`card-${card.id}`}
                  className="absolute inset-0"
                  variants={cardVariants}
                  initial="remainings"
                  animate={
                    isLast
                      ? "current"
                      : isUpcoming
                      ? "upcoming"
                      : "remainings"
                  }
                  exit="exit"
                >
                  <TinderCard
                    data={card}
                    index={i}
                    totalCards={currentCards.length}
                    isLast={isLast}
                    onSwipe={handleSwipe}
                    renderCard={renderCard}
                    offsetBoundary={offsetBoundary}
                    dragElastic={dragElastic}
                    onCardPropsChange={
                      isLast
                        ? (props) => {
                            setCardDrivenProps(props);
                          }
                        : undefined
                    }
                    onDragStateChange={
                      isLast
                        ? (dragging) => {
                            setIsDragging(dragging);
                          }
                        : undefined
                    }
                    onDragBoundaryChange={
                      isLast
                        ? (boundary) => {
                            setIsDragOffBoundary(boundary);
                          }
                        : undefined
                    }
                  />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Botones de acción */}
        {renderActions && (
          <div className="flex items-center justify-center w-full gap-4 relative z-10">
            {renderActions({
              onSwipeLeft: () => handleActionBtnClick("left"),
              onSwipeRight: () => handleActionBtnClick("right"),
              leftButtonScale: cardDrivenProps.buttonScaleLeft,
              rightButtonScale: cardDrivenProps.buttonScaleRight,
              isDragOffBoundary,
            })}
          </div>
        )}
      </div>
    </motion.div>
  );
}

