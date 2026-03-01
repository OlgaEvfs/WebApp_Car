import { validatePhone, validateName } from '../js/modules/forms';

describe('Тестирование валидации форм', () => {

    describe('Функция validatePhone', () => {
        test('Должна возвращать true для правильных номеров', () => {
            expect(validatePhone('+372555666')).toBe(true);
        });

        test('Должна возвращать false для слишком коротких номеров', () => {
            expect(validatePhone('123')).toBe(false);
        });
    });

    describe('Функция validateName', () => {
        test('Должна возвращать true для имен длиной 2 и более символов', () => {
            expect(validateName('Иван')).toBe(true);
        });

        test('Должна возвращать false для слишком коротких имен', () => {
            expect(validateName('A')).toBe(false);
        });
    });

});
