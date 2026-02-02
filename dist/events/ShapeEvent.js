"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShapeEvents = exports.ShapeEvent = void 0;
/**
 * События фигур
 */
class ShapeEvent extends Event {
    /**
     * Создает событие фигуры
     * @param type - Тип события
     * @param shapeData - Данные фигуры
     */
    constructor(type, shapeData) {
        super(type);
        this.shapeData = shapeData;
    }
}
exports.ShapeEvent = ShapeEvent;
// Типы событий
exports.ShapeEvents = {
    AREA_CALCULATED: 'area_calculated',
    PERIMETER_CALCULATED: 'perimeter_calculated',
    VALIDATION_CHANGED: 'validation_changed',
    CLONED: 'cloned',
};
//# sourceMappingURL=ShapeEvent.js.map