import { Shape } from './Shape';
import { ShapeEvent, ShapeEvents } from '../events/ShapeEvent';

/**
 * Класс треугольника
 * @extends Shape
 */
export class Triangle extends Shape {
  /**
   * Создает экземпляр треугольника
   * @param sideA - Длина стороны A
   * @param sideB - Длина стороны B
   * @param sideC - Длина стороны C
   * @throws {Error} Если стороны не образуют валидный треугольник
   */
  constructor(
    private sideA: number,
    private sideB: number,
    private sideC: number
  ) {
    super('Triangle');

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
  private isValidTriangle(a: number, b: number, c: number): boolean {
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
  public calculateArea(): number {
    const perimeter = this.sideA + this.sideB + this.sideC;
    const s = perimeter / 2;
    const area = Math.sqrt(s * (s - this.sideA) * (s - this.sideB) * (s - this.sideC));
    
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
   * Вычисляет периметр треугольника
   * @returns {number} Периметр треугольника
   * @fires Triangle#perimeter_calculated
   */
  public calculatePerimeter(): number {
    const perimeter = this.sideA + this.sideB + this.sideC;
    const s = perimeter / 2;
    const area = Math.sqrt(s * (s - this.sideA) * (s - this.sideB) * (s - this.sideC));
    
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
   * Проверяет, является ли треугольник прямоугольным
   * @returns {boolean} True если треугольник прямоугольный
   */
  public isRightTriangle(): boolean {
    const sides = [this.sideA, this.sideB, this.sideC].sort((a, b) => a - b);
    return Math.abs(sides[2] ** 2 - (sides[0] ** 2 + sides[1] ** 2)) < 0.0001;
  }

  /**
   * Проверяет, является ли треугольник равносторонним
   * @returns {boolean} True если треугольник равносторонний
   */
  public isEquilateral(): boolean {
    return (
      Math.abs(this.sideA - this.sideB) < 0.0001 &&
      Math.abs(this.sideB - this.sideC) < 0.0001
    );
  }

  /**
   * Проверяет валидность треугольника
   * @returns {Promise<boolean>} Promise с результатом проверки
   * @fires Triangle#validation_changed
   */
  public async validate(): Promise<boolean> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const isValid = this.isValidTriangle(this.sideA, this.sideB, this.sideC);
        const perimeter = this.sideA + this.sideB + this.sideC;
        const s = perimeter / 2;
        const area = Math.sqrt(s * (s - this.sideA) * (s - this.sideB) * (s - this.sideC));
        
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
   * Получает длины всех сторон треугольника
   * @returns {[number, number, number]} Массив длин сторон [sideA, sideB, sideC]
   */
  public getSides(): [number, number, number] {
    return [this.sideA, this.sideB, this.sideC];
  }

  /**
   * Создает копию треугольника
   * @returns {Triangle} Новый треугольник с такими же сторонами
   * @fires Triangle#cloned
   */
  public clone(): Triangle {
    const clone = new Triangle(this.sideA, this.sideB, this.sideC);
    const perimeter = this.sideA + this.sideB + this.sideC;
    const s = perimeter / 2;
    const area = Math.sqrt(s * (s - this.sideA) * (s - this.sideB) * (s - this.sideC));
    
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