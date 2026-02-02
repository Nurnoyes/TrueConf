import { Rectangle } from '../shapes/Rectangle';
import { Triangle } from '../shapes/Triangle';
import { Circle } from '../shapes/Circle';
/**
 * Тип для всех возможных фигур
 */
export type ShapeType = Rectangle | Triangle | Circle;
/**
 * Интерфейс для сериализованной фигуры
 */
export interface SerializedShape {
    type: string;
    id: string;
    name: string;
    parameters: Record<string, number>;
    area: number;
    perimeter: number;
    createdAt: string;
}
//# sourceMappingURL=ShapeType.d.ts.map