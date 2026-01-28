import { handleDateFilterParams, verifyAuth, handleAmountFilterParams } from '../controllers/utils';
import jwt, {TokenExpiredError} from "jsonwebtoken";
jest.mock('jsonwebtoken');
describe("handleDateFilterParams", () => {
    test('Dummy test, change it', () => {
        expect(true).toBe(true);
    });
});
describe("handleDateFilterParams", () => { 
   /* test('Dummy test, change it', () => {
        expect(true).toBe(true);
    });*/

    test('returns the correct date filter object when `date` parameter is provided', () => {
        const req = { query: { date: '2023-05-29' } };
        expect(handleDateFilterParams(req)).toEqual({
            date: { $gte: new Date('2023-05-29T00:00:00.000Z'), $lte: new Date('2023-05-29T23:59:59.999Z') },
        });
    });

    test('Returns a date object with $gte attribute when "from" query parameter is provided', () => {
        // Test implementation
        const req = { query: { from: '2023-05-29' } };
        expect(handleDateFilterParams(req)).toEqual({
            date: { $gte: new Date('2023-05-29T00:00:00.000Z') },
        });
    });

    test('Returns a date object with $lte attribute when "upTo" query parameter is provided', () => {
        // Test implementation
        const req = { query: { upTo: '2023-05-29' } };
        expect(handleDateFilterParams(req)).toEqual({
            date: { $lte: new Date('2023-05-29T23:59:59.999Z') },

        },
        );
    });

    test('Returns a date object with $gte and $lte attributes when both "from" and "upTo" query parameters are provided', () => {
        // Test implementation
        const req = { query: { from: '2023-05-29', upTo: '2023-06-01' } };
        expect(handleDateFilterParams(req)).toEqual({
            date: { $gte: new Date('2023-05-29T00:00:00.000Z'), $lte: new Date('2023-06-01T23:59:59.999Z') },

        },
        );
    });

    test('Returns an empty object when no query parameter is provided', () => {
        // Test implementation
        const req = { query: undefined };
        expect(handleDateFilterParams(req)).toEqual({});
    });
    test('Throws an error when "date" query parameter is provided with "upTo"', () => {
        // Test implementation
        const req = { query: { date: '2023-05-29', upTo: '2023-06-01' } };
        expect(() => handleDateFilterParams(req)).toThrow('You can\'t have the parameter date with the parameter from and upto');

    });
    test('Throws an error when "date" query parameter is provided with "from"', () => {
        // Test implementation
        const req = { query: { date: '2023-05-29', from: '2023-05-29' } };
        expect(() => handleDateFilterParams(req)).toThrow('You can\'t have the parameter date with the parameter from and upto');


    });
    test('Throws an error when "date" query parameter is provided with "from" and "upTo"', () => {
        // Test implementation
        const req = { query: { date: '2023-05-29', from: '2023-05-17', upTo: '2023-06-01' } };
        expect(() => handleDateFilterParams(req)).toThrow('You can\'t have the parameter date with the parameter from and upto');
    });
    test('Throws an error when the value of any query parameter is not in the format "YYYY-MM-DD"', () => {
        // Test implementation
        let req = { query: { date: '2023/05/30'} };
        expect(() => handleDateFilterParams(req)).toThrow('Invalid format for date');
        req = { query: { from: '2023/05/30'} };
        expect(() => handleDateFilterParams(req)).toThrow('Invalid format for date');
        req = { query: { upTo: '2023/05/30'} };
        expect(() => handleDateFilterParams(req)).toThrow('Invalid format for date');

    });
    test('Throws an error when the value of upTo and from query parameter is not in the format "YYYY-MM-DD"', () => {
        // Test implementation

        let req = { query: { upTo: '2023333/05/30', from: 'ssss'} };
        expect(() => handleDateFilterParams(req)).toThrow('Invalid format for date');

    });
})

