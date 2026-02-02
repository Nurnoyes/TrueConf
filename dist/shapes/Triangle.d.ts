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
     * @param sideA - Длина стороны A
     * @param sideB - Длина стороны B
     * @param sideC - Длина стороны C
     * @throws {Error} Если стороны не образуют валидный треугольник
     */
    constructor(sideA: number, sideB: number, sideC: number);
    /**
     * Проверяет валидность треугольника
     * @private
     * @param a - Длина стороны A
     * @param b - Длина стороны B
     * @param c - Длина стороны C
     * @returns {boolean} True если стороны образуют валидный треугольник
     */
    private isValidTriangle;
    /**
     * Вычисляет площадь треугольника по формуле Герона
     * @returns {number} Площадь треугольника
     * @fires Triangle#area_calculated
     */
    calculateArea(): number;
    /**
     * Вычисляет периметр треугольника
     * @returns {number} Периметр треугольника
     * @fires Triangle#perimeter_calculated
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
     * @fires Triangle#validation_changed
     */
    validate(): Promise<boolean>;
    /**
     * Получает длины всех сторон треугольника
     * @returns {[number, number, number]} Массив длин сторон [sideA, sideB, sideC]
     */
    getSides(): [number, number, number];
    /**
     * Создает копию треугольника
     * @returns {Triangle} Новый треугольник с такими же сторонами
     * @fires Triangle#cloned
     */
    clone(): Triangle;
}
//# sourceMappingURL=Triangle.d.ts.map