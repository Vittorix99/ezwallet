import request from 'supertest';
import { app } from '../app';
import { User, Group } from '../models/User.js';
import { transactions, categories } from '../models/model';
import mongoose, { Model } from 'mongoose';
import dotenv from 'dotenv';
import { getGroups } from '../controllers/users';
import { response } from 'express';


const tokenAdmin="eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiIiLCJpYXQiOjE2ODUwOTA0NjgsImV4cCI6MTcxNjYyNjQ2OSwiYXVkIjoiIiwic3ViIjoiIiwiZW1haWwiOiJ1c2VyMUB0ZXN0LmNvbSIsInVzZXJuYW1lIjoidXNlcjEiLCJyb2xlIjoiQWRtaW4ifQ.IxcRGjDVWmuce5Vb7_i-cpfWeOfmviL3850WujfswrM";
const tokenUser="eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiIiLCJpYXQiOjE2ODUwOTA0NjgsImV4cCI6MTcxNjYyNjQ2OSwiYXVkIjoiIiwic3ViIjoiIiwiZW1haWwiOiJ1c2VyMkB0ZXN0LmNvbSIsInVzZXJuYW1lIjoidXNlcjIiLCJyb2xlIjoiUmVndWxhciJ9.UB0TxrkCHJpdfrvhaa1PhcTEhpxK-YQ0eqWXQ3P4mgc";
/* 
* Necessary setup in order to create a new database for testing purposes before starting the execution of test cases.
 * Each test suite has its own database in order to avoid different tests accessing the same database at the same time and expecting different data.
 */
dotenv.config();

beforeAll(async () => {
  const dbName = "testingDatabaseUser";
  const url = `${process.env.MONGO_URI}/${dbName}`;

  await mongoose.connect(url, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });

});
/**
 * After all test cases have been executed the database is deleted.
 * This is done so that subsequent executions of the test suite start with an empty database.
 */
afterAll(async () => {
  await mongoose.connection.db.dropDatabase();
  await mongoose.connection.close();
});

describe("getUsers", () => {
  
   //Database is cleared before each test case, in order to allow insertion of data tailored for each specific test case.
   
  beforeEach(async () => {
    await User.deleteMany({})
  })
  test("should return empty list if there are no users", (done) => {
    request(app)
      .get("/api/users")
      .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
      .then((response) => {
        expect(response.status).toBe(200)
        expect(response.body.data).toHaveLength(0)
        done()
      })
      .catch((err) => done(err)) 
    })
  test("should retrieve 401 error, user is not an admin", (done) => {
    request(app)
      .get("/api/users")
      .set("Cookie", `accessToken=${tokenUser}; refreshToken=${tokenUser}`)
      .then((response) => {
        expect(response.status).toBe(401)
        done()
      })
      .catch((err) => done(err)) 
    })
  

  test("should retrieve list of all users", (done) => {
    User.create({
      username: "adminTester",
      email: "test@admin.com",
      password: "tester",
      role: "Admin"
    }).then(() => {
      request(app)
        .get("/api/users")
        .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
        .then((response) => {
          expect(response.status).toBe(200)
          expect(response.body.data).toHaveLength(1)
          expect(response.body.data[0].username).toEqual("adminTester")
          expect(response.body.data[0].email).toEqual("test@admin.com")
          expect(response.body.data[0].role).toEqual("Admin")
          done() 
        })
        .catch((err) => done(err))
    })
  })
})
describe("getUser", () => {

  beforeEach(async () => {
    await User.deleteMany({})
  })

  test("should return error 400 if there are no users", (done) => {
    request(app)
      .get("/api/users/test")
      .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
      .then((response) => {
        expect(response.status).toBe(400)
        done()
      })
      .catch((err) => done(err))
  })

  test("should return error 401 if user is not admin", (done) => {
    request(app)
      .get("/api/users/test")
      .set("Cookie", `accessToken=${tokenUser}; refreshToken=${tokenUser}`)
      .then((response) => {
        expect(response.status).toBe(401)
        done()
      })
      .catch((err) => done(err))
  })

  test("should retrieve object having user's attributes", (done) => {
    User.create({
      username: "tester",
      email: "test@test.com",
      password: "tester",
      role:"Admin"
    }).then(() => {
      request(app)
        .get("/api/users/tester")
        .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
        .then((response) => {
          expect(response.status).toBe(200)
          //expect(response.body).toHaveLength(1)
          expect(response.body.data.username).toEqual("tester")
          expect(response.body.data.email).toEqual("test@test.com")
          expect(response.body.data.role).toEqual("Admin")
          done() // Notify Jest that the test is complete
        })
        .catch((err) => done(err))
    })
  })
 })

