import { deleteNotDigits, calcNextIndex, calcPrevIndex } from '../js/modules/slider';

describe('Тестирование модуля Слайдера', () => {

    test('Функция deleteNotDigits должна оставлять только числа', () => {
        expect(deleteNotDigits('500px')).toBe(500);
    });

    describe('Логика индексов слайдов', () => {
        const total = 4;

        test('calcNextIndex должен увеличивать индекс', () => {
            expect(calcNextIndex(1, total)).toBe(2);
        });

        test('calcNextIndex должен возвращать 1, если достигнут конец', () => {
            expect(calcNextIndex(4, total)).toBe(1);
        });

        test('calcPrevIndex должен уменьшать индекс', () => {
            expect(calcPrevIndex(4, total)).toBe(3);
        });

        test('calcPrevIndex должен возвращать последний индекс, если мы на первом', () => {
            expect(calcPrevIndex(1, total)).toBe(4);
        });

    });

});
