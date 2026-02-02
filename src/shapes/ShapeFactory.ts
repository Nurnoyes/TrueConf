import { Shape } from './Shape';
import { Rectangle } from './Rectangle';
import { Triangle } from './Triangle';
import { Circle } from './Circle';

/**
 * Фабрика для создания геометрических фигур
 */
export class ShapeFactory {
  /**
   * Создает прямоугольник
   * @param width - Ширина прямоугольника
   * @param height - Высота прямоугольника
   * @returns {Rectangle} Экземпляр прямоугольника
   * @throws {Error} Если ширина или высота не положительные числа
   */
  public static createRectangle(width: number, height: number): Rectangle {
    return new Rectangle(width, height);
  }

  /**
   * Создает треугольник
   * @param sideA - Длина стороны A
   * @param sideB - Длина стороны B
   * @param sideC - Длина стороны C
   * @returns {Triangle} Экземпляр треугольника
   * @throws {Error} Если стороны не образуют валидный треугольник
   */
  public static createTriangle(sideA: number, sideB: number, sideC: number): Triangle {
    return new Triangle(sideA, sideB, sideC);
  }

  /**
   * Создает круг
   * @param radius - Радиус круга
   * @returns {Circle} Экземпляр круга
   * @throws {Error} Если радиус не положительное число
   */
  public static createCircle(radius: number): Circle {
    return new Circle(radius);
  }

  /**
   * Создает фигуру по названию и параметрам
   * @param shapeName - Название фигуры (rectangle, triangle, circle)
   * @param params - Параметры фигуры
   * @returns {Shape} Экземпляр фигуры
   * @throws {Error} Если фигура не поддерживается или параметры неверные
   * @example
   * ```typescript
   * // Создание прямоугольника
   * const rect = ShapeFactory.createShape('rectangle', [5, 10]);
   * 
   * // Создание треугольника
   * const tri = ShapeFactory.createShape('triangle', [3, 4, 5]);
   * 
   * // Создание круга
   * const circ = ShapeFactory.createShape('circle', [7]);
   * ```
   */
  public static createShape(shapeName: string, params: number[]): Shape {
    switch (shapeName.toLowerCase()) {
      case 'rectangle':
        if (params.length !== 2) {
          throw new Error('Rectangle requires 2 parameters: width and height');
        }
        return this.createRectangle(params[0], params[1]);
      
      case 'triangle':
        if (params.length !== 3) {
          throw new Error('Triangle requires 3 parameters: sideA, sideB, sideC');
        }
        return this.createTriangle(params[0], params[1], params[2]);
      
      case 'circle':
        if (params.length !== 1) {
          throw new Error('Circle requires 1 parameter: radius');
        }
        return this.createCircle(params[0]);
      
      default:
        throw new Error(`Unsupported shape: ${shapeName}`);
    }
  }
}