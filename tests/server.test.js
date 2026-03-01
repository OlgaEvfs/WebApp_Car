const { isAuthenticated } = require('../server');

describe('Тестирование Middleware isAuthenticated', () => {
    
    let req, res, next;

    beforeEach(() => {
        req = { session: {} };
        res = {
            status: jest.fn().mockReturnThis(),
            send: jest.fn().mockReturnThis()
        };
        next = jest.fn();
    });

    test('Должен вызывать next(), если пользователь авторизован', () => {
        req.session.user = { username: 'admin' };
        isAuthenticated(req, res, next);
        expect(next).toHaveBeenCalled();
    });

    test('Должен возвращать статус 401, если пользователь НЕ авторизован', () => {
        isAuthenticated(req, res, next);
        expect(res.status).toHaveBeenCalledWith(401);
    });

});
