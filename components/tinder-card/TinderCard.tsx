"use client";

import { useState, useEffect } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import {
  TinderCardProps,
  SwipeDirection,
  DragBoundary,
  CardDrivenProps,
} from "./types";
import { defaultThemeColors, defaultConfig } from "./config";

const defaultOffsetBoundary = defaultConfig.offsetBoundary;
const defaultDragElastic = defaultConfig.dragElastic.desktop;

export function TinderCard<T extends { id: string | number }>({
  data,
  index,
  totalCards,
  isLast,
  onSwipe,
  renderCard,
  offsetBoundary = defaultOffsetBoundary,
  dragElastic,
  onCardPropsChange,
  onDragStateChange,
  onDragBoundaryChange,
}: TinderCardProps<T> & {
  onCardPropsChange?: (props: CardDrivenProps) => void;
  onDragStateChange?: (isDragging: boolean) => void;
  onDragBoundaryChange?: (boundary: DragBoundary) => void;
}) {
  const [isDragging, setIsDragging] = useState(false);
  const [isDragOffBoundary, setIsDragOffBoundary] =
    useState<DragBoundary>(null);

  const x = useMotionValue(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= defaultConfig.breakpoints.mobile);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Transformaciones basadas en la posición X
  const inputX = [offsetBoundary * -1, 0, offsetBoundary];
  const outputX = [-200, 0, 200];
  const outputY = [50, 0, 50];
  const outputRotate = [-40, 0, 40];
  const outputActionScaleLeft = [3, 1, 0.3];
  const outputActionScaleRight = [0.3, 1, 3];
  const outputMainBgColor = [
    defaultThemeColors.gameSwipe.left,
    defaultThemeColors.gameSwipe.neutral,
    defaultThemeColors.gameSwipe.right,
  ];

  const drivenX = useTransform(x, inputX, outputX);
  const drivenY = useTransform(x, inputX, outputY);
  const drivenRotation = useTransform(x, inputX, outputRotate);
  const drivenActionLeftScale = useTransform(
    x,
    inputX,
    outputActionScaleLeft
  );
  const drivenActionRightScale = useTransform(
    x,
    inputX,
    outputActionScaleRight
  );
  const drivenBg = useTransform(x, [-20, 0, 20], outputMainBgColor);

  // Actualizar props cuando cambia la posición
  useMotionValueEvent(x, "change", (latest) => {
    const props = {
      cardWrapperX: latest,
      buttonScaleLeft: drivenActionLeftScale.get(),
      buttonScaleRight: drivenActionRightScale.get(),
      backgroundColor: drivenBg.get(),
    };
    if (isLast && onCardPropsChange) {
      onCardPropsChange(props);
    }
  });

  const handleDragStart = () => {
    setIsDragging(true);
    if (isLast && onDragStateChange) {
      onDragStateChange(true);
    }
  };

  const handleDrag = (_: any, info: any) => {
    const offset = info.offset.x;
    let newBoundary: DragBoundary = null;

    if (offset < 0 && offset < offsetBoundary * -1) {
      newBoundary = "left";
    } else if (offset > 0 && offset > offsetBoundary) {
      newBoundary = "right";
    }

    setIsDragOffBoundary(newBoundary);
    if (isLast && onDragBoundaryChange) {
      onDragBoundaryChange(newBoundary);
    }
  };

  const handleDragEnd = (_: any, info: any) => {
    setIsDragging(false);
    setIsDragOffBoundary(null);
    if (isLast) {
      if (onDragStateChange) onDragStateChange(false);
      if (onDragBoundaryChange) onDragBoundaryChange(null);
    }

    const isOffBoundary =
      info.offset.x > offsetBoundary || info.offset.x < -offsetBoundary;
    const direction: SwipeDirection = info.offset.x > 0 ? "right" : "left";

    if (isOffBoundary) {
      onSwipe(direction, data);
    }
  };

  const effectiveDragElastic =
    dragElastic !== undefined
      ? dragElastic
      : isMobile
      ? defaultConfig.dragElastic.mobile
      : defaultDragElastic;

  return (
    <div className="relative w-full h-full">
      {/* Card visual con transformaciones */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          y: drivenY,
          rotate: drivenRotation,
          x: drivenX,
        }}
      >
        {renderCard(data, index, totalCards)}
      </motion.div>

      {/* Área de drag invisible */}
      <motion.div
        className={`absolute inset-0 ${
          !isDragging ? "hover:cursor-grab" : "cursor-grabbing"
        }`}
        drag="x"
        dragSnapToOrigin
        dragElastic={effectiveDragElastic}
        dragConstraints={{ left: 0, right: 0 }}
        dragTransition={{ bounceStiffness: 1000, bounceDamping: 50 }}
        onDragStart={handleDragStart}
        onDrag={handleDrag}
        onDragEnd={handleDragEnd}
        style={{ x }}
      />
    </div>
  );
}

