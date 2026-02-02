"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Rectangle = void 0;
const Shape_1 = require("./Shape");
const ShapeEvent_1 = require("../events/ShapeEvent");
/**
 * Класс прямоугольника
 * @extends Shape
 */
class Rectangle extends Shape_1.Shape {
    /**
     * Создает экземпляр прямоугольника
     * @param width - Ширина прямоугольника
     * @param height - Высота прямоугольника
     * @throws {Error} Если ширина или высота не положительные числа
     */
    constructor(width, height) {
        super('Rectangle');
        this.width = width;
        this.height = height;
        if (width <= 0 || height <= 0) {
            throw new Error('Width and height must be positive numbers');
        }
    }
    /**
     * Вычисляет площадь прямоугольника
     * @returns {number} Площадь прямоугольника
     * @fires Rectangle#area_calculated
     */
    calculateArea() {
        const area = this.width * this.height;
        const perimeter = 2 * (this.width + this.height);
        this.dispatchEvent(new ShapeEvent_1.ShapeEvent(ShapeEvent_1.ShapeEvents.AREA_CALCULATED, {
            id: this.id,
            name: this.name,
            area,
            perimeter,
        }));
        return area;
    }
    /**
     * Вычисляет периметр прямоугольника
     * @returns {number} Периметр прямоугольника
     * @fires Rectangle#perimeter_calculated
     */
    calculatePerimeter() {
        const perimeter = 2 * (this.width + this.height);
        const area = this.width * this.height;
        this.dispatchEvent(new ShapeEvent_1.ShapeEvent(ShapeEvent_1.ShapeEvents.PERIMETER_CALCULATED, {
            id: this.id,
            name: this.name,
            area,
            perimeter,
        }));
        return perimeter;
    }
    /**
     * Проверяет, является ли прямоугольник квадратом
     * @returns {boolean} True если прямоугольник является квадратом
     */
    isSquare() {
        return this.width === this.height;
    }
    /**
     * Проверяет валидность прямоугольника
     * @returns {Promise<boolean>} Promise с результатом проверки
     * @fires Rectangle#validation_changed
     */
    async validate() {
        return new Promise((resolve) => {
            setTimeout(() => {
                const isValid = this.width > 0 && this.height > 0;
                this.dispatchEvent(new ShapeEvent_1.ShapeEvent(ShapeEvent_1.ShapeEvents.VALIDATION_CHANGED, {
                    id: this.id,
                    name: this.name,
                    area: this.width * this.height,
                    perimeter: 2 * (this.width + this.height),
                }));
                resolve(isValid);
            }, 100);
        });
    }
    /**
     * Масштабирует прямоугольник
     * @param factor - Коэффициент масштабирования
     * @throws {Error} Если коэффициент не положительный
     */
    scale(factor) {
        if (factor <= 0) {
            throw new Error('Scale factor must be positive');
        }
        this.width *= factor;
        this.height *= factor;
    }
    /**
     * Получает ширину прямоугольника
     * @returns {number} Ширина прямоугольника
     */
    getWidth() {
        return this.width;
    }
    /**
     * Получает высоту прямоугольника
     * @returns {number} Высота прямоугольника
     */
    getHeight() {
        return this.height;
    }
    /**
     * Создает копию прямоугольника
     * @returns {Rectangle} Новый прямоугольник с такими же параметрами
     * @fires Rectangle#cloned
     */
    clone() {
        const clone = new Rectangle(this.width, this.height);
        this.dispatchEvent(new ShapeEvent_1.ShapeEvent(ShapeEvent_1.ShapeEvents.CLONED, {
            id: this.id,
            name: this.name,
            area: this.width * this.height,
            perimeter: 2 * (this.width + this.height),
        }));
        return clone;
    }
}
exports.Rectangle = Rectangle;
//# sourceMappingURL=Rectangle.js.map