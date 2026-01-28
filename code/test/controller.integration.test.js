import request from 'supertest';
import { app } from '../app';
import { categories} from '../models/model';
import {transactions } from '../models/model';
import mongoose, { Model } from 'mongoose';
import dotenv from 'dotenv';
import "jest-extended";
import {User, Group} from "../models/User";
import jwt from 'jsonwebtoken';
import { verifyAuth, handleAmountFilterParams, handleDateFilterParams } from '../controllers/utils';

dotenv.config();

beforeAll(async () => {
  const dbName = "testingDatabaseController";
  const url = `${process.env.MONGO_URI}/${dbName}`;

  await mongoose.connect(url, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });

});

afterAll(async () => {
  await mongoose.connection.db.dropDatabase();
  await mongoose.connection.close();
});

//necessary setup to ensure that each test can insert the data it needs
beforeEach(async() => {
    await categories.deleteMany({});
    await transactions.deleteMany({});
    await User.deleteMany({});
    await Group.deleteMany({});
});

/**
 * Creating the necessary tokens for authentication without using the website
 */
const adminAccessTokenValid = jwt.sign({
    email: "admin@email.com",
    //id: existingUser.id, The id field is not required in any check, so it can be omitted
    username: "admin",
    role: "Admin"
}, process.env.ACCESS_KEY, { expiresIn: '1y' })

const testerAccessTokenValid = jwt.sign({
    email: "tester@test.com",
    username: "tester",
    role: "Regular"
}, process.env.ACCESS_KEY, { expiresIn: '1y' })

const testerAccessTokenExpired = jwt.sign({
    email: "tester@test.com",
    username: "tester",
    role: "Regular"
}, process.env.ACCESS_KEY, { expiresIn: '0s' })

const testerAccessTokenEmpty = jwt.sign({}, process.env.ACCESS_KEY, { expiresIn: "1y" })

describe("utils.js", () => {
    describe("verifyAuth", () => {
        /**
         * When calling verifyAuth directly, we do not have access to the req and res objects created by express, so we must define them manually
         * An object with a "cookies" field that in turn contains "accessToken" and "refreshToken" is sufficient for the request
         * The response object is untouched in most cases, so it can be a simple empty object
         */
        test("Tokens are both valid and belong to the requested user", () => {
            //The only difference between access and refresh token is (in practice) their duration, but the payload is the same
            //Meaning that the same object can be used for both
            const req = { cookies: { accessToken: testerAccessTokenValid, refreshToken: testerAccessTokenValid } }
            const res = {}
            //The function is called in the same way as in the various methods, passing the necessary authType and other information
            const response = verifyAuth(req, res, { authType: "User", username: "tester" })
            //The response object must contain a field that is a boolean value equal to true, it does not matter what the actual name of the field is
            //Checks on the "cause" field are omitted since it can be any string
            expect(Object.values(response).includes(true)).toBe(true)
        })

        test("Undefined tokens", () => {
            const req = { cookies: {} }
            const res = {}
            const response = verifyAuth(req, res, { authType: "Simple" })
            //The test is passed if the function returns an object with a false value, no matter its name
            expect(Object.values(response).includes(false)).toBe(true)
        })

        /**
         * The only situation where the response object is actually interacted with is the case where the access token must be refreshed
         */
        test("Access token expired and refresh token belonging to the requested user", () => {
            const req = { cookies: { accessToken: testerAccessTokenExpired, refreshToken: testerAccessTokenValid } }
            //The inner working of the cookie function is as follows: the response object's cookieArgs object values are set
            const cookieMock = (name, value, options) => {
                res.cookieArgs = { name, value, options };
            }
            //In this case the response object must have a "cookie" function that sets the needed values, as well as a "locals" object where the message must be set 
            const res = {
                cookie: cookieMock,
                locals: {},
            }
            const response = verifyAuth(req, res, { authType: "User", username: "tester" })
            //The response must have a true value (valid refresh token and expired access token)
            expect(Object.values(response).includes(true)).toBe(true)
            expect(res.cookieArgs).toEqual({
                name: 'accessToken', //The cookie arguments must have the name set to "accessToken" (value updated)
                value: expect.any(String), //The actual value is unpredictable (jwt string), so it must exist
                options: { //The same options as during creation
                    httpOnly: true,
                    path: '/api',
                    maxAge: 60 * 60 * 1000,
                    sameSite: 'none',
                    secure: true,
                },
            })
            //The response object must have a field that contains the message, with the name being either "message" or "refreshedTokenMessage"
            const message = res.locals.refreshedTokenMessage ? true : res.locals.message ? true : false
            expect(message).toBe(true)
        })
    })
});

describe("createCategory", () => { 
    
    test("Returns a 401 error if called by an authenticated user who is not an admin (authType = Admin)", (done) => {
        categories.create({
            type: "food",
            color: "red"
        }).then(() => {
            User.create({
                username: "admin",
                email: "admin@email.com",
                password: "adminPassword",
                refreshToken: adminAccessTokenValid,
                role: "Admin"
            }).then(() => {
                request(app)
                .post("/api/categories")
                .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
                .then((response) => {
                    expect(response.status).toBe(401)
                    expect(response.body.error).toBe("User doesn't have Admin privileges")
                    done() 
                })
                .catch((err) => done(err))
            })
        })
    })
    
    test("Returns a 400 error if the request body does not contain all the necessary attributes", (done) => {
        categories.create({
            type: "food",
            color: "red"
        }).then(() => {
            User.create({
                username: "admin",
                email: "admin@email.com",
                password: "adminPassword",
                refreshToken: adminAccessTokenValid,
                role: "Admin"
            }).then(() => {
                    request(app)
                    .post("/api/categories")
                    .set("Cookie", `accessToken=${adminAccessTokenValid};refreshToken=${adminAccessTokenValid}`)
                    .send({color:"red"})
                    .then((response) => {
                        expect(response.status).toBe(400)
                        expect(response.body.error).toBe("an attribute is missing")
                        done() 
                    })
                    .catch((err) => done(err))
            })
        })
    })

    test("Returns a 400 error if at least one of the parameters in the request body is an empty string", (done) => {
        categories.create({
            type: "food",
            color: "red"
        }).then(() => {
            User.create({
                username: "admin",
                email: "admin@email.com",
                password: "adminPassword",
                refreshToken: adminAccessTokenValid,
                role: "Admin"
            }).then(() => {
                request(app)
                .post("/api/categories")
                .set("Cookie", `accessToken=${adminAccessTokenValid};refreshToken=${adminAccessTokenValid}`)
                .send({type:'food',color:""})
                .then((response) => {
                    expect(response.status).toBe(400)
                    expect(response.body.error).toBe("an attribute is missing")
                    done() 
                })
                .catch((err) => done(err))
            })
        })
    })

    test("Returns a 400 error if the type of category passed in the request body represents an already existing category in the database", (done) => {
        categories.create({
            type:"food",
            color:"purple"
        }).then(() => {
            User.create({
                username: "admin",
                email: "admin@email.com",
                password: "adminPassword",
                refreshToken: adminAccessTokenValid,
                role: "Admin"
            }).then(() => {
                request(app)
                .post("/api/categories")
                .set("Cookie", `accessToken=${adminAccessTokenValid};refreshToken=${adminAccessTokenValid}`)
                .send({type:'food', color:"red"})
                .then((response) => {
                    expect(response.status).toBe(400)
                    expect(response.body.error).toBe("a category with this type already exists")
                    done() 
                })
                .catch((err) => done(err))
            })
        })
    })

    test("Returns the new created category", (done) => {
        categories.create({
            type:"food",
            color:"red"
        }).then(() => {
            User.create({
                username: "admin",
                email: "admin@email.com",
                password: "adminPassword",
                refreshToken: adminAccessTokenValid,
                role: "Admin"
            }).then(() => {
                request(app)
                .post("/api/categories")
                .set("Cookie", `accessToken=${adminAccessTokenValid};refreshToken=${adminAccessTokenValid}`)
                .send({type:"drink", color:"blue"})
                .then((response) => {
                    expect(response.status).toBe(200)
                    expect(response.body.data).toStrictEqual({type:"drink", color:"blue"})
                    done() 
                })
                .catch((err) => done(err))
            })
        })
    })
    
})

