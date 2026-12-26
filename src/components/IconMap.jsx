import React from 'react';
import {
  Brush,
  Palette,
  PenTool,
  BookOpen,
  Sparkles,
  Gift,
  Pencil,
  Camera,
  ShoppingBag,
  Flower2,
  Home,
} from 'lucide-react';

export function CategoryIcon({ name, size = 18, strokeWidth = 1.9 }) {
  const props = { size, strokeWidth };
  switch (name) {
    case 'brush':
      return <Brush {...props} />;
    case 'palette':
      return <Palette {...props} />;
    case 'pen-tool':
      return <PenTool {...props} />;
    case 'book-open':
      return <BookOpen {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'gift':
      return <Gift {...props} />;
    case 'pencil':
      return <Pencil {...props} />;
    case 'camera':
      return <Camera {...props} />;
    case 'shopping-bag':
      return <ShoppingBag {...props} />;
    case 'flower':
      return <Flower2 {...props} />;
    case 'home':
    default:
      return <Home {...props} />;
  }
}
