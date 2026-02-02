/**
 * События фигур
 */
export class ShapeEvent extends Event {
  /**
   * Создает событие фигуры
   * @param type - Тип события
   * @param shapeData - Данные фигуры
   */
  constructor(
    type: string,
    public readonly shapeData: {
      id: string;
      name: string;
      area: number;
      perimeter: number;
    }
  ) {
    super(type);
  }
}

// Типы событий
export const ShapeEvents = {
  AREA_CALCULATED: 'area_calculated',
  PERIMETER_CALCULATED: 'perimeter_calculated',
  VALIDATION_CHANGED: 'validation_changed',
  CLONED: 'cloned',
} as const;