describe("updateCategory", () => { 
    
    test("Returns a 401 error if called by an authenticated user who is not an admin (authType = Admin)", (done) => {
        categories.create({
            type:"food",
            color:"yellow"
        }).then(() => {
            User.create({
                username: "admin",
                email: "admin@email.com",
                password: "admin",
                refreshToken: adminAccessTokenValid,
                role: "Admin"
            }).then(() => {
                request(app)
                .patch("/api/categories/food")
                .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
                .then((response) => {
                    expect(response.status).toBe(401)
                    expect(response.body.error).toBe("User doesn't have Admin privileges")
                    done() 
                })
                .catch((err) => done(err))
            })
        })
    })
    
    test("Returns 400 because the request body does not contain all the requested attributes", (done) => {
        categories.create({
            type:"food",
            color:"yellow"
        }).then(() => {
            User.create({
                username: "admin",
                email: "admin@email.com",
                password: "admin",
                refreshToken: adminAccessTokenValid,
                role: "Admin"
            }).then(() => {
                request(app)
                .patch("/api/categories/food")
                .set("Cookie", `accessToken=${adminAccessTokenValid};refreshToken=${adminAccessTokenValid}`)
                .send({type:"food"})
                .then((response) => {
                    expect(response.status).toBe(400)
                    expect(response.body.error).toBe("an attribute is missing")
                    done() 
                })
                .catch((err) => done(err))
            })
        })
    })

    test("Returns a 400 error if at least one of the parameters in the request body is an empty string", (done) => {
        categories.create({
            type:"food",
            color:"yellow"
        }).then(() => {
            User.create({
                username: "admin",
                email: "admin@email.com",
                password: "admin",
                refreshToken: adminAccessTokenValid,
                role: "Admin"
            }).then(() => {
                request(app)
                .patch("/api/categories/food")
                .set("Cookie", `accessToken=${adminAccessTokenValid};refreshToken=${adminAccessTokenValid}`)
                .send({type:"", color:"blue"})
                .then((response) => {
                    expect(response.status).toBe(400)
                    expect(response.body.error).toBe("an attribute is missing")
                    done() 
                })
                .catch((err) => done(err))
            })
        })
    })

    test("Returns a 400 error if the type of category passed as a route parameter does not represent a category in the database", (done) => {
        categories.create({
            type:"food",
            color:"green"
        }).then(() => {
            User.create({
                username: "admin",
                email: "admin@email.com",
                password: "admin",
                refreshToken: adminAccessTokenValid,
                role: "Admin"
            }).then(() => {
                request(app)
                .patch("/api/categories/unexistingCategory")
                .set("Cookie", `accessToken=${adminAccessTokenValid};refreshToken=${adminAccessTokenValid}`)
                .send({type:"food", color:"yellow"})
                .then((response) => {
                    expect(response.status).toBe(400)
                    expect(response.body.error).toBe("the category to modify does not exist")
                    done() 
                })
                .catch((err) => done(err))
            })
        })
    })

    test("Returns 400 because the new category type already exists as a different category in the db ", (done) => {
        categories.insertMany([{
                type:"food",
                color:"yellow"
            },{
                type:"drink",
                color:"blue"
            }
        ]).then(() => {
            User.create({
                username: "admin",
                email: "admin@email.com",
                password: "admin",
                refreshToken: adminAccessTokenValid,
                role: "Admin"
            }).then(() => {
                request(app)
                .patch("/api/categories/food")
                .set("Cookie", `accessToken=${adminAccessTokenValid};refreshToken=${adminAccessTokenValid}`)
                .send({type:"drink", color:"purple"})
                .then((response) => {
                    expect(response.status).toBe(400)
                    expect(response.body.error).toBe("a category with the new desired type already exists")
                    done() 
                })
                .catch((err) => done(err))
            })
        })
    })

    test("Returns the updated category with the changed transaction", (done) => {
        transactions.insertMany([
            {
                username:"username1",
                amount:20,
                type:"food",
                date:"2023-03-23T11:00:00Z"
            },
            {
                username:"username2",
                amount:25,
                type:"drink",
                date:"2023-07-23T10:00:00Z"
            }
        ]).then(() => {
            categories.insertMany([{
                type:"food",
                color:"yellow"
            },{
                type:"drink",
                color:"blue"
            }
            ]).then(() => {
                User.create({
                    username: "admin",
                    email: "admin@email.com",
                    password: "admin",
                    refreshToken: adminAccessTokenValid,
                    role: "Admin"
                }).then(() => {
                    request(app)
                    .patch("/api/categories/food")
                    .set("Cookie", `accessToken=${adminAccessTokenValid};refreshToken=${adminAccessTokenValid}`)
                    .send({type:"food", color:"purple"})
                    .then((response) => {
                        expect(response.status).toBe(200)
                        expect(response.body.data.message).toBe("Category edited successfully")
                        expect(response.body.data.count).toBe(0)
                        done() 
                    })
                    .catch((err) => done(err))
                })
            })
        })
    })

    test("Return the updated category and changes the transactions", (done) => {
        transactions.insertMany([
            {
                username:"username1",
                amount:20,
                type:"food",
                date:"2023-03-23T11:00:00Z"
            },
            {
                username:"username2",
                amount:25,
                type:"drink",
                date:"2023-07-23T10:00:00Z"
            }
        ]).then(() => {
            categories.insertMany([{
                type:"food",
                color:"yellow"
            },{
                type:"drink",
                color:"blue"
            }
            ]).then(() => {
                User.create({
                    username: "admin",
                    email: "admin@email.com",
                    password: "admin",
                    refreshToken: adminAccessTokenValid,
                    role: "Admin"
                }).then(() => {
                    request(app)
                    .patch("/api/categories/food")
                    .set("Cookie", `accessToken=${adminAccessTokenValid};refreshToken=${adminAccessTokenValid}`)
                    .send({type:"music", color:"yellow"})
                    .then((response) => {
                        expect(response.status).toBe(200)
                        expect(response.body.data.message).toBe("Category edited successfully")
                        expect(response.body.data.count).toBe(1)
                        done() 
                    })
                    .catch((err) => done(err))
                })
            })
        })
    })
})


describe("deleteCategory", () => { 
    test("Returns a 401 error if called by an authenticated user who is not an admin (authType = Admin)", (done) => {
        categories.create({
            type: "food",
            color: "red"
        }).then(() => {
            User.create({
                username: "admin",
                email: "admin@email.com",
                password: "adminPassword",
                refreshToken: adminAccessTokenValid,
                role: "Admin"
            }).then(() => {
                request(app)
                .delete("/api/categories")
                .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
                .then((response) => {
                    expect(response.status).toBe(401)
                    expect(response.body.error).toBe("User doesn't have Admin privileges")
                    done() 
                })
                .catch((err) => done(err))
            })
        })
    })

    test("Returns a 400 error if the request body does not contain all the necessary attributes", (done) => {
        categories.create({
            type: "food",
            color: "red"
        }).then(() => {
            User.create({
                username: "admin",
                email: "admin@email.com",
                password: "adminPassword",
                refreshToken: adminAccessTokenValid,
                role: "Admin"
            }).then(() => {
                request(app)
                .delete("/api/categories")
                .set("Cookie", `accessToken=${adminAccessTokenValid};refreshToken=${adminAccessTokenValid}`)
                .then((response) => {
                    expect(response.status).toBe(400)
                    expect(response.body.error).toBe("an attribute is missing")
                    done() 
                })
                .catch((err) => done(err))
            })
        })
    })

    test("Returns a 400 error if the array passed in the request body is empty", (done) => {
        categories.create({
            type: "food",
            color: "red"
        }).then(() => {
            categories.create({
                type: "drink",
                color: "blue"
            }).then(() => {
                User.create({
                    username: "admin",
                    email: "admin@email.com",
                    password: "adminPassword",
                    refreshToken: adminAccessTokenValid,
                    role: "Admin"
                }).then(() => {
                    request(app)
                    .delete("/api/categories")
                    .set("Cookie", `accessToken=${adminAccessTokenValid};refreshToken=${adminAccessTokenValid}`)
                    .send({types: [""]})
                    .then((response) => {
                        expect(response.status).toBe(400)
                        expect(response.body.error).toBe("a type is empty")
                        done() 
                    })
                    .catch((err) => done(err))
                })
            })
        })
    })    

    test("Returns a 400 error if called when there is only one category in the database", (done) => {
        categories.create({
            type: "food",
            color: "red"
        }).then(() => {
            User.create({
                username: "admin",
                email: "admin@email.com",
                password: "adminPassword",
                refreshToken: adminAccessTokenValid,
                role: "Admin"
            }).then(() => {
                request(app)
                .delete("/api/categories")
                .set("Cookie", `accessToken=${adminAccessTokenValid};refreshToken=${adminAccessTokenValid}`)
                .send({types:["food"]})
                .then((response) => {
                    expect(response.status).toBe(400)
                    expect(response.body.error).toBe("the only remaining category cannot be deleted")
                    done() 
                })
                .catch((err) => done(err))
            })
        })
    })

    test("Returns 400 because the request body contains one or more empty strings", (done) => {
        categories.insertMany([
            {
                type: "food",
                color: "red"
            },
            {
                type: "health",
                color: "purple"
            }
        ]).then(() => {
            User.create({
                username: "admin",
                email: "admin@email.com",
                password: "adminPassword",
                refreshToken: adminAccessTokenValid,
                role: "Admin"
            }).then(() => {
                request(app)
                .delete("/api/categories")
                .set("Cookie", `accessToken=${adminAccessTokenValid};refreshToken=${adminAccessTokenValid}`)
                .send({types:["food", ""]})
                .then((response) => {
                    expect(response.status).toBe(400)
                    expect(response.body.error).toBe("a type is empty")
                    done() 
                })
                .catch((err) => done(err))
            })
        })
    })

    test("Returns a 400 error if at least one of the types in the array does not represent a category in the database", (done) => {
        categories.insertMany([
            {
                type: "food",
                color: "red"
            },
            {
                type: "health",
                color: "purple"
            }
        ]).then(() => {
            User.create({
                username: "admin",
                email: "admin@email.com",
                password: "adminPassword",
                refreshToken: adminAccessTokenValid,
                role: "Admin"
            }).then(() => {
                request(app)
                .delete("/api/categories")
                .set("Cookie", `accessToken=${adminAccessTokenValid};refreshToken=${adminAccessTokenValid}`)
                .send({types:["food", "random"]})
                .then((response) => {
                    expect(response.status).toBe(400)
                    expect(response.body.error).toBe("one type does not represent an existing category")
                    done() 
                })
                .catch((err) => done(err))
            })
        })
    })
    
    test("Return deleted message", (done) => {
        transactions.insertMany([
            {
                username:"username1",
                amount:20,
                type:"food",
                date:"2023-03-23T11:00:00Z"
            },
            {
                username:"username3",
                amount:30,
                type:"health",
                date:"2023-09-22T11:00:00Z"
            }
        ]).then(() => {
            categories.insertMany([
                {
                    type: "food",
                    color: "red"
                },
                {
                    type: "health",
                    color: "purple"
                }
            ]).then(() => {
                User.create({
                    username: "admin",
                    email: "admin@email.com",
                    password: "adminPassword",
                    refreshToken: adminAccessTokenValid,
                    role: "Admin"
                }).then(() => {
                    request(app)
                    .delete("/api/categories")
                    .set("Cookie", `accessToken=${adminAccessTokenValid};refreshToken=${adminAccessTokenValid}`)
                    .send({types:["food", "health"]})
                    .then((response) => {
                        expect(response.status).toBe(200)
                        expect(response.body.data.message).toBe("Categories deleted")
                        expect(response.body.data.count).toBe(1)
                        done() 
                    })
                    .catch((err) => done(err))
                })
            })
        })
    })

    test("Returns categories deleted message", (done) => {
        transactions.insertMany([
            {
                username:"username1",
                amount:20,
                type:"food",
                date:"2023-03-23T11:00:00Z"
            },
            {
                username:"username3",
                amount:30,
                type:"health",
                date:"2023-09-22T11:00:00Z"
            }
        ]).then(() => {
            categories.insertMany([
                {
                    type: "food",
                    color: "red"
                },
                {
                    type: "health",
                    color: "green"
                }
            ]).then(() => {
                User.create({
                    username: "admin",
                    email: "admin@email.com",
                    password: "adminPassword",
                    refreshToken: adminAccessTokenValid,
                    role: "Admin"
                }).then(() => {
                    request(app)
                    .delete("/api/categories")
                    .set("Cookie", `accessToken=${adminAccessTokenValid};refreshToken=${adminAccessTokenValid}`)
                    .send({types:["food"]})
                    .then((response) => {
                        expect(response.status).toBe(200)
                        expect(response.body.data.message).toBe("Categories deleted")
                        expect(response.body.data.count).toBe(1)
                        done() 
                    })
                    .catch((err) => done(err))
                })
            })
        })
    })
})