describe("verifyAuth", () => {
    let req = {};
    let res;

    beforeEach(() => {
        jest.resetAllMocks();
        req = { cookies: { accessToken: "validAccessToken", refreshToken: "validRefreshToken" } }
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
    test('Should return true in case authType=Simple', () => {
        const decodedValidAccessToken = {
            username: "tester",
            email: "tester@test.com",
            role: "Regular"
        }
        const info = { authType: 'Simple' };
        //Mock jwt.verify to return a valid decodedToken
        jest.spyOn(jwt,"verify").mockReturnValue(decodedValidAccessToken)

        const result = verifyAuth(req, res, info);

        //Check if the appropriate results are returned
        expect(result.flag).toBe(true);
    });
    test('Should return false in case of missing username', () => {
        const decodedIncompleteAccessToken = {
            email: "tester@test.com",
            role: "Regular"
        }
        const info = { authType: 'Simple' };
        //Mock jwt.verify to return a valid decodedToken
        jest.spyOn(jwt, 'verify').mockReturnValue(decodedIncompleteAccessToken);

        const result = verifyAuth(req, res, info);

        //Check if the appropriate results are returned
        expect(result.flag).toBe(false);
        expect(result.cause).toBe("Token is missing information");
    });
    test('Should return false in case of missing role', () => {
        const decodedIncompleteAccessToken = {
            username: "tester",
            email: "tester@test.com",

        }
        const info = { authType: 'Simple' };
        //Mock jwt.verify to return a valid decodedToken
        jest.spyOn(jwt, 'verify').mockReturnValue(decodedIncompleteAccessToken);

        const result = verifyAuth(req, res, info);

        //Check if the appropriate results are returned
        expect(result.flag).toBe(false);
        expect(result.cause).toBe("Token is missing information");
    });
    test('Should return false in case of missing email', () => {
        const decodedIncompleteAccessToken = {
            username: "tester",
            role: "Regular"
        }
        const info = { authType: 'Simple' };
        //Mock jwt.verify to return a valid decodedToken
        jest.spyOn(jwt, 'verify').mockReturnValue(decodedIncompleteAccessToken);

        const result = verifyAuth(req, res, info);

        //Check if the appropriate results are returned
        expect(result.flag).toBe(false);
        expect(result.cause).toBe("Token is missing information");
    });
    test('Should return that the users are mismatched in case of inconsistent tokens', () => {
        const decodedAccessToken = {
            username: "tester",
            email: "tester@test.com",
            role: "Regular"
        }
        const decodedRefreshToken = {
            username: "tester1",
            email: "tester@test.com",
            role: "Regular"
        }
        const info = { authType: 'Simple' };
        //Mock jwt.verify to return a valid decodedToken
        const a=jest.spyOn(jwt, 'verify');
         a.mockReturnValueOnce(decodedAccessToken);
         a.mockReturnValue(decodedRefreshToken);

         const result = verifyAuth(req, res, info);

        expect(result.flag).toBe(false);
        expect(result.cause).toBe("Mismatched users");

    });
    test('Should return true in case of authorized User', () => {
        const decodedRegAccessToken = {
            username: "tester",
            email: "tester@test.com",
            role: "Regular"
        }
        const info = { authType: 'User' ,username:"tester"};
        //Mock jwt.verify to return a valid decodedToken
        const a=jest.spyOn(jwt, 'verify');
        a.mockReturnValue(decodedRegAccessToken);
        const result = verifyAuth(req, res, info);



        //Check if the appropriate results are returned
        expect(result.flag).toBe(true);
    });
    test('Should return that you cannot access the info of another user', () => {
        const decodedToken = {
            username: "tester",
            email: "tester@test.com",
            role: "Regular"
        }
        const info = { authType: 'User' ,username:"testname1"};
        //Mock jwt.verify to return a valid decodedToken
        const a=jest.spyOn(jwt, 'verify');

        a.mockReturnValue(decodedToken);

        const result = verifyAuth(req, res, info);

        expect(result.flag).toBe(false);
        expect(result.cause).toBe("You can't access the info of another user");

    });
    test('Should return true in case of authorized Admin', () => {
        const decodedAdminAccessToken = {
            username: "tester",
            email: "admin@test.com",
            role: "Admin"
        }
        const info = { authType: 'Admin' };
        //Mock jwt.verify to return a valid decodedToken
        const a=jest.spyOn(jwt, 'verify');
        a.mockReturnValue(decodedAdminAccessToken);
        const result = verifyAuth(req, res, info);
        expect(result.flag).toBe(true);
    });
    test('Should return false in case of unauthorized Admin', () => {
        const decodedRegAccessToken = {
            username: "tester",
            email: "tester@tester.it",
            role: "Regular"}
        const info = { authType: 'Admin' };
        //Mock jwt.verify to return a valid decodedToken
        const a=jest.spyOn(jwt, 'verify');
        a.mockReturnValue(decodedRegAccessToken);
        const result = verifyAuth(req, res, info);
        expect(result.flag).toBe(false);
        expect(result.cause).toBe("User doesn't have Admin privileges");
    });
    test("Group: authorized", ()=>{
        const decodedRegAccessToken = {
            username: "tester",
            email: "tester@test.com",
            role: "Regular"}
        const info = { authType: 'Group', members: ["tester@test.com"] };
        //Mock jwt.verify to return a valid decodedToken
        const a=jest.spyOn(jwt, 'verify');
        a.mockReturnValue(decodedRegAccessToken);
        const result = verifyAuth(req, res, info);
        expect(result.flag).toBe(true);


    })
    test("Group: not authorized", ()=>{
        const decodedRegAccessToken = {
            username: "tester",
            email: "tester1@test.com",
            role: "Regular"}
        const info = { authType: 'Group', members: ["tester0@test.com"] };
        //Mock jwt.verify to return a valid decodedToken
        const a=jest.spyOn(jwt, 'verify');
        a.mockReturnValue(decodedRegAccessToken);
        const result = verifyAuth(req, res, info);
        expect(result.flag).toBe(false);
        expect(result.cause).toBe("User is not in the group");


    })
    test('Expired accessToken and valid simple authentication (authType=Simple)', () => {
        const decodedRegAccessToken = {
            username: "tester",
            email: "tester@email.com",
            role: "Regular"
        }
        const info = { authType: 'Simple' };
        //Mock jwt.verify to return a valid decodedToken
        const a=jest.spyOn(jwt,"verify")
        const b=jest.spyOn(jwt,"sign")
        a.mockImplementationOnce(()=>{ throw Object.assign(new Error("TokenExpiredError"), {name: "TokenExpiredError"})}
        )
        b.mockImplementationOnce(()=>decodedRegAccessToken);
        a.mockImplementationOnce(()=>decodedRegAccessToken);



        const result = verifyAuth(req, res, info);

        //Check if the appropriate results are returned
        expect(result.flag).toBe(true);
        expect(res.locals.message).toBe("Access token has been refreshed. Remember to copy the new one in the headers of subsequent calls");
    });
    test('Expired accessToken and (authType=Admin)', () => {
        const decodedAdminAccessToken = {
            username: "tester",
            email: "admin@test.com",
            role: "Admin"
        }
        const info = { authType: 'Admin' };
        //Mock jwt.verify to return a valid decodedToken
        const a=jest.spyOn(jwt, 'verify');
        const b=jest.spyOn(jwt,"sign")
        a.mockImplementationOnce(()=>{ throw Object.assign(new Error("TokenExpiredError"), {name: "TokenExpiredError"})}
        )
        a.mockImplementationOnce(()=>decodedAdminAccessToken);
        b.mockImplementationOnce(()=>decodedAdminAccessToken);




        const result = verifyAuth(req, res, info);

        //Check if the appropriate results are returned
        expect(result.flag).toBe(true);
        expect(res.locals.message).toBe("Access token has been refreshed. Remember to copy the new one in the headers of subsequent calls");
    });
    test('Expired accessToken and (authType=Group)', () => {
        const decodedRegAccessToken = {
            username: "tester",
            email: "tester@test.com",
            role: "Regular"}
        const info = { authType: 'Group', members: ["tester@test.com"] };
        //Mock jwt.verify to return a valid decodedToken
        const a=jest.spyOn(jwt, 'verify');
        const b=jest.spyOn(jwt,"sign")


        a.mockImplementationOnce(()=>{ throw Object.assign(new Error("TokenExpiredError"), {name: "TokenExpiredError"})}
        )
        a.mockReturnValue(decodedRegAccessToken);
        b.mockImplementationOnce(()=>decodedRegAccessToken);
        a.mockImplementationOnce(()=>decodedRegAccessToken);



        const result = verifyAuth(req, res, info);

        //Check if the appropriate results are returned
        expect(result.flag).toBe(true);
        expect(res.locals.message).toBe("Access token has been refreshed. Remember to copy the new one in the headers of subsequent calls");
    });
    test("Expired accessToken and (authType=Admin) invalid", ()=>{
        const decodedRegAccessToken = {
            username: "tester",
            email: "tester@email.com",
            role: "Regular"
        }
        const info = { authType: 'Admin' };
        //Mock jwt.verify to return a valid decodedToken
        const a=jest.spyOn(jwt, 'verify');
        const b=jest.spyOn(jwt,"sign")
        a.mockImplementationOnce(()=>{ throw Object.assign(new Error("TokenExpiredError"), {name: "TokenExpiredError"})}
        )
        a.mockImplementationOnce(()=>decodedRegAccessToken);
        b.mockImplementationOnce(()=>decodedRegAccessToken);
        const result = verifyAuth(req, res, info);

        //Check if the appropriate results are returned
        expect(result.flag).toBe(false);
        expect(result.cause).toBe("User doesn't have Admin privileges");
    })
    test("Expired accessToken and (authType=Group) invalid", ()=>{
        const decodedRegAccessToken = {
            username: "tester",
            email: "tester@test.com",
            role: "Regular"}
        const info = { authType: 'Group', members: ["mario@test.com"] };
        const a=jest.spyOn(jwt, 'verify');
        const b=jest.spyOn(jwt,"sign")

        //Mock jwt.verify to return a valid decodedToken
        a.mockImplementationOnce(()=>{ throw Object.assign(new Error("TokenExpiredError"), {name: "TokenExpiredError"})}
        )
        a.mockReturnValue(decodedRegAccessToken);
        b.mockImplementationOnce(()=>decodedRegAccessToken);
        a.mockImplementationOnce(()=>decodedRegAccessToken);
        const result = verifyAuth(req, res, info);
        expect(result.flag).toBe(false);
        expect(result.cause).toBe("User is not in the group");
    })
    test("Simple: both access and refresh token expired", ()=>{
        const info = { authType: 'Simple' };
        //Mock jwt.verify to return a valid decodedToken
        const a=jest.spyOn(jwt,"verify")
        a.mockImplementation(()=>{ throw Object.assign(new Error("TokenExpiredError"), {name: "TokenExpiredError"})}
        )
        const result = verifyAuth(req, res, info);
        expect(result.flag).toBe(false);
        expect(result.cause).toBe("Token Expired");
    })

})

describe("handleAmountFilterParams", () => { 
    test('Dummy test, change it', () => {
        expect(true).toBe(true);
    });
    test('Returns an empty object when no query parameter is provided', () => {
        // Test implementation
        const req = { query: undefined };
        expect(handleAmountFilterParams(req)).toEqual({});
    });

    test('Returns an amount object with $gte attribute when "min" query parameter is provided', () => {
        // Test implementation
        const req = { query: { min: 7 } };
        expect(handleAmountFilterParams(req)).toEqual({
            amount: { $gte: 7 },
        },
        );
    });

    test('Returns an amount object with $lte attribute when "max" query parameter is provided', () => {
        // Test implementation
        const req = { query: { max: 888 } };
        expect(handleAmountFilterParams(req)).toEqual({
            amount: { $lte: 888 },
        },
        );
    });
    test('Returns an amount object with $lte attribute when "max" query parameter is provided and it is floating point', () => {
        // Test implementation
        const req = { query: { max: 88.8 } };
        expect(handleAmountFilterParams(req)).toEqual({
                amount: { $lte: 88.8 },
            },
        );
    });

    test('Returns an amount object with $gte and $lte attributes when both "min" and "max" query parameters are provided', () => {
        // Test implementation
        const req = { query: { min: 7, max: 888 } };
        expect(handleAmountFilterParams(req)).toEqual({
            amount: { $gte: 7, $lte: 888 },
        },
        );
    });

    test('Throws an error when the value of any query parameter is not a numerical value', () => {
        // Test implementation
        let req = { query: { min: '7f'} };
        expect(() => handleAmountFilterParams(req)).toThrow('Impossible to parse float');
        req = { query: { max: '7f'} };
        expect(() => handleAmountFilterParams(req)).toThrow('Impossible to parse float');
        req = { query: { min: '7f', max: '888'} };
        expect(() => handleAmountFilterParams(req)).toThrow('Impossible to parse float');

    });
    test('should not raise an error when the min is bigger that max', () => {
        // Test implementation

        let req = { query: { min: '777', max: '8'} };
        expect(() => handleAmountFilterParams(req)).not.toThrow('The amount format is not correct');
       expect(handleAmountFilterParams(req)).toEqual({
            amount: { $gte: 777, $lte: 8 },
       })

    });
})
