"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const index_1 = require("./index");
/**
 * Демонстрация работы библиотеки
 */
async function demonstrateLibrary() {
    console.log('=== Geometry Library Demonstration ===\n');
    // 1. Создание фигур через фабрику
    console.log('1. Creating shapes using ShapeFactory:');
    const rectangle = index_1.ShapeFactory.createRectangle(5, 10);
    console.log(`   Created rectangle: ${rectangle.toString()}`);
    const triangle = index_1.ShapeFactory.createTriangle(3, 4, 5);
    console.log(`   Created triangle: ${triangle.toString()}`);
    const circle = index_1.ShapeFactory.createCircle(7);
    console.log(`   Created circle: ${circle.toString()}`);
    // 2. Подписка на события
    console.log('\n2. Subscribing to shape events:');
    rectangle.addEventListener(index_1.ShapeEvents.AREA_CALCULATED, (event) => {
        const shapeEvent = event;
        console.log(`   Rectangle area calculated: ${shapeEvent.shapeData.area}`);
    });
    // 3. Вычисление свойств
    console.log('\n3. Calculating properties:');
    console.log(`   Rectangle area: ${rectangle.calculateArea()}`);
    console.log(`   Rectangle perimeter: ${rectangle.calculatePerimeter()}`);
    console.log(`   Is rectangle a square? ${rectangle.isSquare()}`);
    console.log(`   Triangle area: ${triangle.calculateArea()}`);
    console.log(`   Triangle perimeter: ${triangle.calculatePerimeter()}`);
    console.log(`   Is triangle right? ${triangle.isRightTriangle()}`);
    console.log(`   Circle area: ${circle.calculateArea()}`);
    console.log(`   Circle perimeter: ${circle.calculatePerimeter()}`);
    console.log(`   Circle diameter: ${circle.calculateDiameter()}`);
    // 4. Асинхронная валидация
    console.log('\n4. Validating shapes (async):');
    const [rectValid, triValid, circValid] = await Promise.all([
        rectangle.validate(),
        triangle.validate(),
        circle.validate(),
    ]);
    console.log(`   Rectangle valid: ${rectValid}`);
    console.log(`   Triangle valid: ${triValid}`);
    console.log(`   Circle valid: ${circValid}`);
    // 5. Клонирование
    console.log('\n5. Cloning shapes:');
    const rectangleClone = rectangle.clone();
    console.log(`   Cloned rectangle ID: ${rectangleClone.id}`);
    console.log(`   Original rectangle ID: ${rectangle.id}`);
    console.log(`   IDs are different: ${rectangle.id !== rectangleClone.id}`);
    // 6. Масштабирование
    console.log('\n6. Scaling shapes:');
    console.log(`   Original rectangle width: ${rectangle.getWidth()}`);
    rectangle.scale(2);
    console.log(`   Scaled rectangle width: ${rectangle.getWidth()}`);
    // 7. Создание через общий метод фабрики
    console.log('\n7. Creating shape using generic factory method:');
    try {
        const square = index_1.ShapeFactory.createShape('rectangle', [4, 4]);
        console.log(`   Created square: ${square.toString()}`);
        console.log(`   Square area: ${square.calculateArea()}`);
    }
    catch (error) {
        console.error(`   Error: ${error.message}`);
    }
    console.log('\n=== Demonstration complete ===');
}
// Запуск демонстрации
demonstrateLibrary().catch(console.error);
//# sourceMappingURL=test.js.map