describe("getCategories", () => { 
    test("Returns a 401 error if called by a user who is not authenticated (authType = Simple)", (done) => {
        categories.create({
            type: "food",
            color: "red"
        }).then(() => {
            User.create({
                username: "admin",
                email: "admin@email.com",
                password: "adminPassword",
                refreshToken: adminAccessTokenValid,
                role: "Admin"
            }).then(() => {
                request(app)
                .get("/api/categories")
                .set("Cookie", `noCookie`)
                .then((response) => {
                    expect(response.status).toBe(401)
                    expect(response.body.error).toBe("Unauthorized")
                    done() 
                })
                .catch((err) => done(err))
            })
        })
    })

    test("Return an array of objects, each one having attributes `type` and `color`", (done) => {
        categories.insertMany([{
            type:"food",
            color:"red"
        },{
            type:"health",
            color:"green"
        }
        ]).then(() => {
            User.create({
                username: "admin",
                email: "admin@email.com",
                password: "adminPassword",
                refreshToken: adminAccessTokenValid,
                role: "Admin"
            }).then(() => {
                request(app)
                .get("/api/categories")
                .set("Cookie", `accessToken=${adminAccessTokenValid};refreshToken=${adminAccessTokenValid}`)
                .then((response) => {
                    expect(response.status).toBe(200)
                    expect(response.body.data).toHaveLength(2)
                    expect(response.body.data[0].type).toBe("food")
                    expect(response.body.data[1].type).toBe("health")
                    done() 
                })
                .catch((err) => done(err))
            })
        })
    })

    test("Returns  an empty array if no categories are present", (done) => {
        User.create({
            username: "admin",
            email: "admin@email.com",
            password: "adminPassword",
            refreshToken: adminAccessTokenValid,
            role: "Admin"
        }).then(() => {
            request(app)
            .get("/api/categories")
            .set("Cookie", `accessToken=${adminAccessTokenValid};refreshToken=${adminAccessTokenValid}`)
            .then((response) => {
                expect(response.status).toBe(200)
                expect(response.body.data).toHaveLength(0)
                done() 
            })
            .catch((err) => done(err))
        })
    })
})

describe("createTransaction", () => { 
test("Returns a 401 error if called by an authenticated user who is not the same user as the one in the route parameter (authType = User)", (done) => {
    categories.create({
        type: "food",
        color: "red"
    }).then(() => {
        User.insertMany([{
            username: "tester",
            email: "tester@test.com",
            password: "tester",
            refreshToken: testerAccessTokenValid
        }, {
            username: "admin",
            email: "admin@email.com",
            password: "adminPassword",
            refreshToken: adminAccessTokenValid,
            role: "Admin"
        }]).then(() => {
            request(app)
            .post("/api/users/tester/transactions")
            .set("Cookie", `accessToken=${adminAccessTokenValid};refreshToken=${adminAccessTokenValid}`)
            .send({username:"tester", amount:"25", type:"food"})
            .then((response) => {
                expect(response.status).toBe(401)
                expect(response.body.error).toBe("You can't access the info of another user")
                done() 
            })
            .catch((err) => done(err))
        })})
})

    test("Returns a 400 error if the request body does not contain all the necessary attributes", (done) => {
        categories.create({
            type: "food",
            color: "red"
        }).then(() => {
            User.insertMany([{
                username: "tester",
                email: "tester@test.com",
                password: "tester",
                refreshToken: testerAccessTokenValid
            }, {
                username: "admin",
                email: "admin@email.com",
                password: "adminPassword",
                refreshToken: adminAccessTokenValid,
                role: "Admin"
            }]).then(() => {
                request(app)
                .post("/api/users/tester/transactions")
                .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
                .send({username:"tester", amount:"25"})
                .then((response) => {
                    expect(response.status).toBe(400)
                    expect(response.body.error).toBe("an attribute is missing")
                    done() 
                })
                .catch((err) => done(err))
            })})
    })

    test("Returns 400 because the required category is not present in the database", (done) => {
        categories.create({
            type: "food",
            color: "red"
        }).then(() => {
            User.insertMany([{
                username: "tester",
                email: "tester@test.com",
                password: "tester",
                refreshToken: testerAccessTokenValid
            }, {
                username: "admin",
                email: "admin@email.com",
                password: "adminPassword",
                refreshToken: adminAccessTokenValid,
                role: "Admin"
            }]).then(() => {
                request(app)
                .post("/api/users/tester/transactions")
                .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
                .send({username:"tester", amount:"30", type:"sport"})
                .then((response) => {
                    expect(response.status).toBe(400)
                    expect(response.body.error).toBe("the desired type does not identify an existing category")
                    done() 
                })
                .catch((err) => done(err))
            })})
    })

    test("Returns a 400 error if the username passed in the request body is not equal to the one passed as a route parameter", (done) => {
        categories.create({
            type: "food",
            color: "red"
        }).then(() => {
            User.insertMany([{
                username: "tester",
                email: "tester@test.com",
                password: "tester",
                refreshToken: testerAccessTokenValid
            }, {
                username: "admin",
                email: "admin@email.com",
                password: "adminPassword",
                refreshToken: adminAccessTokenValid,
                role: "Admin"
            }]).then(() => {
                request(app)
                .post("/api/users/tester/transactions")
                .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
                .send({username:"username1", amount:"30", type:"food"})
                .then((response) => {
                    expect(response.status).toBe(400)
                    expect(response.body.error).toBe("the desired username does not identify an existing user")
                    done() 
                })
                .catch((err) => done(err))
            })})
    })

    test("Returns a 400 error if the username passed as a route parameter does not represent a user in the database", (done) => {
        categories.create({
            type: "food",
            color: "red"
        }).then(() => {
            User.insertMany([{
                username: "randomusername",
                email: "randomusername@test.com",
                password: "randompassword",
                refreshToken: testerAccessTokenValid
            }, {
                username: "admin",
                email: "admin@email.com",
                password: "adminPassword",
                refreshToken: adminAccessTokenValid,
                role: "Admin"
            }]).then(() => {
                request(app)
                .post("/api/users/tester/transactions")
                .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
                .send({username:"tester", amount:"30", type:"food"})
                .then((response) => {
                    expect(response.status).toBe(400)
                    expect(response.body.error).toBe("the desired username does not identify an existing user")
                    done() 
                })
                .catch((err) => done(err))
            })})
    })

    test("Returns a 400 error if the amount passed in the request body cannot be parsed as a floating value (negative numbers are accepted)", (done) => {
        categories.create({
            type: "food",
            color: "red"
        }).then(() => {
            User.insertMany([{
                username: "tester",
                email: "tester@test.com",
                password: "tester",
                refreshToken: testerAccessTokenValid
            }, {
                username: "admin",
                email: "admin@email.com",
                password: "adminPassword",
                refreshToken: adminAccessTokenValid,
                role: "Admin"
            }]).then(() => {
                request(app)
                .post("/api/users/tester/transactions")
                .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
                .send({username:"tester", amount:"randomamount", type:"food"})
                .then((response) => {
                    expect(response.status).toBe(400)
                    expect(response.body.error).toBe("the amount is not parsable as a floating value number")
                    done() 
                })
                .catch((err) => done(err))
            })})
    })

    test("Return the transaction", (done) => {
        categories.create({
            type: "food",
            color: "red"
        }).then(() => {
            User.insertMany([{
                username: "tester",
                email: "tester@test.com",
                password: "tester",
                refreshToken: testerAccessTokenValid
            }, {
                username: "admin",
                email: "admin@email.com",
                password: "adminPassword",
                refreshToken: adminAccessTokenValid,
                role: "Admin"
            }]).then(() => {
                request(app)
                .post("/api/users/tester/transactions")
                .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
                .send({username:"tester", amount:20, type:"food"})
                .then((response) => {
                    expect(response.status).toBe(200)
                    expect(response.body.data.username).toBe("tester") 
                    expect(response.body.data.amount).toBe(20)
                    expect(response.body.data.type).toBe("food")
                    done() 
                })
                .catch((err) => done(err))
            })})
    })
})

