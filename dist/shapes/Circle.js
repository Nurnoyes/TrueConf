"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Circle = void 0;
const Shape_1 = require("./Shape");
const ShapeEvent_1 = require("../events/ShapeEvent");
/**
 * Класс круга
 * @extends Shape
 */
class Circle extends Shape_1.Shape {
    /**
     * Создает экземпляр круга
     * @param radius - Радиус круга
     * @throws {Error} Если радиус не положительное число
     */
    constructor(radius) {
        super('Circle');
        this.radius = radius;
        if (radius <= 0) {
            throw new Error('Radius must be a positive number');
        }
    }
    /**
     * Вычисляет площадь круга
     * @returns {number} Площадь круга
     * @fires Circle#area_calculated
     */
    calculateArea() {
        const area = Math.PI * this.radius ** 2;
        const perimeter = 2 * Math.PI * this.radius;
        this.dispatchEvent(new ShapeEvent_1.ShapeEvent(ShapeEvent_1.ShapeEvents.AREA_CALCULATED, {
            id: this.id,
            name: this.name,
            area,
            perimeter,
        }));
        return area;
    }
    /**
     * Вычисляет периметр (длину окружности) круга
     * @returns {number} Длина окружности
     * @fires Circle#perimeter_calculated
     */
    calculatePerimeter() {
        const perimeter = 2 * Math.PI * this.radius;
        const area = Math.PI * this.radius ** 2;
        this.dispatchEvent(new ShapeEvent_1.ShapeEvent(ShapeEvent_1.ShapeEvents.PERIMETER_CALCULATED, {
            id: this.id,
            name: this.name,
            area,
            perimeter,
        }));
        return perimeter;
    }
    /**
     * Вычисляет диаметр круга
     * @returns {number} Диаметр круга
     */
    calculateDiameter() {
        return 2 * this.radius;
    }
    /**
     * Проверяет валидность круга
     * @returns {Promise<boolean>} Promise с результатом проверки
     * @fires Circle#validation_changed
     */
    async validate() {
        return new Promise((resolve) => {
            setTimeout(() => {
                const isValid = this.radius > 0;
                const area = Math.PI * this.radius ** 2;
                const perimeter = 2 * Math.PI * this.radius;
                this.dispatchEvent(new ShapeEvent_1.ShapeEvent(ShapeEvent_1.ShapeEvents.VALIDATION_CHANGED, {
                    id: this.id,
                    name: this.name,
                    area,
                    perimeter,
                }));
                resolve(isValid);
            }, 100);
        });
    }
    /**
     * Получает радиус круга
     * @returns {number} Радиус круга
     */
    getRadius() {
        return this.radius;
    }
    /**
     * Масштабирует круг
     * @param factor - Коэффициент масштабирования
     * @throws {Error} Если коэффициент не положительный
     */
    scale(factor) {
        if (factor <= 0) {
            throw new Error('Scale factor must be positive');
        }
        this.radius *= factor;
    }
    /**
     * Создает копию круга
     * @returns {Circle} Новый круг с таким же радиусом
     * @fires Circle#cloned
     */
    clone() {
        const clone = new Circle(this.radius);
        const area = Math.PI * this.radius ** 2;
        const perimeter = 2 * Math.PI * this.radius;
        this.dispatchEvent(new ShapeEvent_1.ShapeEvent(ShapeEvent_1.ShapeEvents.CLONED, {
            id: this.id,
            name: this.name,
            area,
            perimeter,
        }));
        return clone;
    }
}
exports.Circle = Circle;
//# sourceMappingURL=Circle.js.map