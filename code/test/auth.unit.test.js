import request from 'supertest';
import { app } from '../app';
import { User } from '../models/User.js';
import jwt from 'jsonwebtoken';
const bcrypt = require("bcryptjs")

jest.mock("bcryptjs")
jest.mock('../models/User.js');
jest.mock('jsonwebtoken');
import { register, registerAdmin, login, logout } from '../controllers/auth.js';
describe('register', () => {
    let req = {};
    let res;
    beforeEach(() => {
        jest.resetAllMocks();
        req = {
            body: {
                username: "test",
                email: "test@email.com",
                password: "password"
            }
        }
        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
            cookie: jest.fn(),
            locals: {},
        }
    })
    test('Dummy test, change it', () => {
        expect(true).toBe(true);
    });
    test('should successfully register', async () => {

        jest.spyOn(User, 'findOne').mockResolvedValueOnce(null);
        jest.spyOn(User, 'create').mockResolvedValueOnce({
            username: "test",
            email: "test@email.com",
            password: "password",
            role:"Regular"
        });
        jest.spyOn(bcrypt, 'hash').mockResolvedValueOnce("cryptedPassword");
        await register(req, res);

        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({
            data:
                {
                    message: 'User added successfully'
                }
        });
    });
    test('error 400: email undef', async () => {
        req.body.email = undefined;
        jest.spyOn(User, 'findOne').mockResolvedValueOnce(null);
        await register(req, res);
        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({error: "An attribute is missing"});


    });
    test('error 400: username undef', async () => {
        req.body.username = undefined;
        jest.spyOn(User, 'findOne').mockResolvedValueOnce(null);
        await register(req, res);
        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({error: "An attribute is missing"});

    });
    test('error 400: password undef', async () => {
        req.body.password = undefined;
        jest.spyOn(User, 'findOne').mockResolvedValueOnce(null);
        await register(req, res);
        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({error: "An attribute is missing"}

        );

    });
    test('error 400: email empty', async () => {
        req.body.email = "";
        jest.spyOn(User, 'findOne').mockResolvedValueOnce(null);
        await register(req, res);
        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({error: "An attribute is missing"});


    });
    test('error 400: username empty', async () => {
        req.body.username = "";
        jest.spyOn(User, 'findOne').mockResolvedValueOnce(null);
        await register(req, res);
        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({error: "An attribute is missing"});

    });
    test('error 400: password empty', () => {
        req.body.password = "";
        jest.spyOn(User, 'findOne').mockResolvedValueOnce(null);
        register(req, res);
        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({error: "An attribute is missing"});

    });
    test('error 400: password whitespace', async () => {
        req.body.password = " ";
        jest.spyOn(User, 'findOne').mockResolvedValueOnce(null);
        await register(req, res);
        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({error: "An attribute is missing"});

    });
    test('error 400: password missing', async () => {
        req.body ={
            username: "test",
            password: "password"
        }
        jest.spyOn(User, 'findOne').mockResolvedValueOnce(null);
        await register(req, res);
        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({error: "An attribute is missing"});
    });
    test('error 400: invalid email format', async () => {
        req.body.email = "iamstilltrying.it";
        jest.spyOn(User, 'findOne').mockResolvedValueOnce(null);
        await register(req, res);
        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({error: "Invalid email format"});

    });
    test("error 400:  username identifies an already existing user", async()=>
    {
        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
            cookie: jest.fn(),
            locals: {},
        }

        jest.spyOn(User, 'findOne').mockResolvedValue({
            username: "test",
            email: "notest@email.com",
        });
        await register(req, res);
        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({error: "you are already registered"})

    })
    test("error 400: email  identifies an already existing user", async()=>
    {
        jest.spyOn(User, 'findOne').mockResolvedValueOnce({
            username: "notest",
            email: "test@email.com",
        });
        await register(req, res);
        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({error: "you are already registered"})

    })

});