describe("getAllTransactions", () => { 
    test("Returns a 401 error if called by an authenticated user who is not an admin (authType = Admin)", (done) => {
        request(app)
        .get("/api/transactions")
        .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
        .then((response) => {
            expect(response.status).toBe(401)
            expect(response.body.error).toBe("User doesn't have Admin privileges")
            done() 
        })
        .catch((err) => done(err))
    })

    test("Return all transactions", (done) => {
        categories.insertMany([{
            type: "food",
            color: "red"
        },{
            type: "drink",
            color: "blue"
        }]).then(() => {
            transactions.insertMany([
                {
                    username:"tester",
                    amount:30,
                    type:"food",
                    date:"2023-05-19T10:00:00Z"
                },
                {
                    username:"username1",
                    amount:100,
                    type:"drink",
                    date:"2023-05-19T10:00:00Z"
                }
            ]).then(()=>{
                request(app)
                .get("/api/transactions")
                .set("Cookie", `accessToken=${adminAccessTokenValid};refreshToken=${adminAccessTokenValid}`)
                .then((response) => {
                    expect(response.status).toBe(200)
                    expect(response.body.data[0]).toStrictEqual({ username:"tester", amount:30, type:"food", date:"2023-05-19T10:00:00.000Z", color:"red"})
                    expect(response.body.data[1]).toStrictEqual({ username:"username1", amount:100, type:"drink", date:"2023-05-19T10:00:00.000Z", color:"blue"})
                    done() 
                })
                .catch((err) => done(err))
            })
        })
        
    })

    test("Return empty if no transactions are present", (done) => {
        categories.insertMany([{
            type: "food",
            color: "red"
        },{
            type: "drink",
            color: "blue"
        }]).then(() => {
            request(app)
            .get("/api/transactions")
            .set("Cookie", `accessToken=${adminAccessTokenValid};refreshToken=${adminAccessTokenValid}`)
            .then((response) => {
                expect(response.status).toBe(200)
                expect(response.body.data).toHaveLength(0)
                done() 
            })
            .catch((err) => done(err))
        })
        
    })
})

