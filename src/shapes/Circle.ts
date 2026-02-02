import { Shape } from './Shape';
import { ShapeEvent, ShapeEvents } from '../events/ShapeEvent';

/**
 * Класс круга
 * @extends Shape
 */
export class Circle extends Shape {
  /**
   * Создает экземпляр круга
   * @param radius - Радиус круга
   * @throws {Error} Если радиус не положительное число
   */
  constructor(private radius: number) {
    super('Circle');

    if (radius <= 0) {
      throw new Error('Radius must be a positive number');
    }
  }

  /**
   * Вычисляет площадь круга
   * @returns {number} Площадь круга
   * @fires Circle#area_calculated
   */
  public calculateArea(): number {
    const area = Math.PI * this.radius ** 2;
    const perimeter = 2 * Math.PI * this.radius;
    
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
   * Вычисляет периметр (длину окружности) круга
   * @returns {number} Длина окружности
   * @fires Circle#perimeter_calculated
   */
  public calculatePerimeter(): number {
    const perimeter = 2 * Math.PI * this.radius;
    const area = Math.PI * this.radius ** 2;
    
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
   * Вычисляет диаметр круга
   * @returns {number} Диаметр круга
   */
  public calculateDiameter(): number {
    return 2 * this.radius;
  }

  /**
   * Проверяет валидность круга
   * @returns {Promise<boolean>} Promise с результатом проверки
   * @fires Circle#validation_changed
   */
  public async validate(): Promise<boolean> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const isValid = this.radius > 0;
        const area = Math.PI * this.radius ** 2;
        const perimeter = 2 * Math.PI * this.radius;
        
        this.dispatchEvent(
          new ShapeEvent(ShapeEvents.VALIDATION_CHANGED, {
            id: this.id,
            name: this.name,
            area,
            perimeter,
          })
        );
        resolve(isValid);
      }, 100);
    });
  }

  /**
   * Получает радиус круга
   * @returns {number} Радиус круга
   */
  public getRadius(): number {
    return this.radius;
  }

  /**
   * Масштабирует круг
   * @param factor - Коэффициент масштабирования
   * @throws {Error} Если коэффициент не положительный
   */
  public scale(factor: number): void {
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
  public clone(): Circle {
    const clone = new Circle(this.radius);
    const area = Math.PI * this.radius ** 2;
    const perimeter = 2 * Math.PI * this.radius;
    
    this.dispatchEvent(
      new ShapeEvent(ShapeEvents.CLONED, {
        id: this.id,
        name: this.name,
        area,
        perimeter,
      })
    );
    return clone;
  }
}