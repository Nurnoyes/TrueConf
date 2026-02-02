import { Shape } from './Shape';
import { Rectangle } from './Rectangle';
import { Triangle } from './Triangle';
import { Circle } from './Circle';
/**
 * Фабрика для создания геометрических фигур
 */
export declare class ShapeFactory {
    /**
     * Создает прямоугольник
     * @param width - Ширина прямоугольника
     * @param height - Высота прямоугольника
     * @returns {Rectangle} Экземпляр прямоугольника
     * @throws {Error} Если ширина или высота не положительные числа
     */
    static createRectangle(width: number, height: number): Rectangle;
    /**
     * Создает треугольник
     * @param sideA - Длина стороны A
     * @param sideB - Длина стороны B
     * @param sideC - Длина стороны C
     * @returns {Triangle} Экземпляр треугольника
     * @throws {Error} Если стороны не образуют валидный треугольник
     */
    static createTriangle(sideA: number, sideB: number, sideC: number): Triangle;
    /**
     * Создает круг
     * @param radius - Радиус круга
     * @returns {Circle} Экземпляр круга
     * @throws {Error} Если радиус не положительное число
     */
    static createCircle(radius: number): Circle;
    /**
     * Создает фигуру по названию и параметрам
     * @param shapeName - Название фигуры (rectangle, triangle, circle)
     * @param params - Параметры фигуры
     * @returns {Shape} Экземпляр фигуры
     * @throws {Error} Если фигура не поддерживается или параметры неверные
     * @example
     * ```typescript
     * // Создание прямоугольника
     * const rect = ShapeFactory.createShape('rectangle', [5, 10]);
     *
     * // Создание треугольника
     * const tri = ShapeFactory.createShape('triangle', [3, 4, 5]);
     *
     * // Создание круга
     * const circ = ShapeFactory.createShape('circle', [7]);
     * ```
     */
    static createShape(shapeName: string, params: number[]): Shape;
}
//# sourceMappingURL=ShapeFactory.d.ts.map