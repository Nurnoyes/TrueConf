import { Shape } from './Shape';
/**
 * Класс треугольника
 * @extends Shape
 */
export declare class Triangle extends Shape {
    private sideA;
    private sideB;
    private sideC;
    /**
     * Создает экземпляр треугольника
     * @param sideA - Сторона A
     * @param sideB - Сторона B
     * @param sideC - Сторона C
     * @throws {Error} Если треугольник невалиден
     */
    constructor(sideA: number, sideB: number, sideC: number);
    /**
     * Проверяет валидность треугольника
     * @private
     */
    private isValidTriangle;
    /**
     * Вычисляет площадь треугольника по формуле Герона
     * @returns {number} Площадь треугольника
     */
    calculateArea(): number;
    /**
     * Вычисляет периметр треугольника
     * @returns {number} Периметр треугольника
     */
    calculatePerimeter(): number;
    /**
     * Проверяет, является ли треугольник прямоугольным
     * @returns {boolean} True если треугольник прямоугольный
     */
    isRightTriangle(): boolean;
    /**
     * Проверяет, является ли треугольник равносторонним
     * @returns {boolean} True если треугольник равносторонний
     */
    isEquilateral(): boolean;
    /**
     * Проверяет валидность треугольника
     * @returns {Promise<boolean>} Promise с результатом проверки
     */
    validate(): Promise<boolean>;
    /**
     * Получает стороны треугольника
     * @returns {[number, number, number]} Массив сторон
     */
    getSides(): [number, number, number];
    /**
     * Клонирует треугольник
     * @returns {Triangle} Новый треугольник
     */
    clone(): Triangle;
}
//# sourceMappingURL=Triange.d.ts.map