describe("createGroup", () => {

  beforeEach(async () => {
    await Group.deleteMany({})
    await User.deleteMany({})

    await User.create({
      username: "tester1",
      email: "user1@test.com",
      password: "tester",
    })
    await User.create({
      username: "tester2",
      email: "test2@test.com",
      password: "tester",
    })
  })
  afterEach(async () => {
    await Group.deleteMany({})
    await User.deleteMany({})
  })

  test("user not authenticated", (done) => {
    const reqBody={
      name:"newGroup",
      memberEmails:["test2@test.com"]
    }
    request(app)
      .post("/api/groups")
      .send(reqBody)
      .then((response) => {
        expect(response.status).toBe(401)
        done() // Notify Jest that the test is complete
      })
      .catch((err) => done(err))
  
  })
test("should retrieve object group", (done) => {
  const reqBody={
    name:"testGroup",
    memberEmails:["user1@test.com", "test2@test.com"]
  }
  request(app)
    .post("/api/groups")
    .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
    .send(reqBody)
    .then((response) => {
      expect(response.status).toBe(200)
      expect(response.body.data.group.name).toEqual("testGroup")
      expect(response.body.data.group.members).toHaveLength(2)
      expect(response.body.data.group.members[0].email).toEqual("user1@test.com")
      expect(response.body.data.group.members[1].email).toEqual("test2@test.com")
      expect(response.body.data.membersNotFound).toHaveLength(0)
      expect(response.body.data.alreadyInGroup).toHaveLength(0)
      done() // Notify Jest that the test is complete
    })
    .catch((err) => done(err))
  })
test("should retrieve object group, but one user doesn't exist and one is already in a group ", (done) => {
  const reqBody={
    name:"testGroup",
    memberEmails:["user1@test.com", "test2@test.com","test3@test.com", "test4@test.com"]
  }
  User.create({
    username: "tester3",
    email: "test3@test.com",
    password: "tester",
  }).then(()=>{
      Group.create({
        name:"existingGroup",
        members:[{email:"test3@test.com"}]
        }).then(() => {
        request(app)
          .post("/api/groups")
          .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
          .send(reqBody)
          .then((response) => {
            expect(response.status).toBe(200)
            expect(response.body.data.group.name).toEqual("testGroup")
            expect(response.body.data.group.members).toHaveLength(2);
            expect(response.body.data.group.members[0].email).toEqual("user1@test.com")
            expect(response.body.data.group.members[1].email).toEqual("test2@test.com")
            expect(response.body.data.membersNotFound).toHaveLength(1);
            expect(response.body.data.alreadyInGroup).toHaveLength(1);
            //Non ci sono esempi su come debba essere returnato members not found -> per ora è un vettore di stringe
            expect(response.body.data.membersNotFound[0]).toEqual("test4@test.com")
            expect(response.body.data.alreadyInGroup[0]).toEqual("test3@test.com")
            done() // Notify Jest that the test is complete
          })
        })
      })
    .catch((err) => done(err))
  })
  test("should retrieve an error 400 because group name is already taken", (done) => {
   
    const reqBody={
      name:"existingGroup",
      memberEmails:["test1@test.com"]
    }
    Group.create({
      name:"existingGroup",
      members:[{email:"test2@test.com"}]
    }).then(() => {
      request(app)
        .post("/api/groups")
        .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
        .send(reqBody)
        .then((response) => {
          expect(response.status).toBe(400)
          done() // Notify Jest that the test is complete
        })
        .catch((err) => done(err))
    })
  })
  test("should retrieve an error 400 because all the `memberEmails` either do not exist or are already in a group", (done) => {
    const reqBody={
      name:"Group1",
      memberEmails:["user1@test.com", "test2@test.com", "test4@test.com"]
    }
    Group.create({
      name:"existingGroup",
      members:[{email:"test2@test.com"}]
    }).then(() => {
      request(app)
        .post("/api/groups")
        .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
        .send(reqBody)
        .then((response) => {
          expect(response.status).toBe(400)
          done() // Notify Jest that the test is complete
        })
        .catch((err) => done(err))
    })
  })
  test("should retrieve a group and the user who create the group has to be in members even if he is not in the membersEmail array", (done) => {
    const reqBody={
      name:"newGroup",
      memberEmails:["test2@test.com"]
    }
    request(app)
      .post("/api/groups")
      .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
      .send(reqBody)
      .then((response) => {
        expect(response.status).toBe(200)
        expect(response.body.data.group.name).toEqual("newGroup")
        expect(response.body.data.group.members).toHaveLength(2);
        expect(response.body.data.group.members[0].email).toEqual("test2@test.com")
        expect(response.body.data.group.members[1].email).toEqual("user1@test.com")
        done() // Notify Jest that the test is complete
      })
      .catch((err) => done(err))
  
  })
  test("should retrieve an error 400 because the user who create the group is already in an other group", (done) =>{
    const reqBody={
      name:"newGroup",
      memberEmails:["test2@test.com"]
    }
    Group.create({
      name:"existingGroup",
      members:[{email:"user1@test.com"}]
    }).then(() => {
      request(app)
        .post("/api/groups")
        .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
        .send(reqBody)
        .then((response) => {
          expect(response.status).toBe(400)
          done() // Notify Jest that the test is complete
        })
        .catch((err) => done(err))
    })
  })
  test("should retrieve an error 400 because request body does not contain name attributes", (done) =>{
    const reqBody={
      memberEmails:["test2@test.com"]
    }
      request(app)
        .post("/api/groups")
        .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
        .send(reqBody)
        .then((response) => {
          expect(response.status).toBe(400)
          done() // Notify Jest that the test is complete
        })
        .catch((err) => done(err))
  })
  test("should retrieve an error 400 because request body does not contain email attributes", (done) =>{
    const reqBody={
      name:"newGroup",
    }
      request(app)
        .post("/api/groups")
        .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
        .send(reqBody)
        .then((response) => {
          expect(response.status).toBe(400)
          done() // Notify Jest that the test is complete
        })
        .catch((err) => done(err))
  })

  test("should retrieve an error 400 because at least on of the email has the wrong format", (done) =>{
    const reqBody={
      name:"newGroup",
      memberEmails:["test2atest.com"]
    }
      request(app)
        .post("/api/groups")
        .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
        .send(reqBody)
        .then((response) => {
          expect(response.status).toBe(400)
          done() // Notify Jest that the test is complete
        })
        .catch((err) => done(err))
  })
  test("should retrieve an error 400 because at least on of the email is an empty string", (done) =>{
    const reqBody={
      name:"newGroup",
      memberEmails:["test2atest.com", ""]
    }
      request(app)
        .post("/api/groups")
        .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
        .send(reqBody)
        .then((response) => {
          expect(response.status).toBe(400)
          done() // Notify Jest that the test is complete
        })
        .catch((err) => done(err))
  })
})

