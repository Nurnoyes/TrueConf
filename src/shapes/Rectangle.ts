import { Shape } from './Shape';
import { ShapeEvent, ShapeEvents } from '../events/ShapeEvent';

/**
 * Класс прямоугольника
 * @extends Shape
 */
export class Rectangle extends Shape {
  /**
   * Создает экземпляр прямоугольника
   * @param width - Ширина прямоугольника
   * @param height - Высота прямоугольника
   * @throws {Error} Если ширина или высота не положительные числа
   */
  constructor(
    private width: number,
    private height: number
  ) {
    super('Rectangle');

    if (width <= 0 || height <= 0) {
      throw new Error('Width and height must be positive numbers');
    }
  }

  /**
   * Вычисляет площадь прямоугольника
   * @returns {number} Площадь прямоугольника
   * @fires Rectangle#area_calculated
   */
  public calculateArea(): number {
    const area = this.width * this.height;
    const perimeter = 2 * (this.width + this.height);
    
    this.dispatchEvent(
      new ShapeEvent(ShapeEvents.AREA_CALCULATED, {
        id: this.id,
        name: this.name,
        area,
        perimeter,
      })
    );
    return area;
  }

  /**
   * Вычисляет периметр прямоугольника
   * @returns {number} Периметр прямоугольника
   * @fires Rectangle#perimeter_calculated
   */
  public calculatePerimeter(): number {
    const perimeter = 2 * (this.width + this.height);
    const area = this.width * this.height;
    
    this.dispatchEvent(
      new ShapeEvent(ShapeEvents.PERIMETER_CALCULATED, {
        id: this.id,
        name: this.name,
        area,
        perimeter,
      })
    );
    return perimeter;
  }

  /**
   * Проверяет, является ли прямоугольник квадратом
   * @returns {boolean} True если прямоугольник является квадратом
   */
  public isSquare(): boolean {
    return this.width === this.height;
  }

  /**
   * Проверяет валидность прямоугольника
   * @returns {Promise<boolean>} Promise с результатом проверки
   * @fires Rectangle#validation_changed
   */
  public async validate(): Promise<boolean> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const isValid = this.width > 0 && this.height > 0;
        this.dispatchEvent(
          new ShapeEvent(ShapeEvents.VALIDATION_CHANGED, {
            id: this.id,
            name: this.name,
            area: this.width * this.height,
            perimeter: 2 * (this.width + this.height),
          })
        );
        resolve(isValid);
      }, 100);
    });
  }

  /**
   * Масштабирует прямоугольник
   * @param factor - Коэффициент масштабирования
   * @throws {Error} Если коэффициент не положительный
   */
  public scale(factor: number): void {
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
  public getWidth(): number {
    return this.width;
  }

  /**
   * Получает высоту прямоугольника
   * @returns {number} Высота прямоугольника
   */
  public getHeight(): number {
    return this.height;
  }

  /**
   * Создает копию прямоугольника
   * @returns {Rectangle} Новый прямоугольник с такими же параметрами
   * @fires Rectangle#cloned
   */
  public clone(): Rectangle {
    const clone = new Rectangle(this.width, this.height);
    this.dispatchEvent(
      new ShapeEvent(ShapeEvents.CLONED, {
        id: this.id,
        name: this.name,
        area: this.width * this.height,
        perimeter: 2 * (this.width + this.height),
      })
    );
    return clone;
  }
}