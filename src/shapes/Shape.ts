/**
 * Базовый абстрактный класс для всех геометрических фигур
 * @abstract
 * @extends EventTarget
 */
export abstract class Shape extends EventTarget {
  /**
   * Уникальный идентификатор фигуры
   * @readonly
   */
  public readonly id: string;

  /**
   * Время создания фигуры
   * @readonly
   */
  public readonly createdAt: Date;

  /**
   * Создает экземпляр фигуры
   * @param name - Название фигуры
   */
  constructor(public readonly name: string) {
    super();
    this.id = Math.random().toString(36).substring(2, 9);
    this.createdAt = new Date();
  }

  /**
   * Вычисляет площадь фигуры
   * @abstract
   * @returns {number} Площадь фигуры
   */
  public abstract calculateArea(): number;

  /**
   * Вычисляет периметр фигуры
   * @abstract
   * @returns {number} Периметр фигуры
   */
  public abstract calculatePerimeter(): number;

  /**
   * Проверяет, является ли фигура валидной
   * @abstract
   * @returns {Promise<boolean>} Promise с результатом проверки
   */
  public abstract validate(): Promise<boolean>;

  /**
   * Возвращает строковое представление фигуры
   * @returns {string} Строковое представление
   */
  public toString(): string {
    return `${this.name} (ID: ${this.id}, Created: ${this.createdAt.toISOString()})`;
  }

  /**
   * Клонирует фигуру
   * @abstract
   * @returns {Shape} Новая фигура
   */
  public abstract clone(): Shape;
}