describe("getGroups",  () => {
  beforeEach(async () => {
    await Group.deleteMany({})
    await User.deleteMany({})

    await User.create({
      username: "tester1",
      email: "user1@test.com",
      password: "tester",
    })
    await User.create({
      username: "tester2",
      email: "test2@test.com",
      password: "tester",
    })
  })

  test("should retrieve all groups", (done) => {
    Group.create({
      name: "group1",
      members:[{email:"user1@test.com"}]
    }).then(() => {
      Group.create({
        name: "group2",
        members:[{email:"test2@test.com"}]
      }).then(() => {
        request(app)
          .get("/api/groups")
          .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
          .then((response) => {
            expect(response.status).toBe(200)
            expect(response.body.data[0].name).toEqual("group1")
            expect(response.body.data[0].members).toHaveLength(1);
            expect(response.body.data[0].members[0].email).toEqual("user1@test.com")
            expect(response.body.data[1].name).toEqual("group2")
            expect(response.body.data[1].members).toHaveLength(1);
            expect(response.body.data[1].members[0].email).toEqual("test2@test.com")
            done() // Notify Jest that the test is complete
        })
      })
    })
    .catch((err) => done(err))
  })

  test("should retrieve a 401 error beacuse user is not an Admin ", (done) => {
    Group.create({
      name: "group1",
      members:[{email:"user1@test.com"},{email:"test2@test.com"}]
    }).then(() => {
      request(app)
        .get("/api/groups")
        .set("Cookie", `accessToken=${tokenUser}; refreshToken=${tokenUser}`)
        .then((response) => {
          expect(response.status).toBe(401)
          done() // Notify Jest that the test is complete
    })
    .catch((err) => done(err))
    })
  })
})
describe("getGroup", () => { 
  beforeEach(async () => {
    await Group.deleteMany({})
    await User.deleteMany({})

    await User.create({
      username: "tester2",
      email: "test2@test.com",
      password: "tester",
    })
  })

  test("should retrieve a group, the Admin is inside the group", (done) => {
    Group.create({
      name: "group1",
      members:[{email:"user1@test.com"},{email:"test2@test.com"}]
    }).then(() => {
      request(app)
        .get("/api/groups/group1")
        .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
        .then((response) => {
          expect(response.status).toBe(200)
          expect(response.body.data.group.name).toEqual("group1")
          expect(response.body.data.group.members).toHaveLength(2);
          expect(response.body.data.group.members[0].email).toEqual("user1@test.com")
          expect(response.body.data.group.members[1].email).toEqual("test2@test.com")
          done() // Notify Jest that the test is complete
    })
    .catch((err) => done(err))
    })
  })
  test("should retrieve a group, the Admin is NOT inside the group", (done) => {
    Group.create({
      name: "group1",
      members:[{email:"test2@test.com"}]
    }).then(() => {
      request(app)
        .get("/api/groups/group1")
        .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
        .then((response) => {
          expect(response.status).toBe(200)
          expect(response.body.data.group.name).toEqual("group1")
          expect(response.body.data.group.members).toHaveLength(1);
          expect(response.body.data.group.members[0].email).toEqual("test2@test.com")
          done() // Notify Jest that the test is complete
    })
    .catch((err) => done(err))
    })
  })
  test("should retrieve a group, user is in the group", (done) => {
    User.create({
      username: "regular",
      email: "user2@test.com",
      password: "tester",
    })
    Group.create({
      name: "group1",
      members:[{email:"user2@test.com"}, {email:"test2@test.com"}]
    }).then(() => {
      request(app)
        .get("/api/groups/group1")
        .set("Cookie", `accessToken=${tokenUser}; refreshToken=${tokenUser}`)
        .then((response) => {
          expect(response.status).toBe(200)
          expect(response.body.data.group.name).toEqual("group1")
          expect(response.body.data.group.members).toHaveLength(2);
          expect(response.body.data.group.members[0].email).toEqual("user2@test.com")
          expect(response.body.data.group.members[1].email).toEqual("test2@test.com")
          done() // Notify Jest that the test is complete
    })
    .catch((err) => done(err))
    })
  })
  test("should retrieve a 400 error, user is NOT in the group", (done) => {
    User.create({
      username: "regular",
      email: "user2@test.com",
      password: "tester",
    }).then(()=>{
      User.create({
        username: "tester1",
        email: "user1@test.csom",
        password: "tester",
      }).then(()=>{
        Group.create({
          name: "group1",
          members:[{email:"user1@test.com"}, {email:"test2@test.com"}]
        }).then(() => {
          request(app)
            .get("/api/groups/group1")
            .set("Cookie", `accessToken=${tokenUser}; refreshToken=${tokenUser}`)
            .then((response) => {
              expect(response.status).toBe(401)
              done()
        })
        .catch((err) => done(err))
        })
      })
    })
  })
  test("should retrieve a 400 error, the grou doesn't exist", (done) => {
    Group.create({
      name: "group2",
      members:[{email:"user1@test.com"}, {email:"test2@test.com"}]
    }).then(() => {
      request(app)
        .get("/api/groups/group1")
        .set("Cookie", `accessToken=${tokenUser}; refreshToken=${tokenUser}`)
        .then((response) => {
          expect(response.status).toBe(400)
          done()
      })
      .catch((err) => done(err))    
    })
  })
})