describe("getTransactionsByUser", () => { 
    test("Returns a 401 error if called by an authenticated user who is not an admin (authType = Admin) if the route is `/api/transactions/users/:username`", (done) => {
        request(app)
        .get("/api/transactions/users/tester")
        .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
        .then((response) => {
            expect(response.status).toBe(401)
            expect(response.body.error).toBe("User doesn't have Admin privileges")
            done() 
        })
        .catch((err) => done(err))
    })
    
    test("Returns a 401 error if called by an authenticated user who is not the same user as the one in the route (authType = User)", (done) => {
        request(app)
        .get("/api/users/randomUser/transactions")
        .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
        .then((response) => {
            expect(response.status).toBe(401)
            expect(response.body.error).toBe("You can't access the info of another user")
            done() 
        })
        .catch((err) => done(err))
    })

    test("Returns a 400 error if the username passed as a route parameter does not represent a user in the database", (done) => {
        request(app)
        .get("/api/users/tester/transactions")
        .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
        .then((response) => {
            expect(response.status).toBe(400)
            expect(response.body.error).toBe("The user does not exist")
            done() 
        })
        .catch((err) => done(err))
    })

    test("Returns a 400 error if the username passed as a route parameter does not represent a user in the database", (done) => {
        request(app)
        .get("/api/transactions/users/tester")
        .set("Cookie", `accessToken=${adminAccessTokenValid};refreshToken=${adminAccessTokenValid}`)
        .then((response) => {
            expect(response.status).toBe(400)
            expect(response.body.error).toBe("The user does not exist")
            done() 
        })
        .catch((err) => done(err))
    })

    test("Return all the transactions of the selected user (authType=Admin)", (done) => {
        User.insertMany([
            {
                username: "tester",
                email: "tester@test.com",
                password: "tester",
                refreshToken: testerAccessTokenValid
            }, {
                username: "admin",
                email: "admin@email.com",
                password: "adminPassword",
                refreshToken: adminAccessTokenValid,
                role: "Admin"
            }
        ]).then(
            categories.insertMany([{
                type: "food",
                color: "red"
            },{
                type: "drink",
                color: "blue"
            }]).then(
                transactions.insertMany([
                    {
                        username:"tester",
                        amount:30,
                        type:"food",
                        date:"2023-05-19T10:00:00Z"
                    },
                    {
                        username:"tester",
                        amount:20,
                        type:"drink",
                        date:"2023-05-19T10:00:00Z"
                    },
                    {
                        username:"admin",
                        amount: 90,
                        type:"sport",
                        date:"2023-05-19T10:00:00Z"
                    }

                ]).then(
                    request(app)
                    .get("/api/transactions/users/tester")
                    .set("Cookie", `accessToken=${adminAccessTokenValid};refreshToken=${adminAccessTokenValid}`)
                    .then((response) => {
                        expect(response.status).toBe(200)
                        expect(response.body.data).toHaveLength(2)
                        expect(response.body.data[0]).toStrictEqual({ username:"tester", amount:30, type:"food", date:"2023-05-19T10:00:00.000Z", color:"red"})
                        expect(response.body.data[1]).toStrictEqual({ username:"tester", amount:20, type:"drink", date:"2023-05-19T10:00:00.000Z", color:"blue"}) 
                        done() 
                    })
                    .catch((err) => done(err))
                )
            )
        )
    })

    test("Return empty array if the user does not have any transaction (authType=Admin)", (done) => {
        User.insertMany([
            {
                username: "tester",
                email: "tester@test.com",
                password: "tester",
                refreshToken: testerAccessTokenValid
            }, {
                username: "admin",
                email: "admin@email.com",
                password: "adminPassword",
                refreshToken: adminAccessTokenValid,
                role: "Admin"
            }
        ]).then(
            categories.insertMany([{
                type: "food",
                color: "red"
            },{
                type: "drink",
                color: "blue"
            }]).then(
                transactions.insertMany([
                    {
                        username:"username1",
                        amount:100,
                        type:"food",
                        date:"2023-05-19T10:00:00Z"
                    },
                    {
                        username:"username1",
                        amount: 25,
                        type:"sport",
                        date:"2023-05-19T10:00:00Z"
                    },
                    {
                        username:"admin",
                        amount:60,
                        type:"shopping",
                        date:"2023-05-19T10:00:00Z"
                    }
                ]).then(
                    request(app)
                    .get("/api/transactions/users/tester")
                    .set("Cookie", `accessToken=${adminAccessTokenValid};refreshToken=${adminAccessTokenValid}`)
                    .then((response) => {
                        expect(response.status).toBe(200)
                        expect(response.body.data).toHaveLength(0)
                        done() 
                    })
                    .catch((err) => done(err))
                )
            )
        )
    })

    test("Return all transactions authType=User", (done) => {
        User.insertMany([
            {
                username: "tester",
                email: "tester@test.com",
                password: "tester",
                refreshToken: testerAccessTokenValid
            }, {
                username: "admin",
                email: "admin@email.com",
                password: "adminPassword",
                refreshToken: adminAccessTokenValid,
                role: "Admin"
            }
        ]).then(
            categories.insertMany([{
                type: "food",
                color: "red"
            },{
                type: "drink",
                color: "blue"
            }]).then(
                transactions.insertMany([
                    {
                        username:"tester",
                        amount:25,
                        type:"food",
                        date:"2023-05-19T10:00:00Z"
                    },
                    {
                        username:"tester",
                        amount:10,
                        type:"drink",
                        date:"2023-05-19T10:00:00Z"
                    },
                    {
                        username:"admin",
                        amount: 80,
                        type:"shopping",
                        date:"2023-05-19T10:00:00Z"
                    }
                ]).then(
                    request(app)
                    .get("/api/users/tester/transactions/")
                    .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
                    .then((response) => {
                        expect(response.status).toBe(200)
                        expect(response.body.data).toHaveLength(2)
                        expect(response.body.data[0]).toStrictEqual({ username:"tester", amount:25, type:"food", date:"2023-05-19T10:00:00.000Z", color:"red"})
                        expect(response.body.data[1]).toStrictEqual({ username:"tester", amount:10, type:"drink", date:"2023-05-19T10:00:00.000Z", color:"blue"}) 
                        done() 
                    })
                    .catch((err) => done(err))
                )
            )
        )
    })

    test("Return all transactions of user with amount larger or equal to 20", (done) => {
        User.insertMany([
            {
                username: "tester",
                email: "tester@test.com",
                password: "tester",
                refreshToken: testerAccessTokenValid
            }, {
                username: "admin",
                email: "admin@email.com",
                password: "adminPassword",
                refreshToken: adminAccessTokenValid,
                role: "Admin"
            }
        ]).then(
            categories.insertMany([{
                type: "food",
                color: "red"
            },{
                type: "drink",
                color: "blue"
            }]).then(
                transactions.insertMany([
                    {
                        username:"tester",
                        amount:30,
                        type:"food",
                        date:"2023-05-19T10:00:00Z"
                    },
                    {
                        username:"tester",
                        amount:15,
                        type:"drink",
                        date:"2023-05-19T10:00:00Z"
                    },
                    {
                        username:"admin",
                        amount: 40,
                        type:"sport",
                        date:"2023-05-19T10:00:00Z"
                    }
                ]).then(
                    request(app)
                    .get("/api/users/tester/transactions?min=20")
                    .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
                    .then((response) => {
                        expect(response.status).toBe(200)
                        expect(response.body.data).toHaveLength(1)
                        expect(response.body.data[0]).toStrictEqual({ username:"tester", amount:30, type:"food", date:"2023-05-19T10:00:00.000Z", color:"red"})
                        done() 
                    })
                    .catch((err) => done(err))
                )
            )
        )
    })

    test("Return all the transactions with amount smaller or equal to 20", (done) => {
        User.insertMany([
            {
                username: "tester",
                email: "tester@test.com",
                password: "tester",
                refreshToken: testerAccessTokenValid
            }, {
                username: "admin",
                email: "admin@email.com",
                password: "adminPassword",
                refreshToken: adminAccessTokenValid,
                role: "Admin"
            }
        ]).then(
            categories.insertMany([{
                type: "food",
                color: "red"
            },{
                type: "drink",
                color: "blue"
            }]).then(
                transactions.insertMany([
                    {
                        username:"tester",
                        amount:50,
                        type:"food",
                        date:"2023-05-19T10:00:00Z"
                    },
                    {
                        username:"tester",
                        amount:10,
                        type:"drink",
                        date:"2023-05-19T10:00:00Z"
                    },
                    {
                        username:"admin",
                        amount: 15,
                        type:"sport",
                        date:"2023-05-19T10:00:00Z"
                    }
                ]).then(
                    request(app)
                    .get("/api/users/tester/transactions?max=20")
                    .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
                    .then((response) => {
                        expect(response.status).toBe(200)
                        expect(response.body.data).toHaveLength(1)
                        expect(response.body.data[0]).toStrictEqual({ username:"tester", amount:10, type:"drink", date:"2023-05-19T10:00:00.000Z", color:"blue"}) 
                        done() 
                    })
                    .catch((err) => done(err))
                )
            )
        )
    })

    test("Return all transactions inside the range 20-50 (authType=User)", (done) => {
        User.insertMany([
            {
                username: "tester",
                email: "tester@test.com",
                password: "tester",
                refreshToken: testerAccessTokenValid
            }, {
                username: "admin",
                email: "admin@email.com",
                password: "adminPassword",
                refreshToken: adminAccessTokenValid,
                role: "Admin"
            }
        ]).then(
            categories.insertMany([{
                type: "food",
                color: "red"
            },{
                type: "drink",
                color: "blue"
            }]).then(
                transactions.insertMany([
                    {
                        username:"tester",
                        amount:30,
                        type:"food",
                        date:"2023-05-19T10:00:00Z"
                    },
                    {
                        username:"tester",
                        amount: 25,
                        type:"food",
                        date:"2023-05-19T10:00:00Z"
                    },
                    {
                        username:"tester",
                        amount:10,
                        type:"drink",
                        date:"2023-05-19T10:00:00Z"
                    }
                ]).then(
                    request(app)
                    .get("/api/users/tester/transactions?min=20&max=50")
                    .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
                    .then((response) => {
                        expect(response.status).toBe(200)
                        expect(response.body.data).toHaveLength(2)
                        expect(response.body.data[0]).toStrictEqual({ username:"tester", amount:30, type:"food", date:"2023-05-19T10:00:00.000Z", color:"red"})
                        expect(response.body.data[1]).toStrictEqual({ username:"tester", amount:25, type:"food", date:"2023-05-19T10:00:00.000Z", color:"red"}) 
                        done() 
                    })
                    .catch((err) => done(err))
                )
            )
        )
    })

    test("Return 400 error when the min or max is not a number", (done) => {
        User.insertMany([
            {
                username: "tester",
                email: "tester@test.com",
                password: "tester",
                refreshToken: testerAccessTokenValid
            }, {
                username: "admin",
                email: "admin@email.com",
                password: "adminPassword",
                refreshToken: adminAccessTokenValid,
                role: "Admin"
            }
        ]).then(
            categories.insertMany([{
                type: "food",
                color: "red"
            },{
                type: "drink",
                color: "blue"
            }]).then(
                transactions.insertMany([
                    {
                        username:"tester",
                        amount:100,
                        type:"food",
                        date:"2023-05-19T10:00:00Z"
                    },
                    {
                        username:"tester",
                        amount:45,
                        type:"drink",
                        date:"2023-04-19T10:00:00Z"
                    },
                    {
                        username:"admin",
                        amount: 30,
                        type:"sport",
                        date:"2023-04-19T10:00:00Z"
                    }
                ]).then(
                    request(app)
                    .get("/api/users/tester/transactions?min=notanumber")
                    .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
                    .then((response) => {
                        expect(response.status).toBe(400)
                        expect(response.body.error).toBe("Impossible to parse float") 
                        done() 
                    })
                    .catch((err) => done(err))
                )
            )
        )
    })

    test("Return all transactions after or at the same date as 22/04/2023  (authType=User)", (done) => {
        User.insertMany([
            {
                username: "tester",
                email: "tester@test.com",
                password: "tester",
                refreshToken: testerAccessTokenValid
            }, {
                username: "admin",
                email: "admin@email.com",
                password: "adminPassword",
                refreshToken: adminAccessTokenValid,
                role: "Admin"
            }
        ]).then(
            categories.insertMany([{
                type: "food",
                color: "red"
            },{
                type: "drink",
                color: "blue"
            }]).then(
                transactions.insertMany([
                    {
                        username:"tester",
                        amount:35,
                        type:"food",
                        date:"2024-05-19T10:00:00Z"
                    },
                    {
                        username:"tester",
                        amount:10,
                        type:"drink",
                        date:"2023-03-18T10:00:00Z"
                    },
                    {
                        username:"admin",
                        amount: 50,
                        type:"sport",
                        date:"2023-05-19T10:00:00Z"
                    }
                ]).then(
                    request(app)
                    .get("/api/users/tester/transactions?from=2023-04-22")
                    .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
                    .then((response) => {
                        expect(response.status).toBe(200)
                        expect(response.body.data).toHaveLength(1)
                        expect(response.body.data[0]).toStrictEqual({ username:"tester", amount:35, type:"food", date:"2024-05-19T10:00:00.000Z", color:"red"})
                        done() 
                    })
                    .catch((err) => done(err))
                )
            )
        )
    })

    test("Return all transactions before (or the same day) 19/05/2023 (authType=User)", (done) => {
        User.insertMany([
            {
                username: "tester",
                email: "tester@test.com",
                password: "tester",
                refreshToken: testerAccessTokenValid
            }, {
                username: "admin",
                email: "admin@email.com",
                password: "adminPassword",
                refreshToken: adminAccessTokenValid,
                role: "Admin"
            }
        ]).then(
            categories.insertMany([{
                type: "food",
                color: "red"
            },{
                type: "drink",
                color: "blue"
            }]).then(
                transactions.insertMany([
                    {
                        username:"tester",
                        amount:100,
                        type:"food",
                        date:"2023-05-19T10:00:00.000Z"
                    },
                    {
                        username:"tester",
                        amount:20,
                        type:"drink",
                        date:"2023-05-25T10:00:00Z"
                    },
                    {
                        username:"admin",
                        amount: -1,
                        type:"papers",
                        date:"2023-05-25T10:00:00Z"
                    }
                ]).then(
                    request(app)
                    .get("/api/users/tester/transactions?upTo=2023-05-19")
                    .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
                    .then((response) => {
                        expect(response.status).toBe(200)
                        expect(response.body.data).toHaveLength(1)
                        expect(response.body.data[0]).toStrictEqual({ username:"tester", amount:100, type:"food", date:"2023-05-19T10:00:00.000Z", color:"red"}) 
                        done() 
                    })
                    .catch((err) => done(err))
                )
            )
        )
    })

    test("Return all transactions between 01/06-30/06 2023 (authType=User)", (done) => {
        User.insertMany([
            {
                username: "tester",
                email: "tester@test.com",
                password: "tester",
                refreshToken: testerAccessTokenValid
            }, {
                username: "admin",
                email: "admin@email.com",
                password: "adminPassword",
                refreshToken: adminAccessTokenValid,
                role: "Admin"
            }
        ]).then(
            categories.insertMany([{
                type: "food",
                color: "red"
            },{
                type: "drink",
                color: "blue"
            }]).then(
                transactions.insertMany([
                    {
                        username:"tester",
                        amount:30,
                        type:"food",
                        date:"2023-05-19T10:00:00Z"
                    },
                    {
                        username:"tester",
                        amount: 25,
                        type:"food",
                        date:"2023-06-19T10:00:00.000Z"
                    },
                    {
                        username:"tester",
                        amount:30,
                        type:"drink",
                        date:"2023-06-19T10:00:00.000Z"
                    }
                ]).then(
                    request(app)
                    .get("/api/users/tester/transactions?from=2023-06-01&upTo=2023-06-30")
                    .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
                    .then((response) => {
                        expect(response.status).toBe(200)
                        expect(response.body.data).toHaveLength(2)
                        expect(response.body.data[0]).toStrictEqual({ username:"tester", amount:25, type:"food", date:"2023-06-19T10:00:00.000Z", color:"red"})
                        expect(response.body.data[1]).toStrictEqual({ username:"tester", amount:30, type:"drink", date:"2023-06-19T10:00:00.000Z", color:"blue"}) 
                        done() 
                    })
                    .catch((err) => done(err))
                )
            )
        )
    })

    test("Return all transactions of 2023-01-20 (authType=User)", (done) => {
        User.insertMany([
            {
                username: "tester",
                email: "tester@test.com",
                password: "tester",
                refreshToken: testerAccessTokenValid
            }, {
                username: "admin",
                email: "admin@email.com",
                password: "adminPassword",
                refreshToken: adminAccessTokenValid,
                role: "Admin"
            }
        ]).then(
            categories.insertMany([{
                type: "food",
                color: "red"
            },{
                type: "drink",
                color: "blue"
            }]).then(
                transactions.insertMany([
                    {
                        username:"tester",
                        amount:10,
                        type:"drink",
                        date:"2023-01-20T10:00:00Z"
                    },
                    {
                        username:"admin",
                        amount: 30,
                        type:"sport",
                        date:"2023-05-19T10:00:00Z"
                    }
                ]).then(
                    request(app)
                    .get("/api/users/tester/transactions?date=2023-01-20")
                    .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
                    .then((response) => {
                        expect(response.status).toBe(200)
                        expect(response.body.data).toHaveLength(1)
                        expect(response.body.data[0]).toStrictEqual({ username:"tester", amount:10, type:"drink", date:"2023-01-20T10:00:00.000Z", color:"blue"}) 
                        done() 
                    })
                    .catch((err) => done(err))
                )
            )
        )
    })

    test("Return error 400 when the limits are the same  (authType=User)", (done) => {
        User.insertMany([
            {
                username: "tester",
                email: "tester@test.com",
                password: "tester",
                refreshToken: testerAccessTokenValid
            }, {
                username: "admin",
                email: "admin@email.com",
                password: "adminPassword",
                refreshToken: adminAccessTokenValid,
                role: "Admin"
            }
        ]).then(
            categories.insertMany([{
                type: "food",
                color: "red"
            },{
                type: "drink",
                color: "blue"
            }]).then(
                transactions.insertMany([
                    {
                        username:"tester",
                        amount:20,
                        type:"food",
                        date:"2023-05-19T10:00:00Z"
                    },
                    {
                        username:"tester",
                        amount:10,
                        type:"drink",
                        date:"2023-05-19T10:00:00Z"
                    }
                ]).then(
                    request(app)
                    .get("/api/users/tester/transactions?date=2023-05-19&from=2023-05-19")
                    .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
                    .then((response) => {
                        expect(response.status).toBe(400)
                        expect(response.body.error).toBe("You can't have the parameter date with the parameter from and upto") 
                        done() 
                    })
                    .catch((err) => done(err))
                )
            )
        )
    })

    test("Return 400 when ivalid date format", (done) => {
        User.insertMany([
            {
                username: "tester",
                email: "tester@test.com",
                password: "tester",
                refreshToken: testerAccessTokenValid
            }, {
                username: "admin",
                email: "admin@email.com",
                password: "adminPassword",
                refreshToken: adminAccessTokenValid,
                role: "Admin"
            }
        ]).then(
            categories.insertMany([{
                type: "food",
                color: "red"
            },{
                type: "drink",
                color: "blue"
            }]).then(
                transactions.insertMany([
                    {
                        username:"tester",
                        amount:20,
                        type:"food",
                        date:"2023-05-19T10:00:00Z"
                    },
                    {
                        username:"tester",
                        amount:10,
                        type:"drink",
                        date:"2023-05-19T10:00:00Z"
                    }
                ]).then(
                    request(app)
                    .get("/api/users/tester/transactions?date=19-may-23")
                    .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
                    .then((response) => {
                        expect(response.status).toBe(400)
                        expect(response.body.error).toBe("Invalid format for date") 
                        done() 
                    })
                    .catch((err) => done(err))
                )
            )
        )
    })

    test("Return empty array if user has no transactions", (done) => {
        User.insertMany([
            {
                username: "tester",
                email: "tester@test.com",
                password: "tester",
                refreshToken: testerAccessTokenValid
            }, {
                username: "admin",
                email: "admin@email.com",
                password: "adminPassword",
                refreshToken: adminAccessTokenValid,
                role: "Admin"
            }
        ]).then(
            categories.insertMany([{
                type: "food",
                color: "red"
            },{
                type: "drink",
                color: "blue"
            }]).then(
                transactions.insertMany([
                    {
                        username:"username1",
                        amount:100,
                        type:"food",
                        date:"2023-05-19T10:00:00Z"
                    },
                    {
                        username:"username2",
                        amount: 30,
                        type:"sport",
                        date:"2023-05-19T10:00:00Z"
                    }
                ]).then(
                    request(app)
                    .get("/api/users/tester/transactions/")
                    .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
                    .then((response) => {
                        expect(response.status).toBe(200)
                        expect(response.body.data).toHaveLength(0)
                        done() 
                    })
                    .catch((err) => done(err))
                )
            )
        )
    })
})

