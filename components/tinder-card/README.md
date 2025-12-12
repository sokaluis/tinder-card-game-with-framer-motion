# TinderCard Components

Componentes reutilizables para crear un sistema de tarjetas tipo Tinder con animaciones fluidas usando Framer Motion.

## Componentes

### `TinderCardStack`

Componente principal que maneja el stack de tarjetas y las animaciones.

#### Props

```typescript
interface TinderCardStackProps<T extends TinderCardData> {
  cards: T[]; // Array de tarjetas a mostrar
  onSwipe: (direction: SwipeDirection, card: T, index: number) => void; // Callback cuando se desliza una tarjeta
  onStackEmpty?: () => void; // Callback cuando se acaban las tarjetas
  renderCard: (data: T, index: number, totalCards: number) => React.ReactNode; // Función para renderizar el contenido de cada tarjeta
  renderActions?: (props: ActionProps) => React.ReactNode; // Función opcional para renderizar botones de acción
  offsetBoundary?: number; // Distancia en px para activar el swipe (default: 150)
  dragElastic?: number; // Elasticidad del drag (default: 0.06 en desktop, 0.2 en mobile)
  className?: string; // Clases CSS adicionales
}
```

#### Ejemplo de uso

```tsx
import { TinderCardStack } from "@/components/tinder-card";

interface MyCard {
  id: number;
  title: string;
  description: string;
}

const cards: MyCard[] = [
  { id: 1, title: "Card 1", description: "Description 1" },
  { id: 2, title: "Card 2", description: "Description 2" },
];

function MyComponent() {
  const handleSwipe = (direction, card, index) => {
    console.log(`Swiped ${direction} on card:`, card);
  };

  const renderCard = (card, index, total) => (
    <div className="bg-white p-8 rounded-lg">
      <h2>{card.title}</h2>
      <p>{card.description}</p>
    </div>
  );

  return (
    <TinderCardStack
      cards={cards}
      onSwipe={handleSwipe}
      renderCard={renderCard}
    />
  );
}
```

## Tipos

### `TinderCardData`

Interfaz base que deben cumplir los datos de las tarjetas:

```typescript
interface TinderCardData {
  id: string | number; // ID único requerido
  [key: string]: any; // Cualquier otra propiedad
}
```

### `SwipeDirection`

```typescript
type SwipeDirection = "left" | "right";
```

### `DragBoundary`

```typescript
type DragBoundary = "left" | "right" | null;
```

## Características

- ✅ Drag & drop horizontal con Framer Motion
- ✅ Transformaciones reactivas (rotación, escala, posición)
- ✅ Cambio de color de fondo según la dirección del drag
- ✅ Animaciones de entrada/salida para el stack
- ✅ Botones de acción opcionales con feedback visual
- ✅ Totalmente tipado con TypeScript
- ✅ Responsive (ajusta elasticidad en mobile)

## Página de ejemplo

Ver `/app/cards-demo/page.tsx` para un ejemplo completo de implementación.

