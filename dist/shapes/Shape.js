"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Shape = void 0;
/**
 * Базовый абстрактный класс для всех геометрических фигур
 * @abstract
 * @extends EventTarget
 */
class Shape extends EventTarget {
    /**
     * Создает экземпляр фигуры
     * @param name - Название фигуры
     */
    constructor(name) {
        super();
        this.name = name;
        this.id = Math.random().toString(36).substring(2, 9);
        this.createdAt = new Date();
    }
    /**
     * Возвращает строковое представление фигуры
     * @returns {string} Строковое представление
     */
    toString() {
        return `${this.name} (ID: ${this.id}, Created: ${this.createdAt.toISOString()})`;
    }
}
exports.Shape = Shape;
//# sourceMappingURL=Shape.js.map