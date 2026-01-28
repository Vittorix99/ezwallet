import { handleDateFilterParams, verifyAuth, handleAmountFilterParams } from '../controllers/utils';
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
function createTokensForCookies(email,username,role,email2,username2,role2){
    const u={
        email:email,
        id:1,
        username:username,
        role:role
    };
    const rt = jwt.sign({
        email: email.trim(),
        id: 1,
        username: username.trim(),
        role: role.trim()
    },  process.env.ACCESS_KEY, { expiresIn: '7d' })
    u.refreshToken=rt;
    const at = jwt.sign({
        email: email2.trim(),
        id: 1,
        username: username2.trim(),
        role: role2.trim()
    },  process.env.ACCESS_KEY, { expiresIn: '1h' })
    u.accessToken=at;
    return u;
}
describe("handleDateFilterParams", () => { 
    test('Dummy test, change it', () => {
        expect(true).toBe(true);
    });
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
    beforeAll(() => {
        dotenv.config();
    })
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

        const info = { authType: 'Simple' };
       const user = createTokensForCookies("test@email.com", "tester", "Regular", "test@email.com", "tester", "Regular")
        req = { cookies: { accessToken: user.accessToken, refreshToken: user.refreshToken } }
        const result = verifyAuth(req, res, info);

        //Check if the appropriate results are returned
        expect(result.flag).toBe(true);
    });
    test('Should return false in case of missing username', () => {

        const info = { authType: 'Simple' };
        //Mock jwt.verify to return a valid decodedToken
        const user = createTokensForCookies("test@email.com", "", "Regular", "test@email.com", "tester", "Regular")
        req = { cookies: { accessToken: user.accessToken, refreshToken: user.refreshToken } }
        const result = verifyAuth(req, res, info);

        //Check if the appropriate results are returned
        expect(result.flag).toBe(false);
        expect(result.cause).toBe("Token is missing information");
    });
    test('Should return false in case of missing role', () => {
        const info = { authType: 'Simple' };

        const user = createTokensForCookies("test@email.com", "tester", "", "test@email.com", "tester", "Regular")
        req = { cookies: { accessToken: user.accessToken, refreshToken: user.refreshToken } }
        const result = verifyAuth(req, res, info);

        //Check if the appropriate results are returned
        expect(result.flag).toBe(false);
        expect(result.cause).toBe("Token is missing information");
    });
    test('Should return false in case of missing email', () => {
        const info = { authType: 'Simple' };

        const user = createTokensForCookies("", "tester", "Role", "test@email.com", "tester", "Regular")
        req = { cookies: { accessToken: user.accessToken, refreshToken: user.refreshToken } }
        const result = verifyAuth(req, res, info);

        //Check if the appropriate results are returned
        expect(result.flag).toBe(false);
        expect(result.cause).toBe("Token is missing information");
    });
    test('Should return that the users are mismatched in case of inconsistent tokens', () => {

        const info = { authType: 'Simple' };
           const user = createTokensForCookies("test@email.com", "tester", "Regular", "test1@email.com", "tester1", "Regular")
        req = { cookies: { accessToken: user.accessToken, refreshToken: user.refreshToken } }

        const result = verifyAuth(req, res, info);

        expect(result.flag).toBe(false);
        expect(result.cause).toBe("Mismatched users");

    });
    test('Should return true in case of authorized User', () => {

        const info = { authType: 'User' ,username:"tester"};
        const user = createTokensForCookies("test@email.com", "tester", "Regular", "test@email.com", "tester", "Regular")
        req = { cookies: { accessToken: user.accessToken, refreshToken: user.refreshToken } }


        const result = verifyAuth(req, res, info);

        //Check if the appropriate results are returned
        expect(result.flag).toBe(true);
    });
    test('Should return that you cannot access the info of another user', () => {

        const info = { authType: 'User' ,username:"tester1"};
        const user = createTokensForCookies("test@email.com", "tester", "Regular", "test@email.com", "tester", "Regular")
        req = { cookies: { accessToken: user.accessToken, refreshToken: user.refreshToken } }

        const result = verifyAuth(req, res, info);

        expect(result.flag).toBe(false);
        expect(result.cause).toBe("You can't access the info of another user");

    });
    test('Should return true in case of authorized Admin', () => {

        const info = { authType: 'Admin' };
        const user = createTokensForCookies("test@email.com", "tester", "Admin", "test@email.com", "tester", "Admin ")
        req = { cookies: { accessToken: user.accessToken, refreshToken: user.refreshToken } }
        const result = verifyAuth(req, res, info);
        expect(result.flag).toBe(true);
    });
    test('Should return false in case of unauthorized Admin', () => {

        const info = { authType: 'Admin' };
        const user = createTokensForCookies("test@email.com", "tester", "Regular", "test@email.com", "tester", "Regular ")
        req = { cookies: { accessToken: user.accessToken, refreshToken: user.refreshToken } }

        const result = verifyAuth(req, res, info);
        expect(result.flag).toBe(false);
        expect(result.cause).toBe("User doesn't have Admin privileges");
    });
    test("Group: authorized", ()=>{

        const info = { authType: 'Group', members: ["test@email.com", "tester0@test.com"] };
        //Mock jwt.verify to return a valid decodedToken
        const user = createTokensForCookies("test@email.com", "tester", "Regular", "test@email.com", "tester", "Regular ")
        req = { cookies: { accessToken: user.accessToken, refreshToken: user.refreshToken } }

        const result = verifyAuth(req, res, info);
        expect(result.flag).toBe(true);


    })
    test("Group: not authorized", ()=>{

        const info = { authType: 'Group', members: ["tester0@test.com", "iamtrying@test.com"] };

        const user = createTokensForCookies("test@email.com", "tester", "Regular", "test@email.com", "tester", "Regular ")
        req = { cookies: { accessToken: user.accessToken, refreshToken: user.refreshToken } }

        const result = verifyAuth(req, res, info);
        expect(result.flag).toBe(false);
        expect(result.cause).toBe("User is not in the group");


    })
    test('Expired accessToken and valid simple authentication (authType=Simple)', () => {

        const info = { authType: 'Simple' };
        //Mock jwt.verify to return a valid decodedToken
        const user = createTokensForCookies("test@email.com", "tester", "Regular", "test@email.com", "tester", "Regular ")
        user.accessToken='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImZyYW5jZXNjYTJAZ21haWwuaXQiLCJpZCI6IjY0NzA5ZTBjMTM4MjNkZTg4ZjYzZDllNyIsInVzZXJuYW1lIjoiZnJhbmNlc2NhMiIsInJvbGUiOiJBZG1pbiIsImlhdCI6MTY4NTMwMjI3MiwiZXhwIjoxNjg1MzA1ODcyfQ.kaXh3FCKbxFt0ri1F27FCcFiLKG9vTu--YFM1xG2Y3M'
        req = { cookies: { accessToken: user.accessToken, refreshToken: user.refreshToken } }




        const result = verifyAuth(req, res, info);

        //Check if the appropriate results are returned
        expect(result.flag).toBe(true);
        expect(res.locals.message).toBe("Access token has been refreshed. Remember to copy the new one in the headers of subsequent calls");
    });
    test('Expired accessToken and (authType=Admin)', () => {

        const info = { authType: 'Admin' };
        //Mock jwt.verify to return a valid decodedToken
        const user = createTokensForCookies("test@email.com", "tester", "Admin", "test@email.com", "tester", "Admin ")
        user.accessToken='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImZyYW5jZXNjYTJAZ21haWwuaXQiLCJpZCI6IjY0NzA5ZTBjMTM4MjNkZTg4ZjYzZDllNyIsInVzZXJuYW1lIjoiZnJhbmNlc2NhMiIsInJvbGUiOiJBZG1pbiIsImlhdCI6MTY4NTMwMjI3MiwiZXhwIjoxNjg1MzA1ODcyfQ.kaXh3FCKbxFt0ri1F27FCcFiLKG9vTu--YFM1xG2Y3M'
        req = { cookies: { accessToken: user.accessToken, refreshToken: user.refreshToken } }




        const result = verifyAuth(req, res, info);

        //Check if the appropriate results are returned
        expect(result.flag).toBe(true);
        expect(res.locals.message).toBe("Access token has been refreshed. Remember to copy the new one in the headers of subsequent calls");
    });
    test('Expired accessToken and (authType=Group)', () => {

        const info = { authType: 'Group', members: ["test@email.com", "tester0@test.com"] };
        //Mock jwt.verify to return a valid decodedToken
        const user = createTokensForCookies("test@email.com", "tester", "Regular", "test@email.com", "tester", "Regular ")
        user.accessToken='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImZyYW5jZXNjYTJAZ21haWwuaXQiLCJpZCI6IjY0NzA5ZTBjMTM4MjNkZTg4ZjYzZDllNyIsInVzZXJuYW1lIjoiZnJhbmNlc2NhMiIsInJvbGUiOiJBZG1pbiIsImlhdCI6MTY4NTMwMjI3MiwiZXhwIjoxNjg1MzA1ODcyfQ.kaXh3FCKbxFt0ri1F27FCcFiLKG9vTu--YFM1xG2Y3M'

        req = { cookies: { accessToken: user.accessToken, refreshToken: user.refreshToken } }




        const result = verifyAuth(req, res, info);

        //Check if the appropriate results are returned
        expect(result.flag).toBe(true);
        expect(res.locals.message).toBe("Access token has been refreshed. Remember to copy the new one in the headers of subsequent calls");
    });
    test('Expired accessToken and (authType=Admin) invalid', () => {

        const info = { authType: 'Admin' };
        //Mock jwt.verify to return a valid decodedToken
        const user = createTokensForCookies("test@email.com", "tester", "Regular", "test@email.com", "tester", "Regular ")
        user.accessToken='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImZyYW5jZXNjYTJAZ21haWwuaXQiLCJpZCI6IjY0NzA5ZTBjMTM4MjNkZTg4ZjYzZDllNyIsInVzZXJuYW1lIjoiZnJhbmNlc2NhMiIsInJvbGUiOiJBZG1pbiIsImlhdCI6MTY4NTMwMjI3MiwiZXhwIjoxNjg1MzA1ODcyfQ.kaXh3FCKbxFt0ri1F27FCcFiLKG9vTu--YFM1xG2Y3M'
        req = { cookies: { accessToken: user.accessToken, refreshToken: user.refreshToken } }




        const result = verifyAuth(req, res, info);

        //Check if the appropriate results are returned
        expect(result.flag).toBe(false);
        expect(result.cause).toBe("User doesn't have Admin privileges");
    });
    test('Expired accessToken and (authType=Group) unauthorized', () => {

        const info = { authType: 'Group', members: ["test@email.com", "tester0@test.com"] };
        //Mock jwt.verify to return a valid decodedToken
        const user = createTokensForCookies("tester@email.com", "tester1", "Regular", "tester@email.com", "tester1", "Regular ")
        user.accessToken='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImZyYW5jZXNjYTJAZ21haWwuaXQiLCJpZCI6IjY0NzA5ZTBjMTM4MjNkZTg4ZjYzZDllNyIsInVzZXJuYW1lIjoiZnJhbmNlc2NhMiIsInJvbGUiOiJBZG1pbiIsImlhdCI6MTY4NTMwMjI3MiwiZXhwIjoxNjg1MzA1ODcyfQ.kaXh3FCKbxFt0ri1F27FCcFiLKG9vTu--YFM1xG2Y3M'

        req = { cookies: { accessToken: user.accessToken, refreshToken: user.refreshToken } }




        const result = verifyAuth(req, res, info);

        //Check if the appropriate results are returned
        expect(result.flag).toBe(false);
        expect(result.cause).toBe("User is not in the group");
    });
    test("Simple: both access and refresh token expired", ()=>{
        const info = { authType: 'Simple' };
        //Mock jwt.verify to return a valid decodedToken
        const user = createTokensForCookies("test@email.com", "tester", "Regular", "test@email.com", "tester", "Regular ")
        user.refreshToken='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImZyYW5jZXNjYTJAZ21haWwuaXQiLCJpZCI6IjY0NzA5ZTBjMTM4MjNkZTg4ZjYzZDllNyIsInVzZXJuYW1lIjoiZnJhbmNlc2NhMiIsInJvbGUiOiJBZG1pbiIsImlhdCI6MTY4NTMwMjI3MiwiZXhwIjoxNjg1MzA1ODcyfQ.kaXh3FCKbxFt0ri1F27FCcFiLKG9vTu--YFM1xG2Y3M'
        req = { cookies: { accessToken: user.accessToken, refreshToken: user.refreshToken } }

        const result = verifyAuth(req, res, info);

        //Check if the appropriate results are returned
        expect(result.flag).toBe(false);
        expect(result.cause).toBe("Token Expired");
    })

})

describe("handleAmountFilterParams", () => { 
    test('Dummy test, change it', () => {  
        expect(true).toBe(true);  
    });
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
