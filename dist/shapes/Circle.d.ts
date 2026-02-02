import { Shape } from './Shape';
/**
 * Класс круга
 * @extends Shape
 */
export declare class Circle extends Shape {
    private radius;
    /**
     * Создает экземпляр круга
     * @param radius - Радиус круга
     * @throws {Error} Если радиус не положительное число
     */
    constructor(radius: number);
    /**
     * Вычисляет площадь круга
     * @returns {number} Площадь круга
     * @fires Circle#area_calculated
     */
    calculateArea(): number;
    /**
     * Вычисляет периметр (длину окружности) круга
     * @returns {number} Длина окружности
     * @fires Circle#perimeter_calculated
     */
    calculatePerimeter(): number;
    /**
     * Вычисляет диаметр круга
     * @returns {number} Диаметр круга
     */
    calculateDiameter(): number;
    /**
     * Проверяет валидность круга
     * @returns {Promise<boolean>} Promise с результатом проверки
     * @fires Circle#validation_changed
     */
    validate(): Promise<boolean>;
    /**
     * Получает радиус круга
     * @returns {number} Радиус круга
     */
    getRadius(): number;
    /**
     * Масштабирует круг
     * @param factor - Коэффициент масштабирования
     * @throws {Error} Если коэффициент не положительный
     */
    scale(factor: number): void;
    /**
     * Создает копию круга
     * @returns {Circle} Новый круг с таким же радиусом
     * @fires Circle#cloned
     */
    clone(): Circle;
}
//# sourceMappingURL=Circle.d.ts.map