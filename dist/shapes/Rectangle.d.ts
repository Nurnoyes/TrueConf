import { Shape } from './Shape';
/**
 * Класс прямоугольника
 * @extends Shape
 */
export declare class Rectangle extends Shape {
    private width;
    private height;
    /**
     * Создает экземпляр прямоугольника
     * @param width - Ширина прямоугольника
     * @param height - Высота прямоугольника
     * @throws {Error} Если ширина или высота не положительные числа
     */
    constructor(width: number, height: number);
    /**
     * Вычисляет площадь прямоугольника
     * @returns {number} Площадь прямоугольника
     * @fires Rectangle#area_calculated
     */
    calculateArea(): number;
    /**
     * Вычисляет периметр прямоугольника
     * @returns {number} Периметр прямоугольника
     * @fires Rectangle#perimeter_calculated
     */
    calculatePerimeter(): number;
    /**
     * Проверяет, является ли прямоугольник квадратом
     * @returns {boolean} True если прямоугольник является квадратом
     */
    isSquare(): boolean;
    /**
     * Проверяет валидность прямоугольника
     * @returns {Promise<boolean>} Promise с результатом проверки
     * @fires Rectangle#validation_changed
     */
    validate(): Promise<boolean>;
    /**
     * Масштабирует прямоугольник
     * @param factor - Коэффициент масштабирования
     * @throws {Error} Если коэффициент не положительный
     */
    scale(factor: number): void;
    /**
     * Получает ширину прямоугольника
     * @returns {number} Ширина прямоугольника
     */
    getWidth(): number;
    /**
     * Получает высоту прямоугольника
     * @returns {number} Высота прямоугольника
     */
    getHeight(): number;
    /**
     * Создает копию прямоугольника
     * @returns {Rectangle} Новый прямоугольник с такими же параметрами
     * @fires Rectangle#cloned
     */
    clone(): Rectangle;
}
//# sourceMappingURL=Rectangle.d.ts.map