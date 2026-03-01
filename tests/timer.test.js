import { getTimeRemaining, getZero } from '../js/modules/timer';

describe('Тестирование модуля Таймера', () => {

    describe('Функция getTimeRemaining', () => {
        test('Должна правильно рассчитать время до будущей даты', () => {
            const futureDate = new Date();
            futureDate.setDate(futureDate.getDate() + 2);
            futureDate.setHours(futureDate.getHours() + 3);
            const result = getTimeRemaining(futureDate.toISOString());
            expect(result.days).toBe(2);
            expect(result.hours).toBe(3);
        });

        test('Должна возвращать нули, если дата уже прошла', () => {
            const result = getTimeRemaining('2020-01-01');
            expect(result.days).toBe(0);
        });
    });

    describe('Функция getZero', () => {
        test('Должна добавлять ноль перед числами от 0 до 9', () => {
            expect(getZero(5)).toBe('05');
        });

        test('Не должна добавлять ноль перед числами >= 10', () => {
            expect(getZero(10)).toBe(10);
        });
    });

});
