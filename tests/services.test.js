import { getResource, postData } from '../js/services/services';

describe('Тестирование сетевых сервисов', () => {
    
    afterEach(() => {
        jest.restoreAllMocks();
    });

    describe('Функция getResource', () => {
        test('Должна успешно возвращать JSON данные от сервера', async () => {
            const mockData = [{ title: 'Service 1', price: 100 }];
            global.fetch = jest.fn().mockImplementation(() =>
                Promise.resolve({
                    ok: true,
                    json: () => Promise.resolve(mockData),
                })
            );
            const result = await getResource('/test-url');
            expect(result).toEqual(mockData);
        });

        test('Должна выбрасывать ошибку, если статус ответа не OK', async () => {
            global.fetch = jest.fn().mockImplementation(() =>
                Promise.resolve({
                    ok: false,
                    status: 404,
                })
            );
            await expect(getResource('/error-url')).rejects.toThrow('Could not fetch /error-url, status: 404');
        });
    });

    describe('Функция postData', () => {
        test('Должна отправлять POST запрос с данными', async () => {
            const mockResponse = { message: 'Success' };
            global.fetch = jest.fn().mockImplementation(() =>
                Promise.resolve({
                    ok: true,
                    json: () => Promise.resolve(mockResponse),
                })
            );
            const result = await postData('/post-url', '{}');
            expect(result).toEqual(mockResponse);
        });
    });

});
