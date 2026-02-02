// Экспорт базовых классов и интерфейсов
export { Shape } from './shapes/Shape';
export { ShapeEvent, ShapeEvents } from './events/ShapeEvent';

// Экспорт конкретных фигур
export { Rectangle } from './shapes/Rectangle';
export { Triangle } from './shapes/Triangle';
export { Circle } from './shapes/Circle';

// Экспорт фабрики
export { ShapeFactory } from './shapes/ShapeFactory';

// Экспорт типов
export type { ShapeType } from './types/ShapeType';