describe("getTransactionsByUserByCategory", () => { 
    test("Returns a 401 error if called by an authenticated user who is not an admin (authType = Admin) if the route is `/api/transactions/users/:username/category/:category`", (done) => {
        request(app)
        .get("/api/transactions/users/tester/category/categoryName")
        .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
        .then((response) => {
            expect(response.status).toBe(401)
            expect(response.body.error).toBe("User doesn't have Admin privileges")
            done() 
        })
        .catch((err) => done(err))
    })
    
    test("Returns a 401 error if called by an authenticated user who is not the same user as the one in the route (authType = User)", (done) => {
        request(app)
        .get("/api/users/randomusername/transactions/category/categoryName")
        .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
        .then((response) => {
            expect(response.status).toBe(401)
            expect(response.body.error).toBe("You can't access the info of another user")
            done() 
        })
        .catch((err) => done(err))
    })

    test("Returns a 400 error if the username passed as a route parameter does not represent a user in the database", (done) => {
        request(app)
        .get("/api/users/tester/transactions/category/categoryName")
        .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
        .then((response) => {
            expect(response.status).toBe(400)
            expect(response.body.error).toBe("The user does not exist")
            done() 
        })
        .catch((err) => done(err))
    })

    test("Returns a 400 error if the category passed as a route parameter does not represent a category in the database", (done) => {
        User.insertMany([
            {
                username: "tester",
                email: "tester@test.com",
                password: "tester",
                refreshToken: testerAccessTokenValid
            }, {
                username: "admin",
                email: "admin@email.com",
                password: "adminPassword",
                refreshToken: adminAccessTokenValid,
                role: "Admin"
            }
        ]).then(
            request(app)
            .get("/api/transactions/users/tester/category/randomCategory")
            .set("Cookie", `accessToken=${adminAccessTokenValid};refreshToken=${adminAccessTokenValid}`)
            .then((response) => {
                expect(response.status).toBe(400)
                expect(response.body.error).toBe("The category does not exist")
                done() 
            })
            .catch((err) => done(err))
        )
    })

    test("Returns all transactions filtered by Category type", (done) => {
        User.insertMany([
            {
                username: "tester",
                email: "tester@test.com",
                password: "tester",
                refreshToken: testerAccessTokenValid
            }, {
                username: "admin",
                email: "admin@email.com",
                password: "adminPassword",
                refreshToken: adminAccessTokenValid,
                role: "Admin"
            }
        ]).then(
            categories.insertMany([{
                type: "food",
                color: "red"
            },{
                type: "drink",
                color: "blue"
            }]).then(
                transactions.insertMany([
                    {
                        username:"tester",
                        amount:25,
                        type:"food",
                        date:"2023-05-19T10:00:00Z"
                    },
                    {
                        username:"tester",
                        amount:10,
                        type:"drink",
                        date:"2023-05-19T10:00:00Z"
                    },
                    {
                        username:"admin",
                        amount: 30,
                        type:"sport",
                        date:"2023-05-19T10:00:00Z"
                    }
                ]).then(
                    request(app)
                    .get("/api/transactions/users/tester/category/food")
                    .set("Cookie", `accessToken=${adminAccessTokenValid};refreshToken=${adminAccessTokenValid}`)
                    .then((response) => {
                        expect(response.status).toBe(200)
                        expect(response.body.data).toHaveLength(1)
                        expect(response.body.data[0]).toStrictEqual({
                            username:"tester",
                            amount:25,
                            type:"food",
                            date:"2023-05-19T10:00:00.000Z",
                            color:"red"
                        })
                        done() 
                    })
                    .catch((err) => done(err))
                )
            )
        )
    })

    test("Returns empty array if the user doesn't have transactions for the selected Category", (done) => {
        User.insertMany([
            {
                username: "tester",
                email: "tester@test.com",
                password: "tester",
                refreshToken: testerAccessTokenValid
            }, {
                username: "admin",
                email: "admin@email.com",
                password: "adminPassword",
                refreshToken: adminAccessTokenValid,
                role: "Admin"
            }
        ]).then(
            categories.insertMany([{
                type: "food",
                color: "red"
            },{
                type: "drink",
                color: "blue"
            }]).then(
                transactions.insertMany([
                    {
                        username:"username1",
                        amount:30,
                        type:"food",
                        date:"2023-05-19T10:00:00Z"
                    },
                    {
                        username:"admin",
                        amount: 30,
                        type:"sport",
                        date:"2023-05-19T10:00:00Z"
                    },
                    {
                        username:"tester",
                        amount:10,
                        type:"drink",
                        date:"2023-05-19T10:00:00Z"
                    }
                ]).then(
                    request(app)
                    .get("/api/users/tester/transactions/category/food")
                    .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
                    .then((response) => {
                        expect(response.status).toBe(200)
                        expect(response.body.data).toHaveLength(0)
                        done() 
                    })
                    .catch((err) => done(err))
                )
            )
        )
    })
})

