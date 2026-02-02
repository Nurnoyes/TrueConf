/**
 * События фигур
 */
export declare class ShapeEvent extends Event {
    readonly shapeData: {
        id: string;
        name: string;
        area: number;
        perimeter: number;
    };
    /**
     * Создает событие фигуры
     * @param type - Тип события
     * @param shapeData - Данные фигуры
     */
    constructor(type: string, shapeData: {
        id: string;
        name: string;
        area: number;
        perimeter: number;
    });
}
export declare const ShapeEvents: {
    readonly AREA_CALCULATED: "area_calculated";
    readonly PERIMETER_CALCULATED: "perimeter_calculated";
    readonly VALIDATION_CHANGED: "validation_changed";
    readonly CLONED: "cloned";
};
//# sourceMappingURL=ShapeEvent.d.ts.map