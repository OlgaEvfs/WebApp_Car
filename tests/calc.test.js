import { calculateResult } from '../js/modules/calc';

describe('Тестирование калькулятора диагностики', () => {
    
    test('Должен правильно рассчитать стоимость для легкового авто (бензин, новый)', () => {
        const currentYear = new Date().getFullYear();
        const result = calculateResult('passenger', 100, currentYear, 2.0, 1.0);
        expect(result).toBe(30);
    });

    test('Должен увеличить цену для SUV и дизеля (ratio 1.2)', () => {
        const currentYear = new Date().getFullYear();
        const result = calculateResult('suv', 50, currentYear, 3.0, 1.2);
        expect(result).toBe(46);
    });

    test('Должен увеличить цену для авто старше 10 лет', () => {
        const oldYear = new Date().getFullYear() - 15;
        const result = calculateResult('passenger', 200, oldYear, 2.0, 1.0);
        expect(result).toBe(34);
    });

    test('Должен возвращать null, если данные отсутствуют', () => {
        expect(calculateResult('', 100, 2024, 2.0, 1.0)).toBeNull();
    });

});
