"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShapeFactory = exports.Circle = exports.Triangle = exports.Rectangle = exports.ShapeEvents = exports.ShapeEvent = exports.Shape = void 0;
// Экспорт базовых классов и интерфейсов
var Shape_1 = require("./shapes/Shape");
Object.defineProperty(exports, "Shape", { enumerable: true, get: function () { return Shape_1.Shape; } });
var ShapeEvent_1 = require("./events/ShapeEvent");
Object.defineProperty(exports, "ShapeEvent", { enumerable: true, get: function () { return ShapeEvent_1.ShapeEvent; } });
Object.defineProperty(exports, "ShapeEvents", { enumerable: true, get: function () { return ShapeEvent_1.ShapeEvents; } });
// Экспорт конкретных фигур
var Rectangle_1 = require("./shapes/Rectangle");
Object.defineProperty(exports, "Rectangle", { enumerable: true, get: function () { return Rectangle_1.Rectangle; } });
var Triangle_1 = require("./shapes/Triangle");
Object.defineProperty(exports, "Triangle", { enumerable: true, get: function () { return Triangle_1.Triangle; } });
var Circle_1 = require("./shapes/Circle");
Object.defineProperty(exports, "Circle", { enumerable: true, get: function () { return Circle_1.Circle; } });
// Экспорт фабрики
var ShapeFactory_1 = require("./shapes/ShapeFactory");
Object.defineProperty(exports, "ShapeFactory", { enumerable: true, get: function () { return ShapeFactory_1.ShapeFactory; } });
//# sourceMappingURL=index.js.map