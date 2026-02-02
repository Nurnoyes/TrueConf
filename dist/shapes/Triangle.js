"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Triangle = void 0;
const Shape_1 = require("./Shape");
const ShapeEvent_1 = require("../events/ShapeEvent");
/**
 * Класс треугольника
 * @extends Shape
 */
class Triangle extends Shape_1.Shape {
    /**
     * Создает экземпляр треугольника
     * @param sideA - Длина стороны A
     * @param sideB - Длина стороны B
     * @param sideC - Длина стороны C
     * @throws {Error} Если стороны не образуют валидный треугольник
     */
    constructor(sideA, sideB, sideC) {
        super('Triangle');
        this.sideA = sideA;
        this.sideB = sideB;
        this.sideC = sideC;
        if (!this.isValidTriangle(sideA, sideB, sideC)) {
            throw new Error('Invalid triangle sides');
        }
    }
    /**
     * Проверяет валидность треугольника
     * @private
     * @param a - Длина стороны A
     * @param b - Длина стороны B
     * @param c - Длина стороны C
     * @returns {boolean} True если стороны образуют валидный треугольник
     */
    isValidTriangle(a, b, c) {
        return a > 0 && b > 0 && c > 0 &&
            a + b > c &&
            a + c > b &&
            b + c > a;
    }
    /**
     * Вычисляет площадь треугольника по формуле Герона
     * @returns {number} Площадь треугольника
     * @fires Triangle#area_calculated
     */
    calculateArea() {
        const perimeter = this.sideA + this.sideB + this.sideC;
        const s = perimeter / 2;
        const area = Math.sqrt(s * (s - this.sideA) * (s - this.sideB) * (s - this.sideC));
        this.dispatchEvent(new ShapeEvent_1.ShapeEvent(ShapeEvent_1.ShapeEvents.AREA_CALCULATED, {
            id: this.id,
            name: this.name,
            area,
            perimeter,
        }));
        return area;
    }
    /**
     * Вычисляет периметр треугольника
     * @returns {number} Периметр треугольника
     * @fires Triangle#perimeter_calculated
     */
    calculatePerimeter() {
        const perimeter = this.sideA + this.sideB + this.sideC;
        const s = perimeter / 2;
        const area = Math.sqrt(s * (s - this.sideA) * (s - this.sideB) * (s - this.sideC));
        this.dispatchEvent(new ShapeEvent_1.ShapeEvent(ShapeEvent_1.ShapeEvents.PERIMETER_CALCULATED, {
            id: this.id,
            name: this.name,
            area,
            perimeter,
        }));
        return perimeter;
    }
    /**
     * Проверяет, является ли треугольник прямоугольным
     * @returns {boolean} True если треугольник прямоугольный
     */
    isRightTriangle() {
        const sides = [this.sideA, this.sideB, this.sideC].sort((a, b) => a - b);
        return Math.abs(sides[2] ** 2 - (sides[0] ** 2 + sides[1] ** 2)) < 0.0001;
    }
    /**
     * Проверяет, является ли треугольник равносторонним
     * @returns {boolean} True если треугольник равносторонний
     */
    isEquilateral() {
        return (Math.abs(this.sideA - this.sideB) < 0.0001 &&
            Math.abs(this.sideB - this.sideC) < 0.0001);
    }
    /**
     * Проверяет валидность треугольника
     * @returns {Promise<boolean>} Promise с результатом проверки
     * @fires Triangle#validation_changed
     */
    async validate() {
        return new Promise((resolve) => {
            setTimeout(() => {
                const isValid = this.isValidTriangle(this.sideA, this.sideB, this.sideC);
                const perimeter = this.sideA + this.sideB + this.sideC;
                const s = perimeter / 2;
                const area = Math.sqrt(s * (s - this.sideA) * (s - this.sideB) * (s - this.sideC));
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
     * Получает длины всех сторон треугольника
     * @returns {[number, number, number]} Массив длин сторон [sideA, sideB, sideC]
     */
    getSides() {
        return [this.sideA, this.sideB, this.sideC];
    }
    /**
     * Создает копию треугольника
     * @returns {Triangle} Новый треугольник с такими же сторонами
     * @fires Triangle#cloned
     */
    clone() {
        const clone = new Triangle(this.sideA, this.sideB, this.sideC);
        const perimeter = this.sideA + this.sideB + this.sideC;
        const s = perimeter / 2;
        const area = Math.sqrt(s * (s - this.sideA) * (s - this.sideB) * (s - this.sideC));
        this.dispatchEvent(new ShapeEvent_1.ShapeEvent(ShapeEvent_1.ShapeEvents.CLONED, {
            id: this.id,
            name: this.name,
            area,
            perimeter,
        }));
        return clone;
    }
}
exports.Triangle = Triangle;
//# sourceMappingURL=Triangle.js.map