describe("registerAdmin", () => {
    let req = {};
    let res;
    beforeEach(() => {
        jest.resetAllMocks();
        req = {
            body: {
                username: "test",
                email: "test@email.com",
                password: "password"
            }
        }
        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
            cookie: jest.fn(),
            locals: {},
        }
    })
    test('Dummy test, change it', () => {
        expect(true).toBe(true);
    });
    test('should successfully register', async () => {

        jest.spyOn(User, 'findOne').mockResolvedValueOnce(null);
        jest.spyOn(User, 'create').mockResolvedValueOnce({
            username: "test",
            email: "test@email.com",
            password: "password",
            role:"Regular"
        });
        jest.spyOn(bcrypt, 'hash').mockResolvedValueOnce("cryptedPassword");
        await registerAdmin(req, res);

        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({
            data:
                {
                    message: 'User added successfully'
                }
        });
    });
    test('error 400: email undef', async () => {
        req.body.email = undefined;
        jest.spyOn(User, 'findOne').mockResolvedValueOnce(null);
        await registerAdmin(req, res);
        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({error: "an attribute is missing"});


    });
    test('error 400: username undef', async () => {
        req.body.username = undefined;
        jest.spyOn(User, 'findOne').mockResolvedValueOnce(null);
        await registerAdmin(req, res);
        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({error: "an attribute is missing"});

    });
    test('error 400: password undef', async () => {
        req.body.password = undefined;
        jest.spyOn(User, 'findOne').mockResolvedValueOnce(null);
        await registerAdmin(req, res);
        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({error: "an attribute is missing"}

        );

    });
    test('error 400: email empty', async () => {
        req.body.email = "";
        jest.spyOn(User, 'findOne').mockResolvedValueOnce(null);
        await registerAdmin(req, res);
        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({error: "an attribute is missing"});


    });
    test('error 400: username empty', async () => {
        req.body.username = "";
        jest.spyOn(User, 'findOne').mockResolvedValueOnce(null);
        await registerAdmin(req, res);
        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({error: "an attribute is missing"});

    });
    test('error 400: password empty', async () => {
        req.body.password = "";
        jest.spyOn(User, 'findOne').mockResolvedValueOnce(null);
        registerAdmin(req, res);
        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({error: "an attribute is missing"});

    });
    test('error 400: password whitespace', async () => {
        req.body.password = " ";
        jest.spyOn(User, 'findOne').mockResolvedValueOnce(null);
        registerAdmin(req, res);
        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({error: "an attribute is missing"});

    });
    test('error 400: password missing', async () => {
        req.body ={
            username: "test",
            password: "password"
        }
        jest.spyOn(User, 'findOne').mockResolvedValueOnce(null);
        await registerAdmin(req, res);
        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({error: "an attribute is missing"});
    });
    test('error 400: invalid email format', async () => {
        req.body.email = "iamstilltrying.it";
        jest.spyOn(User, 'findOne').mockResolvedValueOnce(null);
        await registerAdmin(req, res);
        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({error: "Invalid email format"});

    });
    test("error 400:  username identifies an already existing user", async()=>
    {
        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
            cookie: jest.fn(),
            locals: {},
        }

        jest.spyOn(User, 'findOne').mockResolvedValue({
            username: "test",
            email: "notest@email.com",
        });
        await registerAdmin(req, res);
        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({error: "you are already registered"})

    })
    test("error 400: email  identifies an already existing user", async()=>
    {
        jest.spyOn(User, 'findOne').mockResolvedValueOnce({
            username: "notest",
            email: "test@email.com",
        });
        await registerAdmin(req, res);
        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({error: "you are already registered"})

    })

})

describe('login', () => {
    let req;
    let res;
    beforeEach(()=>{
        req = {
            body: {
                email: "test@test.com",
                password: "password"
            },
            cookies: {}
        }
        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
            cookie: jest.fn()
        };
        }


    )

    test("login successfully", async ()=>{
        const user = {
            email: "test@test.com",
            password: "password",
            save: jest.fn().mockResolvedValueOnce({username: "test", email:"test@test.com", password: "password"})
        }
        jest.spyOn(User, 'findOne').mockResolvedValueOnce(user);
        jest.spyOn(bcrypt, 'compare').mockResolvedValueOnce(true);
        jest.spyOn(jwt, 'sign').mockReturnValueOnce("tokenA");
        jest.spyOn(jwt, 'sign').mockReturnValueOnce("tokenB");
        await login(req, res);
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({data: {accessToken: "tokenA", refreshToken: "tokenB"}});
    })
    test('Dummy test, change it', () => {
        expect(true).toBe(true);
    });
    test('400 error if any necessary attribute is missing', async () => {
        req.body.email = undefined; // Missing email

        await login(req, res);

        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({ error: 'an attribute is missing' });
    });
    test('400 error if any parameter is an empty string', async () => {
        req.body.email = ''; // Empty email

        await login(req, res);

        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({ error: 'an attribute is missing' });
    });
    test('400 error if any parameter is A whitespace', async () => {
        req.body.email = ' '; // Empty email

        await login(req, res);

        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({ error: 'an attribute is missing' });
    });
    test('400 error if the email is not in a valid format', async () => {
        req.body.email = 'thisismetrying';

        await login(req, res);

        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({ error: 'Invalid email format' });
    });
    test('400 error if the email does not identify a user in the database', async () => {
        jest.spyOn(User, 'findOne').mockResolvedValueOnce(null);
    await login(req, res);
         expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({ error: 'please you need to register' });
    });
    test('400 error if the password is wrong', async () => {
        jest.spyOn(User, 'findOne').mockResolvedValueOnce({
            email: "test@test.com",
            password: "password" })
        jest.spyOn(bcrypt, 'compare').mockResolvedValueOnce(false);
        await login(req, res);
        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({ error: 'wrong credentials' });
    });
});

describe('logout', () => {
    let req;
    let res;

    beforeEach(() => {
        req = {
            cookies: {
                refreshToken: 'validToken'
            }
        };
        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
            cookie: jest.fn()
        };
    });



    test('Dummy test, change it', () => {
        expect(true).toBe(true);
    });
    test('should log out the user and return a success message', async () => {
        const user = {
            refreshToken: 'validToken',
            save: jest.fn().mockResolvedValue({})
        };

        User.findOne = jest.fn().mockResolvedValue(user);

        await logout(req, res);


        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({ data: { message: 'User logged out' } });
    });

    test('should return a 400 error if the request does not have a refresh token in the cookies', async () => {
        req.cookies.refreshToken = undefined; // No refresh token in cookies

        await logout(req, res);


        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({ error: 'you are not logged in' });
    });

    test('should return a 400 error if the refresh token does not represent a user in the database', async () => {
       jest.spyOn(User, 'findOne').mockResolvedValueOnce(null); // No user found

        await logout(req, res);

        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({ error: 'user not found' });
    });








});
