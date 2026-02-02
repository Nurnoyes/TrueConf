/**
 * Базовый абстрактный класс для всех геометрических фигур
 * @abstract
 * @extends EventTarget
 */
export declare abstract class Shape extends EventTarget {
    readonly name: string;
    /**
     * Уникальный идентификатор фигуры
     * @readonly
     */
    readonly id: string;
    /**
     * Время создания фигуры
     * @readonly
     */
    readonly createdAt: Date;
    /**
     * Создает экземпляр фигуры
     * @param name - Название фигуры
     */
    constructor(name: string);
    /**
     * Вычисляет площадь фигуры
     * @abstract
     * @returns {number} Площадь фигуры
     */
    abstract calculateArea(): number;
    /**
     * Вычисляет периметр фигуры
     * @abstract
     * @returns {number} Периметр фигуры
     */
    abstract calculatePerimeter(): number;
    /**
     * Проверяет, является ли фигура валидной
     * @abstract
     * @returns {Promise<boolean>} Promise с результатом проверки
     */
    abstract validate(): Promise<boolean>;
    /**
     * Возвращает строковое представление фигуры
     * @returns {string} Строковое представление
     */
    toString(): string;
    /**
     * Клонирует фигуру
     * @abstract
     * @returns {Shape} Новая фигура
     */
    abstract clone(): Shape;
}
//# sourceMappingURL=Shape.d.ts.map