describe("addToGroup",() => {
  beforeEach(async () => {
    await Group.deleteMany({})
    await User.deleteMany({})

    await User.create({
      username: "tester1",
      email: "test1@test.com",
      password: "tester",
    })
    await User.create({
      username: "tester2",
      email: "test2@test.com",
      password: "tester",
    })
  })

  test("should retrieve an error 401, because a user uses the admin route", (done) => {
    const reqBody={
      emails:["test1@test.com"]
    }
    User.create({
      username: "user2",
      email: "user2@test.com",
      password: "tester",
    }).then(()=>{
      Group.create({
        name: "group1",
        members:[{email:"user2@test.com"}, {email:"test2@test.com"}]
      }).then(() => {
        request(app)
          .patch("/api/groups/group1/insert")
          .set("Cookie", `accessToken=${tokenUser}; refreshToken=${tokenUser}`)
          .send(reqBody)
          .then((response) => {
            expect(response.status).toBe(401)
            done() // Notify Jest that the test is complete
      })
      .catch((err) => done(err))
      })
    })
  })
  test("should retrieve an error 401, because a user is not an admin and is not part of the group", (done) => {
    const reqBody={
      emails:["test1@test.com"]
    }
    User.create({
      username: "user2",
      email: "user4@test.com",
      password: "tester",
    }).then(()=>{
      Group.create({
        name: "group1",
        members:[{email:"user4@test.com"}, {email:"test2@test.com"}]
      }).then(() => {
        request(app)
          .patch("/api/groups/group1/insert")
          .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenUser}`)
          .send(reqBody)
          .then((response) => {
            expect(response.status).toBe(401)
            done() // Notify Jest that the test is complete
      })
      .catch((err) => done(err))
      })
    })
  })
  test("should retrieve an error 400, because user is not existing", (done) => {
    const reqBody={emails:["test1@test.com"]}
    User.create({
      username: "user2",
      email: "user2@test.com",
      password: "tester",
    }).then(()=>{
      Group.create({
        name: "group1",
        members:[{email:"test1@test.com"}]
      }).then(() => {
        request(app)
          .patch("/api/groups/group1/add")
          .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
          .send(reqBody)
          .then((response) => {
            expect(response.status).toBe(400)
            done() // Notify Jest that the test is complete
      })
      .catch((err) => done(err))
      })
    })
  })
  test("should retrieve an error 400, because group is not existing", (done) => {
    const reqBody={emails:["test2@test.com"]}
    Group.create({
      name: "group2",
      members:[{email:"test1@test.com"}]
    }).then(() => {
      request(app)
        .patch("/api/groups/group1/add")
        .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
        .send(reqBody)
        .then((response) => {
          expect(response.status).toBe(400)
          done() // Notify Jest that the test is complete
    })
    .catch((err) => done(err))
    })
  })
  test("should retrieve an error 400, because body does not contain the necessary field", (done) => {
    const reqBody={}
    User.create({
      username: "admin1",
      email: "user1@test.com",
      password: "tester",
    }).then(()=>{
      Group.create({
        name: "group1",
        members:[{email:"user1@test.com"}, {email:"test2@test.com"}]
      }).then(() => {
        request(app)
          .patch("/api/groups/group1/insert")
          .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
          .send(reqBody)
          .then((response) => {
            expect(response.status).toBe(400)
            done() // Notify Jest that the test is complete
      })
      .catch((err) => done(err))
      })
    })
  })
  test("should retrieve an error 400, because body contains at least one invalid email", (done) => {
    const reqBody={emails:["test1ATtest.com", "test2@test.com" ]}
    User.create({
      username: "admin1",
      email: "user1@test.com",
      password: "tester",
    }).then(()=>{
      Group.create({
        name: "group1",
        members:[{email:"user1@test.com"}]
      }).then(() => {
        request(app)
          .patch("/api/groups/group1/insert")
          .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
          .send(reqBody)
          .then((response) => {
            expect(response.status).toBe(400)
            done() // Notify Jest that the test is complete
      })
      .catch((err) => done(err))
      })
    })
  })
  test("should retrieve an error 400, because body contains at least one void string as email", (done) => {
    const reqBody={emails:["test1@test.com", "" ]}
    User.create({
      username: "admin1",
      email: "user1@test.com",
      password: "tester",
    }).then(()=>{
      Group.create({
        name: "group1",
        members:[{email:"user1@test.com"}]
      }).then(() => {
        request(app)
          .patch("/api/groups/group1/insert")
          .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
          .send(reqBody)
          .then((response) => {
            expect(response.status).toBe(400)
            done() // Notify Jest that the test is complete
      })
      .catch((err) => done(err))
      })
    })
  })
  test("should retrieve an error 400, because users to add not exist or are aleady in another group", (done) => {
    const reqBody={emails:["test4@test.com", "test1@test.com" ]}
    User.create({
      username: "admin1",
      email: "user1@test.com",
      password: "tester",
    }).then(()=>{
      Group.create({
        name: "group1",
        members:[{email:"test1@test.com"}]
      }).then(()=>{
        Group.create({
          name: "group2",
          members:[{email:"user1@test.com"}]
        }).then(() => {
          request(app)
            .patch("/api/groups/group2/insert")
            .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
            .send(reqBody)
            .then((response) => {
              expect(response.status).toBe(400)
              done() // Notify Jest that the test is complete
        })
        .catch((err) => done(err))
        })
      })
    })
  })
  test("should retrieve 200, admin add two users to a group", (done) => {
    const reqBody={emails:["test1@test.com", "test2@test.com" ]}
    User.create({
      username: "admin1",
      email: "user1@test.com",
      password: "tester",
    }).then(()=>{
      Group.create({
        name: "group1",
        members:[{email:"user1@test.com"}]
      }).then(() => {
        request(app)
          .patch("/api/groups/group1/insert")
          .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
          .send(reqBody)
          .then((response) => {
            expect(response.status).toBe(200)
            expect(response.body.data.group.name).toEqual("group1")
            expect(response.body.data.group.members).toHaveLength(3)
            expect(response.body.data.group.members[0].email).toEqual("user1@test.com")
            expect(response.body.data.group.members[1].email).toEqual("test1@test.com")
            expect(response.body.data.group.members[2].email).toEqual("test2@test.com")
            expect(response.body.data.membersNotFound).toHaveLength(0)
            expect(response.body.data.alreadyInGroup).toHaveLength(0)
            done() // Notify Jest that the test is complete
      })
      .catch((err) => done(err))
      })
    })
  })
  test("should retrieve 200, user who is in a group add two users to the same group", (done) => {
    const reqBody={emails:["test1@test.com", "test2@test.com" ]}
    User.create({
      username: "user2",
      email: "user2@test.com",
      password: "tester",
    }).then(()=>{
      Group.create({
        name: "group1",
        members:[{email:"user2@test.com"}]
      }).then(() => {
        request(app)
          .patch("/api/groups/group1/add")
          .set("Cookie", `accessToken=${tokenUser}; refreshToken=${tokenUser}`)
          .send(reqBody)
          .then((response) => {
            expect(response.status).toBe(200)
            expect(response.body.data.group.name).toEqual("group1")
            expect(response.body.data.group.members).toHaveLength(3)
            expect(response.body.data.group.members[0].email).toEqual("user2@test.com")
            expect(response.body.data.group.members[1].email).toEqual("test1@test.com")
            expect(response.body.data.group.members[2].email).toEqual("test2@test.com")
            expect(response.body.data.membersNotFound).toHaveLength(0)
            expect(response.body.data.alreadyInGroup).toHaveLength(0)
            done() // Notify Jest that the test is complete
      })
      .catch((err) => done(err))
      })
    })
  })
  test("should retrieve 200, user who is in a group add 3 users to the same group, but one user is already in an another group and another doesn't exist", (done) => {
    const reqBody={emails:["test1@test.com", "test2@test.com" , "test4@test.com" ]}
    User.create({
      username: "user2",
      email: "user2@test.com",
      password: "tester",
    }).then(()=>{
      Group.create({
        name: "group2",
        members:[{email:"test1@test.com"}]
      }).then(() =>{
        Group.create({
          name: "group1",
          members:[{email:"user2@test.com"}]
        }).then(() => {
          request(app)
            .patch("/api/groups/group1/add")
            .set("Cookie", `accessToken=${tokenUser}; refreshToken=${tokenUser}`)
            .send(reqBody)
            .then((response) => {
              expect(response.status).toBe(200)
              expect(response.body.data.group.name).toEqual("group1")
              expect(response.body.data.group.members).toHaveLength(2)
              expect(response.body.data.group.members[0].email).toEqual("user2@test.com")
              expect(response.body.data.group.members[1].email).toEqual("test2@test.com")
              expect(response.body.data.membersNotFound).toHaveLength(1)
              expect(response.body.data.membersNotFound[0]).toEqual("test4@test.com")
              expect(response.body.data.alreadyInGroup).toHaveLength(1)
              expect(response.body.data.alreadyInGroup[0]).toEqual("test1@test.com")
              done() // Notify Jest that the test is complete
            })
          })
        })
      })
        .catch((err) => done(err))
    })
})
describe("removeFromGroup", () => { 
  beforeEach(async () => {
    await Group.deleteMany({})
    await User.deleteMany({})

    await User.create({
      username: "tester1",
      email: "test1@test.com",
      password: "tester",
    })
    await User.create({
      username: "tester2",
      email: "test2@test.com",
      password: "tester",
    })
  })
  test("should retrieve an error 401, because a user uses the admin route", (done) => {
    const reqBody={
      emails:["test1@test.com"]
    }
    User.create({
      username: "user2",
      email: "user2@test.com",
      password: "tester",
    }).then(() => {
      Group.create({
        name: "group1",
        members:[{email:"user2@test.com"}, {email:"test2@test.com"}]
      }).then(() => {
        request(app)
          .patch("/api/groups/group1/pull")
          .set("Cookie", `accessToken=${tokenUser}; refreshToken=${tokenUser}`)
          .send(reqBody)
          .then((response) => {
            expect(response.status).toBe(401)
            done() // Notify Jest that the test is complete
      })
    })
    .catch((err) => done(err))
    })
  })
  test("should retrieve an error 400, because user is not part of that group", (done) => {
    const reqBody={emails:["test1@test.com"]}
    User.create({
      username: "user2",
      email: "user2@test.com",
      password: "tester",
    })
    Group.create({
      name: "group1",
      members:[{email:"test1@test.com"}]
    }).then(() => {
      request(app)
        .patch("/api/groups/group1/remove")
        .set("Cookie", `accessToken=${tokenUser}; refreshToken=${tokenUser}`)
        .send(reqBody)
        .then((response) => {
          expect(response.status).toBe(400) //because doesn't exist in the db
          done() // Notify Jest that the test is complete
    })
    .catch((err) => done(err))
    })
  })

  test("should retrieve an error 400, because body does not contain the necessary field", (done) => {
    const reqBody={}
    User.create({
      username: "admin1",
      email: "user1@test.com",
      password: "tester",
    })
    Group.create({
      name: "group1",
      members:[{email:"user1@test.com"}, {email:"test2@test.com"}]
    }).then(() => {
      request(app)
        .patch("/api/groups/group1/pull")
        .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
        .send(reqBody)
        .then((response) => {
          expect(response.status).toBe(400)
          done() // Notify Jest that the test is complete
    })
    .catch((err) => done(err))
    })
  })
  test("should retrieve an error 400, because the name of the group in params doesn't rappresent any group", (done) => {
    const reqBody={emails:["test2@test.com"]}
    User.create({
      username: "admin1",
      email: "user1@test.com",
      password: "tester",
    }).then(()=>{
      Group.create({
        name: "group1",
        members:[{email:"user1@test.com"}, {email:"test2@test.com"}]
      }).then(() => {
        request(app)
          .patch("/api/groups/group2/pull")
          .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
          .send(reqBody)
          .then((response) => {
            expect(response.status).toBe(400)
            done() // Notify Jest that the test is complete
        })
      })
    })
    .catch((err) => done(err))
  })

  test("should retrieve an error 400, because body contains at least one invalid email", (done) => {
    const reqBody={emails:["test1ATtest.com", "test2@test.com" ]}
    User.create({
      username: "admin1",
      email: "user1@test.com",
      password: "tester",
    })
    Group.create({
      name: "group1",
      members:[{email:"user1@test.com"}]
    }).then(() => {
      request(app)
        .patch("/api/groups/group1/pull")
        .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
        .send(reqBody)
        .then((response) => {
          expect(response.status).toBe(400)
          done() // Notify Jest that the test is complete
    })
    .catch((err) => done(err))
    })
  })
  test("should retrieve an error 400, because body contains at least one void string as email", (done) => {
    const reqBody={emails:["test1@test.com", "" ]}
    User.create({
      username: "admin1",
      email: "user1@test.com",
      password: "tester",
    }).then(() => {
      Group.create({
        name: "group1",
        members:[{email:"user1@test.com"}]
      }).then(() => {
        request(app)
          .patch("/api/groups/group1/pull")
          .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
          .send(reqBody)
          .then((response) => {
            expect(response.status).toBe(400)
            done() // Notify Jest that the test is complete
      })
    })
    .catch((err) => done(err))
    })
  })
  test("should retrieve an error 400, because users to add is not in the group or doen't exist", (done) => {
    const reqBody={emails:["test4@test.com", "test1@test.com" ]}
    User.create({
      username: "admin1",
      email: "user1@test.com",
      password: "tester",
    })
    Group.create({
      name: "group1",
      members:[{email:"user1@test.com"}]
    }).then(() => {
      request(app)
        .patch("/api/groups/group1/pull")
        .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
        .send(reqBody)
        .then((response) => {
          expect(response.status).toBe(400)
          done() // Notify Jest that the test is complete
    })
    .catch((err) => done(err))
    })
  })
  test("should retrieve an error 400, because there is only one member in the group", (done) => {
    const reqBody={emails:["user1@test.com"]}
    Group.create({
      name: "group1",
      members:[{email:"user1@test.com"}]
    }).then(() => {
      request(app)
        .patch("/api/groups/group1/pull")
        .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
        .send(reqBody)
        .then((response) => {
          expect(response.status).toBe(400)
          done() // Notify Jest that the test is complete
    })
    .catch((err) => done(err))
    })
  })
  test("should retrieve an 200, Admin delete 2 user from a group", (done) => {
    const reqBody={emails:["test1@test.com", "test2@test.com"]}
    User.create({
      username: "admin1",
      email: "user1@test.com",
      password: "tester",
    }).then(()=>{
      Group.create({
        name: "group1",
        members:[{email:"user1@test.com"},{email:"test1@test.com"},{email:"test2@test.com"}]
      }).then(() => {
        request(app)
          .patch("/api/groups/group1/pull")
          .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
          .send(reqBody)
          .then((response) => {
            expect(response.status).toBe(200)
            expect(response.body.data.group.name).toEqual("group1")
            expect(response.body.data.group.members).toHaveLength(1)
            expect(response.body.data.notInGroup).toHaveLength(0)
            expect(response.body.data.membersNotFound).toHaveLength(0)
            done() // Notify Jest that the test is complete
      })
      .catch((err) => done(err))
      })
    })
  })
  test("should retrieve an 200, user delete 2 user from a group", (done) => {
    const reqBody={emails:["test1@test.com", "test2@test.com"]}
    User.create({
      username: "user2",
      email: "user2@test.com",
      password: "tester",
    })
    Group.create({
      name: "group1",
      members:[{email:"user2test.com"},{email:"test1@test.com"},{email:"test2@test.com"}]
    }).then(() => {
      request(app)
        .patch("/api/groups/group1/remove")
        .set("Cookie", `accessToken=${tokenUser}; refreshToken=${tokenUser}`)
        .send(reqBody)
        .then((response) => {
          expect(response.status).toBe(200)
          expect(response.body.data.group.name).toEqual("group1")
          expect(response.body.data.group.members).toHaveLength(1)
          expect(response.body.data.notInGroup).toHaveLength(0)
          expect(response.body.data.membersNotFound).toHaveLength(0)
          done() // Notify Jest that the test is complete
    })
    .catch((err) => done(err))
    })
  })//user can't access
  test("should retrieve an 200, user try to delete 3 user from a group, but one doesn't exist and one is not in the group", (done) => {
    const reqBody={emails:["test1@test.com", "test2@test.com", "test3@test.com"]}
    User.create({
      username: "user2",
      email: "user2@test.com",
      password: "tester",
    }).then(()=>{
      Group.create({
        name: "group1",
        members:[{email:"user2@test.com"},{email:"test2@test.com"}]
      }).then(() => {
        request(app)
          .patch("/api/groups/group1/remove")
          .set("Cookie", `accessToken=${tokenUser}; refreshToken=${tokenUser}`)
          .send(reqBody)
          .then((response) => {
            expect(response.status).toBe(200)
            expect(response.body.data.group.name).toEqual("group1")
            expect(response.body.data.group.members).toHaveLength(1)
            expect(response.body.data.group.members[0].email).toEqual("user2@test.com")
            expect(response.body.data.notInGroup).toHaveLength(1)
            expect(response.body.data.notInGroup[0]).toEqual("test1@test.com")
            expect(response.body.data.membersNotFound).toHaveLength(1)
            expect(response.body.data.membersNotFound[0]).toEqual("test3@test.com")
            done() // Notify Jest that the test is complete
        })
      })
    })
    .catch((err) => done(err))
  })//user can't access
})
describe("deleteUser", () => { 
  beforeEach(async () => {
    await Group.deleteMany({})
    await User.deleteMany({})

    await User.create({
      username: "tester1",
      email: "test1@test.com",
      password: "tester",
    })
    await User.create({
      username: "tester2",
      email: "test2@test.com",
      password: "tester",
    })
  })
  test("should retrieve an error 401, because user is not an Amdin", (done) => {
    const reqBody={
      emails:["test1@test.com"]
    }
    User.create({
      username: "user2",
      email: "user2@test.com",
      password: "tester",
    }).then(() => {
      request(app)
        .delete("/api/users")
        .set("Cookie", `accessToken=${tokenUser}; refreshToken=${tokenUser}`)
        .send(reqBody)
        .then((response) => {
          expect(response.status).toBe(401)
          done() // Notify Jest that the test is complete
    })
    .catch((err) => done(err))
    })
  })
  test("should retrieve an error 400, because request body does not contain all the necessary attributes", (done) => {
    const reqBody={}
    User.create({
      username: "admin1",
      email: "user1@test.com",
      password: "tester",
    }).then(() => {
      request(app)
        .delete("/api/users")
        .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
        .send(reqBody)
        .then((response) => {
          expect(response.status).toBe(400)
          done() // Notify Jest that the test is complete
    })
    .catch((err) => done(err))
    })
  })
  test("should retrieve an error 400, because email passed in the request body is an empty string", (done) => {
    const reqBody={email: ""}
    User.create({
      username: "admin1",
      email: "user1@test.com",
      password: "tester",
    }).then(() => {
      request(app)
        .delete("/api/users")
        .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
        .send(reqBody)
        .then((response) => {
          expect(response.status).toBe(400)
          done() // Notify Jest that the test is complete
    })
    .catch((err) => done(err))
    })
  })
  test("should retrieve an error 400, because email passed in the request body is not in correct email format", (done) => {
    const reqBody={email: "test1ATtest.com"}
    User.create({
      username: "admin1",
      email: "user1@test.com",
      password: "tester",
    }).then(() => {
      request(app)
        .delete("/api/users")
        .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
        .send(reqBody)
        .then((response) => {
          expect(response.status).toBe(400)
          done() // Notify Jest that the test is complete
    })
    .catch((err) => done(err))
    })
  })
  test("should retrieve an error 400, because email passed in the request body does not exist", (done) => {
    const reqBody={email: "test4@test.com"}
    User.create({
      username: "admin1",
      email: "user1@test.com",
      password: "tester",
    }).then(() => {
      request(app)
        .delete("/api/users")
        .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
        .send(reqBody)
        .then((response) => {
          expect(response.status).toBe(400)
          done() // Notify Jest that the test is complete
    })
    .catch((err) => done(err))
    })
  })
  test("should retrieve 400 error, admin try to delete another admin", (done) => {
    const reqBody={email: "admin2@test.com"}
    User.create({
      username: "admin2",
      email: "admin2@test.com",
      password: "tester",
      role:"Admin"
    }).then(()=>{
      User.create({
        username: "admin1",
        email: "user1@test.com",
        password: "tester",
      }).then(() => {
        request(app)
          .delete("/api/users")
          .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
          .send(reqBody)
          .then((response) => {
            expect(response.status).toBe(400)
            done() // Notify Jest that the test is complete
      })
      .catch((err) => done(err))
      })
    })
  })
  test("should retrieve 200, admin delete an user (who is in a group)", (done) => {
    const reqBody={email: "test1@test.com"}
    Group.create({
      name: "group1",
      members:[{email:"test1@test.com"},{email:"test2@test.com"}]
    }).then(()=>{
      User.create({
        username: "admin1",
        email: "user1@test.com",
        password: "tester",
      }).then(() => {
        request(app)
          .delete("/api/users")
          .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
          .send(reqBody)
          .then((response) => {
            expect(response.status).toBe(200)
            expect(response.body.data.deletedTransactions).toEqual(0);
            expect(response.body.data.deletedFromGroup).toEqual(true);
            done() // Notify Jest that the test is complete
      })
      .catch((err) => done(err))
      })
    })
  })
  test("should retrieve 200, admin delete an user (who is the last in a group, the group must be deleted)", (done) => {
    const reqBody={email: "test1@test.com"}
    Group.create({
      name: "group1",
      members:[{email:"test1@test.com"}]
    }).then(()=>{
      User.create({
        username: "admin1",
        email: "user1@test.com",
        password: "tester",
      }).then(() => {
        request(app)
          .delete("/api/users")
          .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
          .send(reqBody)
          .then((response) => {
            expect(response.status).toBe(200)
            expect(response.body.data.deletedTransactions).toEqual(0);
            expect(response.body.data.deletedFromGroup).toEqual(true);
            done() // Notify Jest that the test is complete
      })
      .catch((err) => done(err))
      })
    })
  })
  test("should retrieve 200, admin delete an user (who has 2 trasactions)", (done) => {
    const reqBody={email: "test1@test.com"}
    transactions.create({
      username: "test1",
      type: "test",
      amount: 25,
    }).then(()=>{
      transactions.create({
        username: "test1",
        type: "mock",
        amount: 5,
      }).then(()=>{
        User.create({
          username: "admin1",
          email: "user1@test.com",
          password: "tester",
        }).then(() => {
          request(app)
            .delete("/api/users")
            .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
            .send(reqBody)
            .then((response) => {
              expect(response.status).toBe(200)
              expect(response.body.data.deletedTransactions).toEqual(2);
            expect(response.body.data.deletedFromGroup).toEqual(false);
              done() // Notify Jest that the test is complete
        })
        .catch((err) => done(err))
        })
      })
    })
  })
  test("should retrieve 200, admin delete an user (who has 1 trasaction and is in a group)", (done) => {
    const reqBody={email: "test1@test.com"}
    transactions.create({
      username: "test1",
      type: "test",
      amount: 25,
    }).then(()=>{
      Group.create({
        name: "group1",
        members:[{email:"test1@test.com"},{email:"test2@test.com"}]
      }).then(()=>{
        User.create({
          username: "admin1",
          email: "user1@test.com",
          password: "tester",
        }).then(() => {
          request(app)
            .delete("/api/users")
            .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
            .send(reqBody)
            .then((response) => {
              expect(response.status).toBe(200)
              expect(response.body.data.deletedTransactions).toEqual(1);
            expect(response.body.data.deletedFromGroup).toEqual(true);
              done() // Notify Jest that the test is complete
        })
        .catch((err) => done(err))
        })
      })
    })
  })
})
describe("deleteGroup", () => { 
  beforeEach(async () => {
    await Group.deleteMany({})
    await User.deleteMany({})

    Group.create({
      name: "group1",
      members:[{email:"test1@test.com"},{email:"test2@test.com"}]
    })
  })
  test("should retrieve an error 400, because request body does not contain all the necessary attributes", (done) => {
    const reqBody={}
    User.create({
      username: "admin1",
      email: "user1@test.com",
      password: "tester",
    }).then(() => {
      request(app)
        .delete("/api/groups")
        .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
        .send(reqBody)
        .then((response) => {
          expect(response.status).toBe(400)
          done() // Notify Jest that the test is complete
    })
    .catch((err) => done(err))
    })
  })
  test("should retrieve an error 400, because name passed in the request body is an empty string", (done) => {
    const reqBody={name: ""}
    User.create({
      username: "admin1",
      email: "user1@test.com",
      password: "tester",
    }).then(() => {
      request(app)
        .delete("/api/groups")
        .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
        .send(reqBody)
        .then((response) => {
          expect(response.status).toBe(400)
          done() // Notify Jest that the test is complete
    })
    .catch((err) => done(err))
    })
  })
  test("should retrieve an error 400, because name passed in the request body not exists", (done) => {
    const reqBody={name: "group2"}
    User.create({
      username: "admin1",
      email: "user1@test.com",
      password: "tester",
    }).then(() => {
      request(app)
        .delete("/api/groups")
        .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
        .send(reqBody)
        .then((response) => {
          expect(response.status).toBe(400)
          done() // Notify Jest that the test is complete
    })
    .catch((err) => done(err))
    })
  })
  test("should retrieve an error 401, because user is not an admin", (done) => {
    const reqBody={name: "group1"}
    User.create({
      username: "user2",
      email: "user2@test.com",
      password: "tester",
    }).then(() => {
      request(app)
        .delete("/api/groups")
        .set("Cookie", `accessToken=${tokenUser}; refreshToken=${tokenUser}`)
        .send(reqBody)
        .then((response) => {
          expect(response.status).toBe(401)
          done() // Notify Jest that the test is complete
    })
    .catch((err) => done(err))
    })
  })
  test("should retrieve 200, delete a group", (done) => {
    const reqBody={name: "group1"}
    User.create({
      username: "user1",
      email: "user1@test.com",
      password: "tester",
    }).then(() => {
      request(app)
        .delete("/api/groups")
        .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
        .send(reqBody)
        .then((response) => {
          expect(response.status).toBe(200)
          expect(response.body.data.message).toEqual("Group deleted successfully")
          done() // Notify Jest that the test is complete
    })
    .catch((err) => done(err))
    })
  })
})

