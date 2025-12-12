import { ReactNode } from "react";

export type SwipeDirection = "left" | "right";

export type DragBoundary = "left" | "right" | null;

export interface TinderCardData {
  id: string | number;
  [key: string]: any; // Permite cualquier propiedad adicional
}

export interface TinderCardProps<T extends TinderCardData> {
  data: T;
  index: number;
  totalCards: number;
  isLast: boolean;
  onSwipe: (direction: SwipeDirection, data: T) => void;
  renderCard: (data: T, index: number, totalCards: number) => ReactNode;
  offsetBoundary?: number;
  dragElastic?: number;
}

export interface TinderCardStackProps<T extends TinderCardData> {
  cards: T[];
  onSwipe: (direction: SwipeDirection, card: T, index: number) => void;
  onStackEmpty?: () => void;
  renderCard: (data: T, index: number, totalCards: number) => ReactNode;
  renderActions?: (props: {
    onSwipeLeft: () => void;
    onSwipeRight: () => void;
    leftButtonScale: number;
    rightButtonScale: number;
    isDragOffBoundary: DragBoundary;
  }) => ReactNode;
  offsetBoundary?: number;
  dragElastic?: number;
  className?: string;
}

export interface CardDrivenProps {
  cardWrapperX: number;
  buttonScaleLeft: number;
  buttonScaleRight: number;
  backgroundColor: string;
}

