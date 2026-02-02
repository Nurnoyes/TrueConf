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
     */
    calculateArea(): number;
    /**
     * Вычисляет периметр прямоугольника
     * @returns {number} Периметр прямоугольника
     */
    calculatePerimeter(): number;
    /**
     * Проверяет, является ли прямоугольник квадратом
     * @returns {boolean} True если квадрат
     */
    isSquare(): boolean;
    /**
     * Проверяет валидность прямоугольника
     * @returns {Promise<boolean>} Promise с результатом проверки
     */
    validate(): Promise<boolean>;
    /**
     * Масштабирует прямоугольник
     * @param factor - Коэффициент масштабирования
     */
    scale(factor: number): void;
    /**
     * Получает ширину прямоугольника
     * @returns {number} Ширина
     */
    getWidth(): number;
    /**
     * Получает высоту прямоугольника
     * @returns {number} Высота
     */
    getHeight(): number;
    /**
     * Клонирует прямоугольник
     * @returns {Rectangle} Новый прямоугольник
     */
    clone(): Rectangle;
}
//# sourceMappingURL=Rectange.d.ts.map