describe("getTransactionsByGroup", () => { 
    test("Returns a 400 error if the group name passed as a route parameter does not represent a group in the database authType=Admin", (done) => {
        request(app)
        .get("/api/transactions/groups/randomgroupname")
        .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
        .then((response) => {
            expect(response.status).toBe(400)
            expect(response.body.error).toBe("The group does not exist")
            done() 
        })
        .catch((err) => done(err))
    })

    test("Returns a 400 error if the group name passed as a route parameter does not represent a group in the database authType=User", (done) => {
        request(app)
        .get("/api/groups/randomgroupname/transactions")
        .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
        .then((response) => {
            expect(response.status).toBe(400)
            expect(response.body.error).toBe("The group does not exist")
            done() 
        })
        .catch((err) => done(err))
    })

    test("Returns a 401 error if called by an authenticated user who is not an admin (authType = Admin)", (done) => {
        Group.create({
            name:"group1",
            members:[
                {
                    email:"tester@test.com"
                },
                {
                    email:"admin@email.com"
                }
            ]
        }).then(
            request(app)
            .get("/api/transactions/groups/group1")
            .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
            .then((response) => {
                expect(response.body.error).toBe("User doesn't have Admin privileges")

                expect(response.status).toBe(401)
                done() 
            })
            .catch((err) => done(err))
        )
    })
    
    test("Returns a 401 error if called by an authenticated user who is not part of the group (authType = Group)", (done) => {
        Group.create({
            name:"group1",
            members:[
                {
                    email:"nottester@test.com"
                },
                {
                    email:"admin@email.com"
                }
            ]
        }).then(
            request(app)
            .get("/api/groups/group1/transactions")
            .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
            .then((response) => {
                expect(response.status).toBe(401)
                expect(response.body.error).toBe("User is not in the group")
                done() 
            })
            .catch((err) => done(err))
        )
    })

    test("Return all transactions by group", (done) => {
        Group.insertMany([
            {
                name:"group1",
                members:[
                    {
                        email:"tester@test.com"
                    },
                    {
                        email:"tester2@email.com"
                    }
                ]
            },
            {
                name:"group22",
                members:[
                    {
                        email:"mario@test.com"
                    },
                    {
                        email:"luigi@email.com"
                    }
                ]
            }
        ]).then(
            User.insertMany([
                {
                    username: "tester",
                    email: "tester@test.com",
                    password: "tester",
                    refreshToken: testerAccessTokenValid
                }, {
                    username: "tester2",
                    email: "tester2@email.com",
                    password: "tester2",
                    refreshToken: adminAccessTokenValid,
                    role: "Admin"
                }
            ]).then(
                categories.insertMany([{
                    type: "food",
                    color: "red"
                },{
                    type: "drink",
                    color: "blue"
                }]).then(
                    transactions.insertMany([
                        {
                            username:"tester",
                            amount:20,
                            type:"food",
                            date:"2023-05-19T10:00:00Z"
                        },
                        {
                            username:"tester2",
                            amount: 15,
                            type:"drink",
                            date:"2023-05-19T10:00:00Z"
                        },
                        {
                            username:"mario",
                            amount:25,
                            type:"sport",
                            date:"2023-05-19T10:00:00Z"
                        }
                    ]).then(
                        request(app)
                        .get("/api/groups/group1/transactions")
                        .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
                        .then((response) => {
                            expect(response.status).toBe(200)
                            expect(response.body.data).toHaveLength(2)
                            expect(response.body.data[0]).toStrictEqual({
                                username:"tester",
                                amount:20,
                                type:"food",
                                date:"2023-05-19T10:00:00.000Z",
                                color:"red"
                            })
                            expect(response.body.data[1]).toStrictEqual({
                                username:"tester2",
                                amount:15,
                                type:"drink",
                                date:"2023-05-19T10:00:00.000Z",
                                color:"blue"
                            })
                            done() 
                        })
                        .catch((err) => done(err))
                    )
                )
            )
        )
        
    })

    test("Return empty array if the group has no transactions", (done) => {
        Group.insertMany([
            {
                name:"group22",
                members:[
                    {
                        email:"mario@test.com"
                    },
                    {
                        email:"luigi@email.com"
                    }
                ]
            },
            {
                name:"group1",
                members:[
                    {
                        email:"lebron@test.com"
                    },
                    {
                        email:"james@email.com"
                    }
                ]
            }
        ]).then(
            User.insertMany([
                {
                    username: "mario",
                    email: "mario@test.com",
                    password: "mario",
                    refreshToken: testerAccessTokenValid
                }, {
                    username: "luigi",
                    email: "luigi@email.com",
                    password: "luigiPassword",
                    refreshToken: adminAccessTokenValid,
                    role: "Admin"
                }
            ]).then(
                categories.insertMany([{
                    type: "food",
                    color: "red"
                },{
                    type: "sport",
                    color: "green"
                }]).then(
                    transactions.insertMany([
                        {
                            username:"mario",
                            amount:100,
                            type:"food",
                            date:"2023-05-19T10:00:00Z"
                        },
                        {
                            username:"mario",
                            amount: 20,
                            type:"sport",
                            date:"2023-05-19T10:00:00Z"
                        },
                        {
                            username:"luigi",
                            amount:30,
                            type:"food",
                            date:"2023-05-19T10:00:00Z"
                        }
                    ]).then(
                        request(app)
                        .get("/api/transactions/groups/group1")
                        .set("Cookie", `accessToken=${adminAccessTokenValid};refreshToken=${adminAccessTokenValid}`)
                        .then((response) => {
                            expect(response.status).toBe(200)
                            expect(response.body.data).toHaveLength(0)
                            done() 
                        })
                        .catch((err) => done(err))
                    )
                )
            )
        )
    })

})

describe("getTransactionsByGroupByCategory", () => { 
    test("Returns a 400 error if the group name passed as a route parameter does not represent a group in the database authType=Admin", (done) => {
        request(app)
        .get("/api/transactions/groups/randomGroup/category/randomcategoryname")
        .set("Cookie", `accessToken=${adminAccessTokenValid};refreshToken=${adminAccessTokenValid}`)
        .then((response) => {
            expect(response.status).toBe(400)
            expect(response.body.error).toBe("The group does not exist")
            done() 
        })
        .catch((err) => done(err))
    })

    test("Returns a 400 error if the group name passed as a route parameter does not represent a group in the database authType=User", (done) => {
        request(app)
        .get("/api/groups/randomGroup/transactions/category/randomcategoryname")
        .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
        .then((response) => {
            expect(response.status).toBe(400)
            expect(response.body.error).toBe("The group does not exist")
            done() 
        })
        .catch((err) => done(err))
    })

    test("Returns a 401 error if called by an authenticated user who is not an admin (authType = Admin)", (done) => {
        categories.create({
            type: "randomcategory",
            color: "red"
        }).then(() => {
            Group.create({
                name:"group1",
                members:[
                    {
                        email:"mario@test.com"
                    },
                    {
                        email:"luigi@email.com"
                    }
                ]
            }).then(
                request(app)
                .get("/api/transactions/groups/group1/category/randomcategory")
                .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
                .then((response) => {
                    expect(response.status).toBe(401)
                    expect(response.body.error).toBe("User doesn't have Admin privileges")
                    done() 
                })
                .catch((err) => done(err))
            )
        });
    })
    
    
    test("Returns a 401 error if called by an authenticated user who is not part of the group (authType = Group)", (done) => {
        categories.create({
            type: "randomcategory",
            color: "yellow"
        }).then(() => {
            Group.create({
                name:"group1",
                members:[
                    {
                        email:"mario@test.com"
                    },
                    {
                        email:"luigi@email.com"
                    }
                ]
            }).then(() => {
                request(app)
                .get("/api/groups/group1/transactions/category/randomcategory")
                .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
                .then((response) => {
                    expect(response.status).toBe(401)
                    expect(response.body.error).toBe("User is not in the group")
                    done() 
                })
                .catch((err) => done(err))
            })
        });
    })
    

    test("Returns a 400 error if the category passed as a route parameter does not represent a category in the database", (done) => {
        Group.create({
            name:"group1",
            members:[
                {
                    email:"mario@test.com"
                },
                {
                    email:"luigi@email.com"
                }
            ]
        }).then(
            request(app)
            .get("/api/groups/group1/transactions/category/food")
            .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
            .then((response) => {
                expect(response.status).toBe(400)
                expect(response.body.error).toBe("The category does not exist")
                done() 
            })
            .catch((err) => done(err))
        )
    })

    test("Returns all transactions of the group for a category", (done) => {
        Group.insertMany([
            {
                name:"group1",
                members:[
                    {
                        email:"tester@test.com"
                    },
                    {
                        email:"admin@email.com"
                    }
                ]
            },
            {
                name:"group2",
                members:[
                    {
                        email:"user2@test.com"
                    },
                    {
                        email:"admin2@email.com"
                    }
                ]
            }
        ]).then(
            User.insertMany([
                {
                    username: "tester",
                    email: "tester@test.com",
                    password: "tester",
                    refreshToken: testerAccessTokenValid
                }, {
                    username: "admin",
                    email: "admin@email.com",
                    password: "admin",
                    refreshToken: adminAccessTokenValid,
                    role: "Admin"
                }
            ]).then(
                categories.insertMany([{
                    type: "food",
                    color: "red"
                },{
                    type: "sport",
                    color: "green"
                }]).then(
                    transactions.insertMany([
                        {
                            username:"tester",
                            amount:100,
                            type:"food",
                            date:"2023-05-19T10:00:00Z"
                        },
                        {
                            username:"admin",
                            amount: 20,
                            type:"sport",
                            date:"2023-05-19T10:00:00Z"
                        },
                        {
                            username:"user2",
                            amount:30,
                            type:"shopping",
                            date:"2023-05-19T10:00:00Z"
                        }
                    ]).then(
                        request(app)
                        .get("/api/groups/group1/transactions/category/sport")
                        .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
                        .then((response) => {
                            expect(response.status).toBe(200)
                            expect(response.body.data).toHaveLength(1)
                            expect(response.body.data[0]).toStrictEqual({
                                username:"admin",
                                amount:20,
                                type:"sport",
                                date:"2023-05-19T10:00:00.000Z",
                                color:"green"
                            })
                            done()
                        })
                        .catch((err) => done(err))
                    )
                )
            )
        )
        
    })


    test("Return empty array if the group has no transactions in the selected category", (done) => {
        Group.insertMany([
            {
                name:"nba",
                members:[
                    {
                        email:"lebron@test.com"
                    },
                    {
                        email:"james@email.com"
                    }
                ]
            },
            {
                name:"champions",
                members:[
                    {
                        email:"cristiano@test.com"
                    },
                    {
                        email:"ronaldo@email.com"
                    }
                ]
            }
        ]).then(
            User.insertMany([
                {
                    username: "lebron",
                    email: "lebron@test.com",
                    password: "lebron",
                    refreshToken: testerAccessTokenValid
                }, {
                    username: "james",
                    email: "james@email.com",
                    password: "jamesPassword",
                    refreshToken: adminAccessTokenValid,
                    role: "Admin"
                }
            ]).then(
                categories.insertMany([{
                    type: "food",
                    color: "red"
                },{
                    type: "sport",
                    color: "green"
                }]).then(
                    transactions.insertMany([
                        {
                            username:"james",
                            amount: 30,
                            type:"sport",
                            date:"2023-05-19T10:00:00Z"
                        },
                        {
                            username:"lebron",
                            amount:50,
                            type:"sport",
                            date:"2023-05-19T10:00:00Z"
                        }
                    ]).then(
                        request(app)
                        .get("/api/transactions/groups/nba/category/food")
                        .set("Cookie", `accessToken=${adminAccessTokenValid};refreshToken=${adminAccessTokenValid}`)
                        .then((response) => {
                            expect(response.status).toBe(200)
                            expect(response.body.data).toHaveLength(0)
                            done() 
                        })
                        .catch((err) => done(err))
                    )
                )
            )
        )
    })

    test("Return empty array if there are no transactions by the group in any category", (done) => {
        Group.insertMany([
            {
                name:"group1",
                members:[
                    {
                        email:"name1@test.com"
                    },
                    {
                        email:"name2@email.com"
                    }
                ]
            },
            {
                name:"group3",
                members:[
                    {
                        email:"name4@test.com"
                    },
                    {
                        email:"name5@email.com"
                    }
                ]
            }
        ]).then(
            User.insertMany([
                {
                    username: "name1",
                    email: "name1@test.com",
                    password: "password1",
                    refreshToken: testerAccessTokenValid
                }, {
                    username: "name2",
                    email: "name2@email.com",
                    password: "adminPassword",
                    refreshToken: adminAccessTokenValid,
                    role: "Admin"
                }
            ]).then(
                categories.insertMany([{
                    type: "food",
                    color: "red"
                },{
                    type: "sport",
                    color: "green"
                }]).then(
                    transactions.insertMany([
                        {
                            username:"name4",
                            amount: 20,
                            type:"food",
                            date:"2023-05-19T10:00:00Z"
                        },
                        {
                            username:"name5",
                            amount:30,
                            type:"sport",
                            date:"2023-05-19T10:00:00Z"
                        }
                    ]).then(
                        request(app)
                        .get("/api/transactions/groups/group1/category/sport")
                        .set("Cookie", `accessToken=${adminAccessTokenValid};refreshToken=${adminAccessTokenValid}`)
                        .then((response) => {
                            expect(response.status).toBe(200)
                            expect(response.body.data).toHaveLength(0)
                            done() 
                        })
                        .catch((err) => done(err))
                    )
                )
            )
        )
    })
})


describe("deleteTransaction", () => { 
    test("Returns a 400 error if the `_id` in the request body represents a transaction made by a different user than the one in the route", (done) => {
        request(app)
        .delete("/api/users/randomuser/transactions")
        .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
        .then((response) => {
            expect(response.status).toBe(401)
            expect(response.body.error).toBe("You can't access the info of another user")
            done() 
        })
        .catch((err) => done(err))
    })

    test("Returns a 400 error if the request body does not contain all the necessary attributes", (done) => {
        request(app)
        .delete("/api/users/tester/transactions")
        .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
        .send({})
        .then((response) => {
            expect(response.status).toBe(400)
            expect(response.body.error).toBe("An attribute is missing")
            done() 
        })
        .catch((err) => done(err))
    })

    test("Returns a 400 error if the `_id` in the request body is an empty string", (done) => {
        request(app)
        .delete("/api/users/tester/transactions")
        .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
        .send({_id:""})
        .then((response) => {
            expect(response.status).toBe(400)
            expect(response.body.error).toBe("An attribute is missing")
            done() 
        })
        .catch((err) => done(err))
    })

    test("Returns a 400 error if the username passed as a route parameter does not represent a user in the database", (done) => {
        request(app)
        .delete("/api/users/tester/transactions")
        .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
        .send({_id:"testtest"})
        .then((response) => {
            expect(response.status).toBe(400)
            expect(response.body.error).toBe("The user does not exist")
            done() 
        })
        .catch((err) => done(err))
    })

    test("Returns a 400 error if the `_id` in the request body represents a transaction made by a different user than the one in the route", (done) => {
        User.create({
            username: "tester",
            email: "tester@test.com",
            password: "tester",
            refreshToken: testerAccessTokenValid
        }).then(
            request(app)
            .delete("/api/users/tester/transactions")
            .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
            .send({_id:"605c75f6c0f91b76258b78d7"})
            .then((response) => {
                expect(response.status).toBe(400)
                expect(response.body.error).toBe("The transaction does not exist")
                done() 
            })
            .catch((err) => done(err))
        )
    })

    test("Succesfully deleted a transaction", (done) => {
        transactions.create({
            username:"tester",
            amount:20,
            type:"food",
            date:"2023-05-19T10:00:00Z"
        }).then((newTransaction) => {
            const validId = newTransaction._id;
            User.create({
                username: "tester",
                email: "tester@test.com",
                password: "tester",
                refreshToken: testerAccessTokenValid
            }).then(
                request(app)
                .delete("/api/users/tester/transactions")
                .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
                .send({_id:validId})
                .then((response) => {
                    expect(response.status).toBe(200)
                    expect(response.body.data.message).toBe("Transaction deleted")
                    done() 
                })
                .catch((err) => done(err))
            )
        })
    })

})

describe("deleteTransactions", () => { 
    test("Returns a 401 error if called by an authenticated user who is not an admin (authType = Admin)", (done) => {
        request(app)
        .delete("/api/transactions")
        .set("Cookie", `accessToken=${testerAccessTokenValid};refreshToken=${testerAccessTokenValid}`)
        .then((response) => {
            expect(response.status).toBe(401)
            expect(response.body.error).toBe("User doesn't have Admin privileges")
            done() 
        })
        .catch((err) => done(err))
    })

    test("Returns 400 the request body does not contain the requested attributes", (done) => {
        request(app)
        .delete("/api/transactions")
        .set("Cookie", `accessToken=${adminAccessTokenValid};refreshToken=${adminAccessTokenValid}`)
        .send({})
        .then((response) => {
            expect(response.status).toBe(400)
            expect(response.body.error).toBe("An attribute is missing")
            done() 
        })
        .catch((err) => done(err))
    })

    test("Returns a 400 error if the request body does not contain all the necessary attributes", (done) => {
        request(app)
        .delete("/api/transactions")
        .set("Cookie", `accessToken=${adminAccessTokenValid};refreshToken=${adminAccessTokenValid}`)
        .send({_ids:[]})
        .then((response) => {
            expect(response.status).toBe(400)
            expect(response.body.error).toBe("Ids array cannot be empty")
            done() 
        })
        .catch((err) => done(err))
    })

    test("Returns a 400 error if at least one of the ids in the array does not represent a transaction in the database", (done) => {
        transactions.insertMany([
            {
                username:"username1",
                amount:20,
                type:"food",
                date:"2023-03-23T11:00:00Z"
            },
                        {
                username:"username2",
                amount:25,
                type:"drink",
                date:"2023-07-23T10:00:00Z"
            }
        ]).then((returnValue)=>{
            const validId = returnValue[0]._id
            request(app)
            .delete("/api/transactions")
            .set("Cookie", `accessToken=${adminAccessTokenValid};refreshToken=${adminAccessTokenValid}`)
            .send({_ids:[validId, "605c75f6c0f91b76258b78d7"]})
            .then((response) => {
                expect(response.status).toBe(400)
                expect(response.body.error).toBe("at least one of ids does not have a corresponding transaction")
                done() 
            })
            .catch((err) => done(err))
        })
    })

    test("Return succesful deleted transactions", (done) => {
        transactions.insertMany([
            {
                username:"username1",
                amount:20,
                type:"food",
                date:"2023-03-23T11:00:00Z"
            },
            {
                username:"username2",
                amount:25,
                type:"drink",
                date:"2023-07-23T10:00:00Z"
            },
            {
                username:"admin",
                amount:30,
                type:"food",
                date:"2023-05-19T10:00:00Z"
            }
        ]).then((returnValue)=>{
            const ValidIdexample1 = returnValue[0]._id
            const ValidIdexample2 = returnValue[2]._id
            request(app)
            .delete("/api/transactions")
            .set("Cookie", `accessToken=${adminAccessTokenValid};refreshToken=${adminAccessTokenValid}`)
            .send({_ids:[ValidIdexample1, ValidIdexample2]})
            .then((response) => {
                expect(response.status).toBe(200)
                expect(response.body.data.message).toBe("Transactions deleted")
                done() 
            })
            .catch((err) => done(err))
        })
    })
})