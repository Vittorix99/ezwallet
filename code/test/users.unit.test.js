import request from 'supertest';
import { app } from '../app';
import { Group, User } from '../models/User.js';
import { getUsers, getUser, createGroup, getGroups, getGroup, addToGroup, removeFromGroup, deleteUser, deleteGroup } from '../controllers/users';
import { getUserByToken, verifyAuth } from '../controllers/utils';
import { transactions } from '../models/model';

const tokenAdmin="eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiIiLCJpYXQiOjE2ODUwOTA0NjgsImV4cCI6MTcxNjYyNjQ2OSwiYXVkIjoiIiwic3ViIjoiIiwiZW1haWwiOiJ1c2VyMUB0ZXN0LmNvbSIsInVzZXJuYW1lIjoidXNlcjEiLCJyb2xlIjoiQWRtaW4ifQ.IxcRGjDVWmuce5Vb7_i-cpfWeOfmviL3850WujfswrM";

/**
 * In order to correctly mock the calls to external modules it is necessary to mock them using the following line.
 * Without this operation, it is not possible to replace the actual implementation of the external functions with the one
 * needed for the test cases.
 * `jest.mock()` must be called for every external module that is called in the functions under test.
 */
jest.mock("../models/User.js")

jest.mock("../controllers/utils.js", () => ({
  verifyAuth: jest.fn(),
  getUserByToken: jest.fn()
  
}))
/**
 * Defines code to be executed before each test case is launched
 * In this case the mock implementation of `User.find()` is cleared, allowing the definition of a new mock implementation.
 * Not doing this `mockClear()` means that test cases may use a mock implementation intended for other test cases.
 */


beforeEach(async() => {
  User.find.mockClear()
  Group.find.mockClear()
  User.findOne.mockClear()
  Group.findOne.mockClear()
  //additional `mockClear()` must be placed here
});
afterEach(async() => {
  jest.clearAllMocks();
});

describe("getUsers", () => {
  beforeEach(async() => {
    User.find.mockClear()
    Group.find.mockClear()
    User.findOne.mockClear()
    Group.findOne.mockClear()
    //additional `mockClear()` must be placed here
  });

  afterEach(async() => {
    jest.clearAllMocks();
  });

  test("should return empty list if there are no users", async () => {
    const mockReq = {
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(), 
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
        }
    }
    const UserFindMock = jest.spyOn(User, "find");
    const UserFindSelectedResult = [];
    const UserFindSelected = jest.fn(() => UserFindSelectedResult);
    const UserFindResult = {
      select: UserFindSelected,
    };
    const UserFind = jest.fn(() => UserFindResult);
    UserFindMock.mockImplementation(UserFind);
    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    await getUsers(mockReq, mockRes) 
    expect(User.find).toHaveBeenCalled()
    expect(mockRes.status).toHaveBeenCalledWith(200) 
    expect(mockRes.json).toHaveBeenCalledWith({data:[], refreshedTokenMessage: mockRes.locals.refreshedTokenMessage})
  })
  test("should return 401 error, user is no an admin", async () => {
    const mockReq = {
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(), 
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
        }
    }
    verifyAuth.mockImplementation(() => { return { flag: false, cause: "Unauthorized" } })
    await getUsers(mockReq, mockRes) 
    expect(mockRes.status).toHaveBeenCalledWith(401) 
    expect(mockRes.json).toHaveBeenCalledWith({ message: "Unauthorized access. Only admin users can access this resource." })
  })
  
  test("should retrieve list of all users", async () => {
    const mockReq = {
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    const retrievedUsers = [
      { username: 'user1', email: 'user1@test.com', password: 'hashedPassword1', role: 'Regular' },
      { username: 'user2', email: 'user2@test.com', password: 'hashedPassword2' }
    ];
    const output = [
      { username: 'user1', email: 'user1@test.com', role: 'Regular' },
      { username: 'user2', email: 'user2@test.com', role: 'Regular' }
    ];
    //jest.spyOn(User, "find").mockResolvedValue(retrievedUsers)

    const UserFindMock = jest.spyOn(User, "find");
    const UserFindSelectedResult = output;
    const UserFindSelected = jest.fn(() => UserFindSelectedResult);
    const UserFindResult = {
      select: UserFindSelected,
    };
    const UserFind = jest.fn(() => UserFindResult);
    UserFindMock.mockImplementation(UserFind);
    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    await getUsers(mockReq, mockRes)
    expect(User.find).toHaveBeenCalled()
    expect(mockRes.status).toHaveBeenCalledWith(200)
    expect(mockRes.json).toHaveBeenCalledWith({ data: output, refreshedTokenMessage: mockRes.locals.refreshedTokenMessage })
  })
})

describe("getUser", () => { 
  beforeEach(async() => {
    User.find.mockClear()
    Group.find.mockClear()
    User.findOne.mockClear()
    Group.findOne.mockClear()
    //additional `mockClear()` must be placed here
  });

  afterEach(async() => {
    jest.clearAllMocks();
  });

  test("should return an error 400 becuase user doesn't exist", async () => {
    const mockReq = {
      params:{username:"user1"},
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    jest.spyOn(User, "findOne").mockResolvedValue(undefined)
    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    await getUser(mockReq, mockRes)
    expect(User.findOne).toHaveBeenCalled()
    expect(mockRes.status).toHaveBeenCalledWith(400)
  })
  test("should return an error 401 becuase user is not an admin either is the one passed as parameter", async () => {
    const mockReq = {
      params:{username:"user3"},
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
   
    verifyAuth.mockImplementation(() => { return { flag: false, cause: "Unauthorized" } })
    await getUser(mockReq, mockRes)
    expect(mockRes.status).toHaveBeenCalledWith(401)
    expect(mockRes.json).toHaveBeenCalledWith({ message: "Unauthorized access. The user is neither the same user as the one in the route parameter nor an admin." })
  })
 

  test("should retrieve user", async () => {
    const mockReq = {
      params:{username:"user1"},
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    const retrievedUser = { username: 'user1', email: 'user1@test.com', password: 'hashedPassword1', role: 'Regular' }
    const output = { username: 'user1', email: 'user1@test.com', role: "Regular" }
    jest.spyOn(User, "findOne").mockResolvedValue(retrievedUser)
   verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    await getUser(mockReq, mockRes)
    expect(User.findOne).toHaveBeenCalled()
    expect(mockRes.status).toHaveBeenCalledWith(200)
    expect(mockRes.json).toHaveBeenCalledWith({ data: output, refreshedTokenMessage: mockRes.locals.refreshedTokenMessage })
  })
})
describe("createGroup", () => {
  beforeEach(async() => {
    User.find.mockClear()
    Group.find.mockClear()
    User.findOne.mockClear()
    Group.findOne.mockClear()
    //additional `mockClear()` must be placed here
  });
  afterEach(async() => {
    jest.clearAllMocks();
  });
  test("should return a group", async () => {
    const mockReq = {
      body:{
        name:"group1",
        memberEmails:["user1@mail.com","user2@mail.com"]
      },
       cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    const retrievedUsers = [
      {  username: 'user', email: 'user1@test.com', password: 'hashedPassword1'},
      {  username: 'user1', email: 'user1@mail.com', password: 'hashedPassword1'},
      {  username: 'user2', email: 'user2@mail.com', password: 'hashedPassword1'},
    ];
    const retrievedResponse = {
      group:{name:"group1", members:[{email:"user1@mail.com"}, {email:"user2@mail.com"}, {email:"user1@test.com"} ]}, 
      membersNotFound: [],
      alreadyInGroup: [] 
    };
    const retrievedGroup = {
      name:"group1", members:[{email:"user1@mail.com"}, {email:"user2@mail.com"}, {email:"user1@test.com"} ]
    };

    jest.spyOn(Group, "findOne").mockResolvedValueOnce(undefined)
    jest.spyOn(Group, "find").mockResolvedValueOnce([]).mockResolvedValueOnce([])
    jest.spyOn(User, "findOne").mockResolvedValueOnce(retrievedUsers[1])
    jest.spyOn(Group, "find").mockResolvedValueOnce([])
    jest.spyOn(User, "findOne").mockResolvedValueOnce(retrievedUsers[2])
    jest.spyOn(Group, "find").mockResolvedValueOnce([])
    jest.spyOn(User, "findOne").mockResolvedValueOnce(retrievedUsers[0])
    jest.spyOn(Group, "create").mockResolvedValueOnce(retrievedGroup)
    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    getUserByToken.mockImplementation(() => { return {  username: 'user', email: 'user1@test.com', password: 'hashedPassword1'} })
    await createGroup(mockReq, mockRes)
    expect(Group.findOne).toHaveBeenCalled()
    expect(User.findOne).toHaveBeenCalled()
    expect(mockRes.status).toHaveBeenCalledWith(200)
    expect(mockRes.json).toHaveBeenCalledWith({ data: retrievedResponse, refreshedTokenMessage: mockRes.locals.refreshedTokenMessage })
  })
  test("should return a 400 error, request body does not contain all the necessary attributes", async () => {
    const mockReq = {
      body:{
        memberEmails:["user1@mail.com","user2@mail.com"]
      },
        cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    getUserByToken.mockImplementation(() => { return {  username: 'user', email: 'user1@test.com', password: 'hashedPassword1'} })
    await createGroup(mockReq, mockRes)
    expect(mockRes.status).toHaveBeenCalledWith(400)
  })
  test("should return a 400 error, the group name passed in the request body represents an already existing group in the database", async () => {
    const mockReq = {
      body:{
        name:"group1",
        memberEmails:["user1@mail.com"]
      },
       cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    const exisitingGroup = {
      name:"group1", members:[{email:"user2@mail.com"}]
    };

    jest.spyOn(Group, "findOne").mockResolvedValueOnce(exisitingGroup)
    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    getUserByToken.mockImplementation(() => { return {  username: 'user', email: 'user1@test.com', password: 'hashedPassword1'} })
    await createGroup(mockReq, mockRes)
    expect(Group.findOne).toHaveBeenCalled()
    expect(mockRes.status).toHaveBeenCalledWith(400)
  })
  test("should return a 400 error, the group name passed in the request body is an empty string", async () => {
    const mockReq = {
      body:{
        name:"",
        memberEmails:["user1@mail.com","user2@mail.com"]
      },
        cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    getUserByToken.mockImplementation(() => { return {  username: 'user', email: 'user1@test.com', password: 'hashedPassword1'} })
    await createGroup(mockReq, mockRes)
    expect(mockRes.status).toHaveBeenCalledWith(400)
  })
  test("should return a 400, because all users are already in a group or don't exist", async () => {
    const mockReq = {
      body:{
        name:"group1",
        memberEmails:["user1@mail.com","user2@mail.com"]
      },
       cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    const retrievedUsers = [
      {  username: 'user', email: 'user1@test.com', password: 'hashedPassword1'},
      {  username: 'user1', email: 'user1@mail.com', password: 'hashedPassword1'},
      {  username: 'user2', email: 'user2@mail.com', password: 'hashedPassword1'},
    ];
    const retrievedGroup = {
      name:"group2", members:[{email:"user2@mail.com"}]
    };

    jest.spyOn(Group, "findOne").mockResolvedValueOnce(undefined)
    jest.spyOn(Group, "find").mockResolvedValueOnce([]).mockResolvedValueOnce([])
    jest.spyOn(User, "findOne").mockResolvedValueOnce(undefined)
    jest.spyOn(Group, "find").mockResolvedValueOnce([retrievedGroup])
    jest.spyOn(Group, "find").mockResolvedValueOnce([])
    jest.spyOn(User, "findOne").mockResolvedValueOnce(retrievedUsers[0])
    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    getUserByToken.mockImplementation(() => { return {  username: 'user1', email: 'user1@test.com', password: 'hashedPassword1'} })
    await createGroup(mockReq, mockRes)
    expect(Group.findOne).toHaveBeenCalled()
    expect(User.findOne).toHaveBeenCalled()
    expect(mockRes.status).toHaveBeenCalledWith(400)
    expect(mockRes.json).toHaveBeenCalledWith({message:"All the members are not found or they are already in other groups"})
  })
  test("should return a 400, because one of the users email is an empty string", async () => {
    const mockReq = {
      body:{
        name:"group1",
        memberEmails:["user1@mail.com",""]
      },
       cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    const retrievedUsers = [
      {  username: 'user', email: 'user1@test.com', password: 'hashedPassword1'},
      {  username: 'user1', email: 'user1@mail.com', password: 'hashedPassword1'},
      {  username: 'user2', email: 'user2@mail.com', password: 'hashedPassword1'},
    ];
    const retrievedGroup = {
      name:"group2", members:[{email:"user2@mail.com"}]
    };

    jest.spyOn(Group, "findOne").mockResolvedValueOnce(undefined)
    jest.spyOn(Group, "find").mockResolvedValueOnce([]).mockResolvedValueOnce([])
    jest.spyOn(User, "findOne").mockResolvedValueOnce(undefined)
    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    getUserByToken.mockImplementation(() => { return {  username: 'user1', email: 'user1@test.com', password: 'hashedPassword1'} })
    await createGroup(mockReq, mockRes)
    expect(mockRes.status).toHaveBeenCalledWith(400)
    expect(mockRes.json).toHaveBeenCalledWith({message:"Invalid emails found"})
    expect(Group.findOne).toHaveBeenCalled()
    expect(Group.find).toHaveBeenCalled()
    expect(User.findOne).toHaveBeenCalled()
  })
  test("should return a 400, because one of the users email is an not valid", async () => {
    const mockReq = {
      body:{
        name:"group1",
        memberEmails:["user1ATmail.com","user2@mail.com"]
      },
       cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    const retrievedUsers = [
      {  username: 'user', email: 'user1@test.com', password: 'hashedPassword1'},
      {  username: 'user1', email: 'user1@mail.com', password: 'hashedPassword1'},
      {  username: 'user2', email: 'user2@mail.com', password: 'hashedPassword1'},
    ];
    const retrievedGroup = {
      name:"group2", members:[{email:"user2@mail.com"}]
    };

    jest.spyOn(Group, "findOne").mockResolvedValueOnce(undefined)
    jest.spyOn(Group, "find").mockResolvedValueOnce([])
    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    getUserByToken.mockImplementation(() => { return {  username: 'user1', email: 'user1@test.com', password: 'hashedPassword1'} })
    await createGroup(mockReq, mockRes)
    expect(mockRes.status).toHaveBeenCalledWith(400)
    expect(mockRes.json).toHaveBeenCalledWith({message:"Invalid emails found"})
    expect(Group.findOne).toHaveBeenCalled()
    expect(Group.find).toHaveBeenCalled()
    expect(User.findOne).toHaveBeenCalled()
  })

  test("should return a group, but one user doesn't exist", async () => {
    const mockReq = {
      body:{
        name:"group1",
        memberEmails:["user1@mail.com","user2@mail.com"]
      },
       cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    const retrievedUsers = [
      {  username: 'user', email: 'user1@test.com', password: 'hashedPassword1'},
      {  username: 'user1', email: 'user1@mail.com', password: 'hashedPassword1'},
      {  username: 'user2', email: 'user2@mail.com', password: 'hashedPassword1'},
    ];
    const retrievedResponse = {
      group:{name:"group1", members:[{email:"user1@mail.com"}, {email:"user1@test.com"} ]}, 
      membersNotFound: ["user2@mail.com"],
      alreadyInGroup: [] 
    };
    const retrievedGroup = {
      name:"group1", members:[{email:"user1@mail.com"}, {email:"user1@test.com"} ]
    };

    jest.spyOn(Group, "findOne").mockResolvedValueOnce(undefined)
    jest.spyOn(Group, "find").mockResolvedValueOnce([]).mockResolvedValueOnce([])
    jest.spyOn(User, "findOne").mockResolvedValueOnce(retrievedUsers[1])
    jest.spyOn(Group, "find").mockResolvedValueOnce([])
    jest.spyOn(User, "findOne").mockResolvedValueOnce(undefined)
    jest.spyOn(Group, "find").mockResolvedValueOnce([])
    jest.spyOn(User, "findOne").mockResolvedValueOnce(retrievedUsers[0])
    jest.spyOn(Group, "create").mockResolvedValueOnce(retrievedGroup)
    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    getUserByToken.mockImplementation(() => { return {  username: 'user1', email: 'user1@test.com', password: 'hashedPassword1'} })
    await createGroup(mockReq, mockRes)
    expect(Group.findOne).toHaveBeenCalled()
    expect(User.findOne).toHaveBeenCalled()
    expect(mockRes.status).toHaveBeenCalledWith(200)
    expect(mockRes.json).toHaveBeenCalledWith({ data: retrievedResponse, refreshedTokenMessage: mockRes.locals.refreshedTokenMessage })
  })
  test("should return a group, but one user is already in a group", async () => {
    const mockReq = {
      body:{
        name:"group1",
        memberEmails:["user1@mail.com","user2@mail.com"]
      },
       cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    const retrievedUsers = [
      {  username: 'user', email: 'user1@test.com', password: 'hashedPassword1'},
      {  username: 'user1', email: 'user1@mail.com', password: 'hashedPassword1'},
      {  username: 'user2', email: 'user2@mail.com', password: 'hashedPassword1'},
    ];
    const retrievedResponse = {
      group:{name:"group1", members:[{email:"user1@mail.com"}, {email:"user1@test.com"} ]}, 
      membersNotFound: [],
      alreadyInGroup: ["user2@mail.com"] 
    };
    const retrievedGroup = {
      name:"group1", members:[{email:"user1@mail.com"}, {email:"user1@test.com"} ]
    };
    const retrievedGroup2 = {
      name:"group2", members:[{email:"user2@mail.com"}]
    };

    jest.spyOn(Group, "findOne").mockResolvedValueOnce(undefined)
    jest.spyOn(Group, "find").mockResolvedValueOnce([]).mockResolvedValueOnce([])
    jest.spyOn(User, "findOne").mockResolvedValueOnce(retrievedUsers[1])
    jest.spyOn(Group, "find").mockResolvedValueOnce([retrievedGroup2])
    jest.spyOn(Group, "find").mockResolvedValueOnce([])
    jest.spyOn(User, "findOne").mockResolvedValueOnce(retrievedUsers[0])
    jest.spyOn(Group, "create").mockResolvedValueOnce(retrievedGroup)
    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    getUserByToken.mockImplementation(() => { return {  username: 'user1', email: 'user1@test.com', password: 'hashedPassword1'} })
    await createGroup(mockReq, mockRes)
    expect(Group.findOne).toHaveBeenCalled()
    expect(User.findOne).toHaveBeenCalled()
    expect(mockRes.status).toHaveBeenCalledWith(200)
    expect(mockRes.json).toHaveBeenCalledWith({ data: retrievedResponse, refreshedTokenMessage: mockRes.locals.refreshedTokenMessage })
  })
  test("should return error 400, user who calls the API is already in a group", async () => {
    const mockReq = {
      body:{
        name:"group1",
        memberEmails:["user1@mail.com","user2@mail.com"]
      },
       cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    const retrievedGroup = {
      name:"group2", members:[{email:"user2@mail.com"}, {email:"user1@test.com"} ]
    };

    jest.spyOn(Group, "findOne").mockResolvedValueOnce(undefined)
    jest.spyOn(Group, "find").mockResolvedValueOnce([retrievedGroup])
    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    getUserByToken.mockImplementation(() => { return {  username: 'user1', email: 'user1@test.com', password: 'hashedPassword1'} })
    await createGroup(mockReq, mockRes)
    expect(mockRes.status).toHaveBeenCalledWith(400)
    expect(mockRes.json).toHaveBeenCalledWith({message:"User that creates the group is already in a group"})
    expect(Group.findOne).toHaveBeenCalled()
    expect(Group.find).toHaveBeenCalled()
  
  })
  test("should return error 401, user who calls the API is not authenticated", async () => {
    const mockReq = {
      body:{
        name:"group1",
        memberEmails:["user1@mail.com","user2@mail.com"]
      },
       cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    const retrievedGroup = {
      name:"group2", members:[{email:"user2@mail.com"}, {email:"user1@test.com"} ]
    };
    verifyAuth.mockImplementation(() => { return { flag: false, cause: "Unauthorized" } })
    await createGroup(mockReq, mockRes)
    expect(mockRes.status).toHaveBeenCalledWith(401)
    expect(mockRes.json).toHaveBeenCalledWith("Unauthorized")
  }) 
})
describe("getGroups", () => { 
  beforeEach(async() => {
    User.find.mockClear()
    Group.find.mockClear()
    User.findOne.mockClear()
    Group.findOne.mockClear()
    //additional `mockClear()` must be placed here
  });
  afterEach(async() => {
    jest.clearAllMocks();
  });

  test("should return all groups", async () => {
    const mockReq = {
       cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    const inputGroups = 
    [
      {name:"group1", members:[{email:"user1@mail.com", username:"user1"}, {email:"user2@mail.com", username:"user2"}, {email:"user1@test.com", username:"test1"}]},
      {name:"group2", members:[{email:"user3@mail.com", username:"user3"}, {email:"user4@mail.com", username:"user4"}]},
      {name:"group3", members:[{email:"user5@mail.com", username:"user5"}, {email:"user6@mail.com", username:"user6"}]},
    ];

    const retrievedGroups = 
    [
      {name:"group1", members:[{email:"user1@mail.com"}, {email:"user2@mail.com"}, {email:"user1@test.com"}]},
      {name:"group2", members:[{email:"user3@mail.com"}, {email:"user4@mail.com"}]},
      {name:"group3", members:[{email:"user5@mail.com"}, {email:"user6@mail.com"}]},
    ];

    jest.spyOn(Group, "find").mockResolvedValueOnce(inputGroups)
    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    await getGroups(mockReq, mockRes)
    expect(Group.find).toHaveBeenCalled()
    expect(mockRes.status).toHaveBeenCalledWith(200)
    expect(mockRes.json).toHaveBeenCalledWith({data: retrievedGroups, refreshedTokenMessage: mockRes.locals.refreshedTokenMessage})
  })

  test("should return a 401 error, user is not admin", async () => {
    const mockReq = {
       cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    verifyAuth.mockImplementation(() => { return { flag: false, cause: "Unauthorized" } })
    await getGroups(mockReq, mockRes)
    expect(mockRes.status).toHaveBeenCalledWith(401)
    expect(mockRes.json).toHaveBeenCalledWith({"message": "Unauthorized access. Only admin users can access this resource."})
  })
})
describe("getGroup", () => { 
  beforeEach(async() => {
    User.find.mockClear()
    Group.find.mockClear()
    User.findOne.mockClear()
    Group.findOne.mockClear()
    //additional `mockClear()` must be placed here
  });

  afterEach(async() => {
    jest.clearAllMocks();
  });

  test("should return a 400 error, group doesn't exist", async () => {
    const mockReq = {
      params:{name:"group1"},
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    jest.spyOn(Group, "findOne").mockResolvedValue(undefined)
    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    await getGroup(mockReq, mockRes)
    expect(Group.findOne).toHaveBeenCalled()
    expect(mockRes.status).toHaveBeenCalledWith(400)
  })

  test("should return a 401 error, user in not an admin and he is not part of the group", async () => {
    const mockReq = {
      params:{name:"group1"},
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    const inputGroup = {
      name:"group1", members:[{email:"user1@mail.com", username:"user1"}, {email:"user2@mail.com", username:"user2"}]
    }

    jest.spyOn(Group, "findOne").mockResolvedValue(inputGroup)
    verifyAuth.mockImplementation(() => { return { flag: false, cause: "Unauthorized" } })
    await getGroup(mockReq, mockRes)
    expect(mockRes.status).toHaveBeenCalledWith(401)
    expect(mockRes.json).toHaveBeenCalledWith("Unauthorized")
    expect(Group.findOne).toHaveBeenCalled()
    
  })


  test("should return a group, user is admin", async () => {
    const mockReq = {
      params:{name:"group1"},
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    const inputGroup = {
      name:"group1", members:[{email:"user1@mail.com", username:"user1"}, {email:"user2@mail.com", username:"user2"}]
    }
    const outputGroup = {
      name:"group1", members:[{email:"user1@mail.com"}, {email:"user2@mail.com"}]
    }

    jest.spyOn(Group, "findOne").mockResolvedValue(inputGroup)
    verifyAuth.mockImplementationOnce(() => { return { flag: false, cause: "Unauthorized" } })
    verifyAuth.mockImplementationOnce(() => { return { flag: true, cause: "Authorized" } })
    await getGroup(mockReq, mockRes)
    expect(Group.findOne).toHaveBeenCalled()
    expect(mockRes.status).toHaveBeenCalledWith(200)
    expect(mockRes.json).toHaveBeenCalledWith({data: {group:outputGroup}, refreshedTokenMessage: mockRes.locals.refreshedTokenMessage})
  })

  test("should return a group, user is a part of the group", async () => {
    const mockReq = {
      params:{name:"group1"},
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    const inputGroup = {
      name:"group1", members:[{email:"user1@mail.com", username:"user1"}, {email:"user2@mail.com", username:"user2"}]
    }
    const outputGroup = {
      name:"group1", members:[{email:"user1@mail.com"}, {email:"user2@mail.com"}]
    }

    jest.spyOn(Group, "findOne").mockResolvedValue(inputGroup)
    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    await getGroup(mockReq, mockRes)
    expect(Group.findOne).toHaveBeenCalled()
    expect(mockRes.status).toHaveBeenCalledWith(200)
    expect(mockRes.json).toHaveBeenCalledWith({data: {group: outputGroup}, refreshedTokenMessage: mockRes.locals.refreshedTokenMessage})
  })

})

describe("addToGroup", () => {
  
  beforeEach(async() => {
    User.find.mockClear()
    Group.find.mockClear()
    User.findOne.mockClear()
    Group.findOne.mockClear()
    jest.clearAllMocks();
    //additional `mockClear()` must be placed here
  });
  afterEach(async() => {
    jest.clearAllMocks();
  });

  test("should add users to group", async () => {
    const mockReq = {
      params:{name:"group1"},
      body:{
        emails:["user3@mail.com","user4@mail.com"]
      },
       cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`, 
       path:"/groups/:name/insert"
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    const inputGroup = {
      name:"group1", 
      members:[{email:"user1@mail.com"}, { email:"user2@mail.com"}]
    }

    const inputUsers = [
      {  username: 'user3', email: 'user3@mail.com', password: 'hashedPassword1'},
      {  username: 'user4', email: 'user4@mail.com', password: 'hashedPassword1'},
    ];

    const output = {
      group: {name:"group1", members:[{email:"user1@mail.com"}, {email:"user2@mail.com"}, {email:"user3@mail.com"}, {email:"user4@mail.com"}]},
      alreadyInGroup:[],
      membersNotFound:[]
    }
    
    jest.spyOn(Group, "findOne").mockResolvedValueOnce(inputGroup)
    jest.spyOn(Group, "findOne").mockResolvedValueOnce(undefined)
    jest.spyOn(User, "findOne").mockResolvedValueOnce(inputUsers[0])
    jest.spyOn(Group, "findOne").mockResolvedValueOnce(undefined)
    jest.spyOn(User, "findOne").mockResolvedValueOnce(inputUsers[1])
    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    jest.spyOn(Group, "updateOne").mockResolvedValueOnce({matchedCount:1, modifiedCount:2})
    await addToGroup(mockReq, mockRes)
    expect(mockRes.status).toHaveBeenCalledWith(200)
    expect(Group.findOne).toHaveBeenCalled()
    expect(User.findOne).toHaveBeenCalled()
    expect(Group.findOne).toHaveBeenCalled()
    expect(Group.updateOne).toHaveBeenCalled()
    expect(mockRes.json).toHaveBeenCalledWith({data: output, refreshedTokenMessage: mockRes.locals.refreshedTokenMessage})
  })
  test("should add one user to group, the other one doesn't exists", async () => {
    const mockReq = {
      params:{name:"group1"},
      body:{
        emails:["user3@mail.com","user4@mail.com"]
      },
      path:"/groups/:name/insert",
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    const inputGroup = {
      name:"group1", members:[{email:"user1@mail.com", username:"user1"}, {email:"user2@mail.com", username:"user2"}]
    }
    const outputGroup = {
      name:"group1", members:[{email:"user1@mail.com", username:"user1"}, {email:"user2@mail.com", username:"user2"}, {email:"user3@mail.com", username:"user3"}, {email:"user4@mail.com", username:"user4"}]
    }
    const inputUsers = [
      {  username: 'user3', email: 'user3@mail.com', password: 'hashedPassword1'},
      {  username: 'user4', email: 'user4@mail.com', password: 'hashedPassword1'},
    ];

    const output = {
      group: {name:"group1", members:[{email:"user1@mail.com"}, {email:"user2@mail.com"}, {email:"user3@mail.com"}]},
      alreadyInGroup:[],
      membersNotFound:["user4@mail.com"]
    }

    jest.spyOn(Group, "findOne").mockResolvedValueOnce(inputGroup)
    jest.spyOn(Group, "findOne").mockResolvedValueOnce(undefined)
    jest.spyOn(User, "findOne").mockResolvedValueOnce(inputUsers[0])
    jest.spyOn(Group, "findOne").mockResolvedValueOnce(undefined)
    jest.spyOn(User, "findOne").mockResolvedValueOnce(undefined)
    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    jest.spyOn(Group, "updateOne").mockResolvedValueOnce({matchedCount:1, modifiedCount:1})
    await addToGroup(mockReq, mockRes)
    expect(mockRes.status).toHaveBeenCalledWith(200)
    expect(Group.findOne).toHaveBeenCalled()
    expect(User.findOne).toHaveBeenCalled()
    expect(Group.updateOne).toHaveBeenCalled()
    expect(mockRes.json).toHaveBeenCalledWith({data: output, refreshedTokenMessage: mockRes.locals.refreshedTokenMessage})
  })
  test("should add one user to group, the other one is already in a group", async () => {
    const mockReq = {
      params:{name:"group1"},
      body:{
        emails:["user3@mail.com","user4@mail.com"]
      },
      path:"/groups/:name/insert",
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    const inputGroup = {
      name:"group1", members:[{email:"user1@mail.com", username:"user1"}, {email:"user2@mail.com", username:"user2"}]
    }
    const inputGroup2 = {
      name:"group2", members:[{email:"user3@mail.com", username:"user3"}]
    }
    const outputGroup = {
      name:"group1", members:[{email:"user1@mail.com", username:"user1"}, {email:"user2@mail.com", username:"user2"}, {email:"user3@mail.com", username:"user3"}, {email:"user4@mail.com", username:"user4"}]
    }
    const inputUsers = [
      {  username: 'user3', email: 'user3@mail.com', password: 'hashedPassword1'},
      {  username: 'user4', email: 'user4@mail.com', password: 'hashedPassword1'},
    ];

    const output = {
      group: {name:"group1", members:[{email:"user1@mail.com"}, {email:"user2@mail.com"}, {email:"user4@mail.com"}]},
      alreadyInGroup:["user3@mail.com"],
      membersNotFound:[]
    }

    jest.spyOn(Group, "findOne").mockResolvedValueOnce(inputGroup)
    jest.spyOn(Group, "findOne").mockResolvedValueOnce(inputGroup2)
    jest.spyOn(Group, "findOne").mockResolvedValueOnce(undefined)
    jest.spyOn(User, "findOne").mockResolvedValueOnce(inputUsers[1])
    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    jest.spyOn(Group, "updateOne").mockResolvedValueOnce({matchedCount:1, modifiedCount:1})
    await addToGroup(mockReq, mockRes)
    expect(mockRes.status).toHaveBeenCalledWith(200)
    expect(Group.findOne).toHaveBeenCalled()
    expect(User.findOne).toHaveBeenCalled()
    expect(Group.updateOne).toHaveBeenCalled()
    expect(mockRes.json).toHaveBeenCalledWith({data: output, refreshedTokenMessage: mockRes.locals.refreshedTokenMessage})
  })
  test("should retrieve 400 error, request body does not contain all the necessary attributes", async () => {
    const mockReq = {
      params:{name:"group1"},
      body:{
      },
      path:"/groups/:name/insert",
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    await addToGroup(mockReq, mockRes)
    expect(mockRes.status).toHaveBeenCalledWith(400)
  })
  test("should add retrieve 400 error, group name passed as a route parameter does not represent a group in the database", async () => {
    const mockReq = {
      params:{name:"group1"},
      body:{
        emails:["user3@mail.com","user4@mail.com"]
      },
      path:"/groups/:name/insert",
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    jest.spyOn(Group, "findOne").mockResolvedValueOnce(undefined)
    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    await addToGroup(mockReq, mockRes)
    expect(mockRes.status).toHaveBeenCalledWith(400)
    expect(mockRes.json).toHaveBeenCalledWith({message:"Group does not exist"})
    expect(Group.findOne).toHaveBeenCalled()
  })
  test("should add retrieve 401 error, user is not an admin and is not in the group", async () => {
    const mockReq = {
      params:{name:"group1"},
      body:{
        emails:["user3@mail.com","user6@mail.com"]
      },
      path:"/groups/:name/add",
      //cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    const inputGroup = {
      name:"group1", 
      members:[{email:"user4@mail.com"}, { email:"user5@mail.com"}]
    }
    jest.spyOn(Group, "findOne").mockResolvedValueOnce(inputGroup)
    verifyAuth.mockImplementation(() => { return { flag: false, cause: "Unauthorized" } })
    verifyAuth.mockImplementation(() => { return { flag: false, cause: "Unauthorized" } })
    await addToGroup(mockReq, mockRes)
    expect(Group.findOne).toHaveBeenCalled()
    expect(mockRes.status).toHaveBeenCalledWith(401)
  })
  test("should add retrieve 401 error, user is not an admin but use admin's route", async () => {
    const mockReq = {
      params:{name:"group1"},
      body:{
        emails:["user3@mail.com","user6@mail.com"]
      },
      path:"/groups/:name/insert",
      //cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    const inputGroup = {
      name:"group1", 
      members:[{email:"user4@mail.com"}, { email:"user5@mail.com"}]
    }
    jest.spyOn(Group, "findOne").mockResolvedValueOnce(inputGroup)
    verifyAuth.mockImplementationOnce(() => { return { flag: true, cause: "Authorized" } })
    verifyAuth.mockImplementationOnce(() => { return { flag: false, cause: "Unauthorized" } })
    await addToGroup(mockReq, mockRes)
    expect(Group.findOne).toHaveBeenCalled()
    expect(mockRes.status).toHaveBeenCalledWith(401)
    expect(mockRes.json).toHaveBeenCalledWith({message: "this route is reserved for Admin"})
  })
  test("should retive a 400 error, all the provided emails represent users that are already in a group or do not exist in the database", async () => {
    const mockReq = {
      params:{name:"group1"},
      body:{
        emails:["user3@mail.com","user4@mail.com"]
      },
      path:"/groups/:name/insert",
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    const inputGroup = {
      name:"group1", members:[{email:"user1@mail.com", username:"user1"}, {email:"user2@mail.com", username:"user2"}]
    }
    const inputGroup2 = {
      name:"group2", members:[{email: 'user4@mail.com', username: 'user4'},{email: 'user5@mail.com', username: 'user5'} ]
    }
    const outputGroup = {
      name:"group1", members:[{email:"user1@mail.com", username:"user1"}, {email:"user2@mail.com", username:"user2"}]
    }
    const inputUsers = [
      {  username: 'user3', email: 'user3@mail.com', password: 'hashedPassword1'},
      {  username: 'user4', email: 'user4@mail.com', password: 'hashedPassword1'},
    ];

    const output = {
      group: {name:"group1", members:[{email:"user1@mail.com"}, {email:"user2@mail.com"}, {email:"user3@mail.com"}, {email:"user4@mail.com"}]},
      alreadyInGroup:['user4@mail.com'],
      membersNotFound:['user3@mail.com']
    }

    jest.spyOn(Group, "findOne").mockResolvedValueOnce(inputGroup)
    jest.spyOn(Group, "findOne").mockResolvedValueOnce(undefined)
    jest.spyOn(User, "findOne").mockResolvedValueOnce(undefined)
    jest.spyOn(Group, "findOne").mockResolvedValueOnce(inputGroup2)
    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    await addToGroup(mockReq, mockRes)
    expect(Group.findOne).toHaveBeenCalled()
    expect(User.findOne).toHaveBeenCalled()
    expect(mockRes.status).toHaveBeenCalledWith(400)
  })
  test("should retrieve a 400 error, at least one of the member emails is not in a valid email format", async () => {
    const mockReq = {
      params:{name:"group1"},
      body:{
        emails:["user3@mail.com","user4ATmail.com"]
      },
      path:"/groups/:name/insert",
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    const inputGroup = {
      name:"group1", members:[{email:"user1@mail.com", username:"user1"}, {email:"user2@mail.com", username:"user2"}]
    }
    const outputGroup = {
      name:"group1", members:[{email:"user1@mail.com", username:"user1"}, {email:"user2@mail.com", username:"user2"}, {email:"user3@mail.com", username:"user3"}, {email:"user4@mail.com", username:"user4"}]
    }
    const inputUsers = [
      {  username: 'user3', email: 'user3@mail.com', password: 'hashedPassword1'},
      {  username: 'user4', email: 'user4@mail.com', password: 'hashedPassword1'},
    ];

    const output = {
      group: {name:"group1", members:[{email:"user1@mail.com"}, {email:"user2@mail.com"}, {email:"user3@mail.com"}, {email:"user4@mail.com"}]},
      alreadyInGroup:[],
      membersNotFound:[]
    }

    jest.spyOn(Group, "findOne").mockResolvedValueOnce(inputGroup)
    jest.spyOn(Group, "findOne").mockResolvedValueOnce(undefined)
    jest.spyOn(User, "findOne").mockResolvedValueOnce(inputUsers[0])
    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    Group.prototype.save.mockResolvedValue(outputGroup)
    await addToGroup(mockReq, mockRes)
    expect(Group.findOne).toHaveBeenCalled()
    expect(User.findOne).toHaveBeenCalled()
    expect(mockRes.status).toHaveBeenCalledWith(400)
  })
  test("should retrieve a 400 error, at least one of the member emails is an empty string", async () => {
    const mockReq = {
      params:{name:"group1"},
      body:{
        emails:["","user4@mail.com"]
      },
      path:"/groups/:name/insert",
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    const inputGroup = {
      name:"group1", members:[{email:"user1@mail.com", username:"user1"}, {email:"user2@mail.com", username:"user2"}]
    }
    jest.spyOn(Group, "findOne").mockResolvedValueOnce(inputGroup)
    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    await addToGroup(mockReq, mockRes)
    expect(mockRes.status).toHaveBeenCalledWith(400)
  })
})

describe("removeFromGroup", () => { 
  beforeEach(async() => {
    User.find.mockClear()
    Group.find.mockClear()
    User.findOne.mockClear()
    Group.findOne.mockClear()
    //additional `mockClear()` must be placed here
  });
  afterEach(async() => {
    jest.clearAllMocks();
  });

  test("should remove 2 users to group", async () => {
    const mockReq = {
      params:{name:"group1"},
      body:{
        emails:["user3@mail.com","user4@mail.com"]
      },
      path:"groups/group1/pull",
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    const inputGroup = {
      name:"group1", members:[{email:"user1@mail.com", username:"user1"}, {email:"user2@mail.com", username:"user2"}, {email:"user3@mail.com", username:"user3"}, {email:"user4@mail.com", username:"user4"}]
    }
    const inputUsers = [
      {  username: 'user1', email: 'user1@mail.com', password: 'hashedPassword1'},
      {  username: 'user2', email: 'user2@mail.com', password: 'hashedPassword1'},
      {  username: 'user3', email: 'user3@mail.com', password: 'hashedPassword1'},
      {  username: 'user4', email: 'user4@mail.com', password: 'hashedPassword1'},
    ];

    const output = {
      group: {name:"group1", members:[{email:"user1@mail.com"}, {email:"user2@mail.com"}]},
      notInGroup:[],
      membersNotFound:[]
    }

    jest.spyOn(Group, "findOne").mockResolvedValueOnce(inputGroup)
    jest.spyOn(User, "findOne").mockResolvedValueOnce(inputUsers[2])
    jest.spyOn(User, "findOne").mockResolvedValueOnce(inputUsers[3])
    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    jest.spyOn(Group, "updateOne").mockResolvedValueOnce({matchedCount:1, modifiedCount:2})
    await removeFromGroup(mockReq, mockRes)
    expect(Group.findOne).toHaveBeenCalled()
    expect(User.findOne).toHaveBeenCalled()
    expect(Group.updateOne).toHaveBeenCalled()
    expect(mockRes.status).toHaveBeenCalledWith(200)
    expect(mockRes.json).toHaveBeenCalledWith({data: output, refreshedTokenMessage: mockRes.locals.refreshedTokenMessage})
  })

  test("should remove one user to group, the other one doesn't is in the group", async () => {
    const mockReq = {
      params:{name:"group1"},
      body:{
        emails:["user3@mail.com","user4@mail.com"]
      },
      path:"groups/group1/pull",
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    const inputGroup = {
      name:"group1", members:[{email:"user1@mail.com", username:"user1"}, {email:"user2@mail.com", username:"user2"}, {email:"user3@mail.com", username:"user3"}]
    }
    const outputGroup = {
      name:"group1", members:[{email:"user1@mail.com", username:"user1"}, {email:"user2@mail.com", username:"user2"}]
    }
    const inputUsers = [
      {  username: 'user1', email: 'user1@mail.com', password: 'hashedPassword1'},
      {  username: 'user2', email: 'user2@mail.com', password: 'hashedPassword1'},
      {  username: 'user3', email: 'user3@mail.com', password: 'hashedPassword1'},
      {  username: 'user4', email: 'user4@mail.com', password: 'hashedPassword1'},
    ];

    const output = {
      group: {name:"group1", members:[{email:"user1@mail.com"}, {email:"user2@mail.com"}]},
      notInGroup:['user4@mail.com'],
      membersNotFound:[]
    }

    jest.spyOn(Group, "findOne").mockResolvedValueOnce(inputGroup)
    jest.spyOn(User, "findOne").mockResolvedValueOnce(inputUsers[2])
    jest.spyOn(User, "findOne").mockResolvedValueOnce(inputUsers[3])
    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    jest.spyOn(Group, "updateOne").mockResolvedValueOnce({matchedCount:1, modifiedCount:1})
    await removeFromGroup(mockReq, mockRes)
    expect(Group.findOne).toHaveBeenCalled()
    expect(User.findOne).toHaveBeenCalled()
    expect(Group.updateOne).toHaveBeenCalled()
    expect(mockRes.status).toHaveBeenCalledWith(200)
    expect(mockRes.json).toHaveBeenCalledWith({data: output, refreshedTokenMessage: mockRes.locals.refreshedTokenMessage})
  })

  test("should remove one users to group, the other one doesn't exist", async () => {
    const mockReq = {
      params:{name:"group1"},
      body:{
        emails:["user3@mail.com","user4@mail.com"]
      },
      path:"groups/group1/pull",
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    const inputGroup = {
      name:"group1", members:[{email:"user1@mail.com", username:"user1"}, {email:"user2@mail.com", username:"user2"}, {email:"user4@mail.com", username:"user4"}]
    }
    const outputGroup = {
      name:"group1", members:[{email:"user1@mail.com", username:"user1"}, {email:"user2@mail.com", username:"user2"}]
    }
    const inputUsers = [
      {  username: 'user1', email: 'user1@mail.com', password: 'hashedPassword1'},
      {  username: 'user2', email: 'user2@mail.com', password: 'hashedPassword1'},
      {  username: 'user3', email: 'user3@mail.com', password: 'hashedPassword1'},
      {  username: 'user4', email: 'user4@mail.com', password: 'hashedPassword1'},
    ];

    const output = {
      group: {name:"group1", members:[{email:"user1@mail.com"}, {email:"user2@mail.com"}]},
      notInGroup:[],
      membersNotFound:["user3@mail.com"]
    }

    jest.spyOn(Group, "findOne").mockResolvedValueOnce(inputGroup)
    jest.spyOn(User, "findOne").mockResolvedValueOnce(undefined)
    jest.spyOn(User, "findOne").mockResolvedValueOnce(inputUsers[3])
    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    jest.spyOn(Group, "updateOne").mockResolvedValueOnce({matchedCount:1, modifiedCount:1})
    await removeFromGroup(mockReq, mockRes)
    expect(Group.findOne).toHaveBeenCalled()
    expect(User.findOne).toHaveBeenCalled()
    expect(Group.updateOne).toHaveBeenCalled()
    expect(mockRes.status).toHaveBeenCalledWith(200)
    expect(mockRes.json).toHaveBeenCalledWith({data: output, refreshedTokenMessage: mockRes.locals.refreshedTokenMessage})
  })

  test("should retrieve 400 error, request body does not contain all the necessary attributes", async () => {
    const mockReq = {
      params:{name:"group1"},
      body:{
      },
      path:"groups/group1/pull",
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    await removeFromGroup(mockReq, mockRes)
    expect(mockRes.status).toHaveBeenCalledWith(400)
  })

  test("should retrieve 400 error, group name passed as a route parameter does not represent a group in the database", async () => {
    const mockReq = {
      params:{name:"group1"},
      body:{
        emails:["user3@mail.com","user4@mail.com"]
      },
      path:"groups/group1/pull",
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    jest.spyOn(Group, "findOne").mockResolvedValueOnce(undefined)
    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    await removeFromGroup(mockReq, mockRes)
    expect(Group.findOne).toHaveBeenCalled()
    expect(mockRes.status).toHaveBeenCalledWith(400)
  })

  test("should retive a 400 error, all the provided emails represent users that are not in the group or do not exist in the database", async () => {
    const mockReq = {
      params:{name:"group1"},
      body:{
        emails:["user3@mail.com","user4@mail.com"]
      },
      path:"groups/group1/pull",
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    const inputGroup = {
      name:"group1", members:[{email:"user1@mail.com", username:"user1"}, {email:"user2@mail.com", username:"user2"}, {email:"user3@mail.com", username:"user3"}]
    }
    const inputUser = { username: 'user4', email: 'user4@mail.com', password: 'hashedPassword1'}

    jest.spyOn(Group, "findOne").mockResolvedValueOnce(inputGroup)
    jest.spyOn(User, "findOne").mockResolvedValueOnce(undefined)
    jest.spyOn(User, "findOne").mockResolvedValueOnce(inputUser)

    await removeFromGroup(mockReq, mockRes)
    expect(Group.findOne).toHaveBeenCalled()
    expect(User.findOne).toHaveBeenCalled()
    expect(mockRes.status).toHaveBeenCalledWith(400)
  })

  test("should retrieve a 400 error, at least one of the member emails is not in a valid email format", async () => {
    const mockReq = {
      params:{name:"group1"},
      body:{
        emails:["user3ATmail.com","user4@mail.com"]
      },
      path:"groups/group1/pull",
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    const inputGroup = {
      name:"group1", members:[{email:"user1@mail.com", username:"user1"}, {email:"user2@mail.com", username:"user2"}, {email:"user3@mail.com", username:"user3"}, {email:"user4@mail.com", username:"user4"}]
    }
    const outputGroup = {
      name:"group1", members:[{email:"user1@mail.com", username:"user1"}, {email:"user2@mail.com", username:"user2"}]
    }
    const inputUsers = [
      {  username: 'user1', email: 'user1@mail.com', password: 'hashedPassword1'},
      {  username: 'user2', email: 'user2@mail.com', password: 'hashedPassword1'},
      {  username: 'user3', email: 'user3@mail.com', password: 'hashedPassword1'},
      {  username: 'user4', email: 'user4@mail.com', password: 'hashedPassword1'},
    ];

    const output = {
      group: {name:"group1", members:[{email:"user1@mail.com"}, {email:"user2@mail.com"}]},
      notInGroup:[],
      membersNotFound:[]
    }

    jest.spyOn(Group, "findOne").mockResolvedValueOnce(inputGroup)
    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    await removeFromGroup(mockReq, mockRes)
    expect(Group.findOne).toHaveBeenCalled()
    expect(mockRes.status).toHaveBeenCalledWith(400)
  })

  test("should retrieve a 400 error, at least one of the member emails is an empty string", async () => {
    const mockReq = {
      params:{name:"group1"},
      body:{
        emails:["","user4@mail.com"]
      },
      path:"groups/group1/pull",
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    const inputGroup = {
      name:"group1", members:[{email:"user1@mail.com", username:"user1"}, {email:"user2@mail.com", username:"user2"}, {email:"user3@mail.com", username:"user3"}, {email:"user4@mail.com", username:"user4"}]
    }


    jest.spyOn(Group, "findOne").mockResolvedValueOnce(inputGroup)
    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    await addToGroup(mockReq, mockRes)
    expect(Group.findOne).toHaveBeenCalled()
    expect(mockRes.status).toHaveBeenCalledWith(400)
  })

  test("should retrieve a 400 error, the group contains only one member before deleting any user", async () => {
    const mockReq = {
      params:{name:"group1"},
      body:{
        emails:["user1@mail.com"]
      },
      path:"groups/group1/pull",
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    const inputGroup = {
      name:"group1", members:[{email:"user1@mail.com", username:"user1"}]
    }

    jest.spyOn(Group, "findOne").mockResolvedValueOnce(inputGroup)
    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    await removeFromGroup(mockReq, mockRes)
    expect(Group.findOne).toHaveBeenCalled()
    expect(mockRes.status).toHaveBeenCalledWith(400)
  })

  test("should retrieve a 401 error, the user can't access in the group", async () => {
    const mockReq = {
      params:{name:"group1"},
      body:{
        emails:["user1@mail.com"]
      },
      path:"groups/group1/remove",
      //cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    const inputGroup = {
      name:"group1", members:[{email:"user1@mail.com", username:"user1"}]
    }

    verifyAuth.mockImplementation(() => { return { flag: false, cause: "Unauthorized" } })
    await removeFromGroup(mockReq, mockRes)
    expect(mockRes.status).toHaveBeenCalledWith(401)
    expect(mockRes.json).toHaveBeenCalledWith("Unauthorized")
  })

})

describe("deleteUser", () => {

  test("should remove a user", async () => {
    const mockReq = {
      body:{
        email:"user1@mail.com"
      },
       cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    const inputUsers = [
      {  username: 'user1', email: 'user1@mail.com', password: 'hashedPassword1'},
      {  username: 'user2', email: 'user2@mail.com', password: 'hashedPassword1'},
      {  username: 'user3', email: 'user3@mail.com', password: 'hashedPassword1'},
      {  username: 'user4', email: 'user4@mail.com', password: 'hashedPassword1'},
    ];
    const output = {
       deletedTransactions: 0, deletedFromGroup: false
    }
    jest.spyOn(User, "findOne").mockResolvedValueOnce(inputUsers[0])
    jest.spyOn(Group, "findOne").mockResolvedValueOnce(undefined)
    jest.spyOn(transactions, "deleteMany").mockResolvedValueOnce({acknowledged: true, deletedCount: 0})
    jest.spyOn(User, "deleteOne").mockResolvedValueOnce({acknowledged: true, deletedCount: 1})
    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
     await deleteUser(mockReq, mockRes)
    expect(Group.findOne).toHaveBeenCalled()
    expect(User.findOne).toHaveBeenCalled()
    expect(User.deleteOne).toHaveBeenCalled()
    expect(mockRes.status).toHaveBeenCalledWith(200)
    expect(mockRes.json).toHaveBeenCalledWith({data: output, refreshedTokenMessage: mockRes.locals.refreshedTokenMessage})
  })
  test("should remove a user who is in a group", async () => {
    const mockReq = {
      body:{
        email:"user1@mail.com"
      },
       cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    const inputUsers = [
      {  username: 'user1', email: 'user1@mail.com', password: 'hashedPassword1'},
      {  username: 'user2', email: 'user2@mail.com', password: 'hashedPassword1'},
      {  username: 'user3', email: 'user3@mail.com', password: 'hashedPassword1'},
      {  username: 'user4', email: 'user4@mail.com', password: 'hashedPassword1'},
    ];

    let inputGroup ={
      name: "group1",
      members: [
          {
              email: "user1@mail.com"
          },
          {
            email: "user2@mail.com"
        }
      ]
   }
   console.log(inputGroup)
   console.log(inputGroup.name)
    const outputGroup = {
      name:"group1", members:[{email:"user1@mail.com", username:"user1"}, {email:"user2@mail.com", username:"user2"}]
    }

    const output = {
       deletedTransactions: 0, deletedFromGroup: true
    }
    jest.spyOn(User, "findOne").mockResolvedValueOnce(inputUsers[0])
    jest.spyOn(Group, "findOne").mockResolvedValueOnce(inputGroup)
    jest.spyOn(transactions, "deleteMany").mockResolvedValueOnce({acknowledged: true, deletedCount: 0})
    jest.spyOn(User, "deleteOne").mockResolvedValueOnce({acknowledged: true, deletedCount: 1})
    //Group.prototype.save.mockResolvedValue(outputGroup)
    jest.spyOn(Group, "updateOne").mockResolvedValueOnce({matchedCount:1, modifiedCount:1})
    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    await deleteUser(mockReq, mockRes)
    expect(Group.findOne).toHaveBeenCalled()
    expect(User.findOne).toHaveBeenCalled()
    expect(User.deleteOne).toHaveBeenCalled()
    expect(Group.updateOne).toHaveBeenCalled()
    expect(mockRes.status).toHaveBeenCalledWith(200)
    expect(mockRes.json).toHaveBeenCalledWith({data: output, refreshedTokenMessage: mockRes.locals.refreshedTokenMessage})
  })
  test("should remove a user who is in a group and has 2 transactions", async () => {
    const mockReq = {
      body:{
        email:"user1@mail.com"
      },
       cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    const inputUsers = [
      {  username: 'user1', email: 'user1@mail.com', password: 'hashedPassword1'},
      {  username: 'user2', email: 'user2@mail.com', password: 'hashedPassword1'},
      {  username: 'user3', email: 'user3@mail.com', password: 'hashedPassword1'},
      {  username: 'user4', email: 'user4@mail.com', password: 'hashedPassword1'},
    ];

    const inputGroup = {
      name:"group1", members:[{email:"user1@mail.com", username:"user1"}, {email:"user2@mail.com", username:"user2"}]
    }
    const outputGroup = {
      name:"group1", members:[{email:"user1@mail.com", username:"user1"}, {email:"user2@mail.com", username:"user2"}]
    }

    const output = {
       deletedTransactions: 2, deletedFromGroup: true
    }
    jest.spyOn(User, "findOne").mockResolvedValueOnce(inputUsers[0])
    jest.spyOn(Group, "findOne").mockResolvedValueOnce(inputGroup)
    jest.spyOn(transactions, "deleteMany").mockResolvedValueOnce({acknowledged: true, deletedCount: 2})
    jest.spyOn(User, "deleteOne").mockResolvedValueOnce({acknowledged: true, deletedCount: 1})
    jest.spyOn(Group, "updateOne").mockResolvedValueOnce({matchedCount:1, modifiedCount:1})
    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    await deleteUser(mockReq, mockRes)
    expect(Group.findOne).toHaveBeenCalled()
    expect(User.findOne).toHaveBeenCalled()
    expect(User.deleteOne).toHaveBeenCalled()
    expect(Group.updateOne).toHaveBeenCalled()
    expect(mockRes.status).toHaveBeenCalledWith(200)
    expect(mockRes.json).toHaveBeenCalledWith({data: output, refreshedTokenMessage: mockRes.locals.refreshedTokenMessage})
  })
  test("should delete a user, the user is the last member in the group, so the group must be deleted", async () => {
    const mockReq = {
      body:{ 
        email:"user1@mail.com"
      },
       cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    const inputUsers = [
      {  username: 'user1', email: 'user1@mail.com', password: 'hashedPassword1'},
      {  username: 'user2', email: 'user2@mail.com', password: 'hashedPassword1'},
      {  username: 'user3', email: 'user3@mail.com', password: 'hashedPassword1'},
      {  username: 'user4', email: 'user4@mail.com', password: 'hashedPassword1'},
    ];
    const inputGroup = {
      name:"group1", members:[{email:"user1@mail.com", username:"user1"}]
    }

    jest.spyOn(User, "findOne").mockResolvedValueOnce(inputUsers[0])
    jest.spyOn(Group, "findOne").mockResolvedValueOnce(inputGroup)
    jest.spyOn(Group, "deleteOne").mockResolvedValueOnce({acknowledged: true, deletedCount: 1})
    jest.spyOn(transactions, "deleteMany").mockResolvedValueOnce({acknowledged: true, deletedCount: 0})
    jest.spyOn(User, "deleteOne").mockResolvedValueOnce({acknowledged: true, deletedCount: 1})
    
    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    await deleteUser(mockReq, mockRes)
    expect(Group.findOne).toHaveBeenCalled()
    expect(User.findOne).toHaveBeenCalled()
    expect(Group.deleteOne).toHaveBeenCalled
    expect(User.deleteOne).toHaveBeenCalled()
    expect(mockRes.status).toHaveBeenCalledWith(200)
  })
  test("should return a 400 error, the request body does not contain all the necessary attributes", async () => {
    const mockReq = {
      body:{ 
      },
       cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    await deleteUser(mockReq, mockRes)
    expect(mockRes.status).toHaveBeenCalledWith(400)
  })
  test("should return a 400 error, the email passed in the request body is an empty string", async () => {
    const mockReq = {
      body:{ 
        email:""
      },
       cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    await deleteUser(mockReq, mockRes)
    expect(mockRes.status).toHaveBeenCalledWith(400)
  })

  test("should return a 400 error, the email passed in the request body is not in correct email format", async () => {
    const mockReq = {
      body:{
         email:"user1ATmail.com"
      },
       cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    await deleteUser(mockReq, mockRes)
    expect(mockRes.status).toHaveBeenCalledWith(400)
  })
  test("should return a 400 error, the email passed in the request body does not represent a user in the database", async () => {
    const mockReq = {
      body:{ 
        email:"user1@mail.com"
      },
       cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    jest.spyOn(User, "findOne").mockResolvedValueOnce(undefined)
    
    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    await deleteUser(mockReq, mockRes)
    expect(mockRes.status).toHaveBeenCalledWith(400)
    expect(User.findOne).toHaveBeenCalled()
  })
  test("should return a 400 error, the email passed in the request body represents an admin", async () => {
    const mockReq = {
      body:{ 
        email:"user1@mail.com"
      },
       cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    const inputUsers = [
      {  username: 'user1', email: 'user1@mail.com', password: 'hashedPassword1', role:"Admin"},
      {  username: 'user2', email: 'user2@mail.com', password: 'hashedPassword1'},
      {  username: 'user3', email: 'user3@mail.com', password: 'hashedPassword1'},
      {  username: 'user4', email: 'user4@mail.com', password: 'hashedPassword1'},
    ];
    const inputGroup = {
      name:"group1", members:[{email:"user1@mail.com", username:"user1"}]
    }
    jest.spyOn(User, "findOne").mockResolvedValueOnce(inputUsers[0])
    
    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    await deleteUser(mockReq, mockRes)
    expect(mockRes.status).toHaveBeenCalledWith(400)
    expect(mockRes.json).toHaveBeenCalledWith({message: "Admins cannot be deleted."})
    expect(Group.findOne).toHaveBeenCalled()
    expect(User.findOne).toHaveBeenCalled()
    expect(User.deleteOne).not.toHaveBeenCalled()
  })
  test("should return a 401 error, the user is not an admin", async () => {
    const mockReq = {
      body:{ 
        email:"user1@mail.com"
      },
       //cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }
    verifyAuth.mockImplementation(() => { return { flag: false, cause: "Unauthorized" } })
    await deleteUser(mockReq, mockRes)
    expect(mockRes.status).toHaveBeenCalledWith(401)
    expect(mockRes.json).toHaveBeenCalledWith("Unauthorized")
  })
})

describe("deleteGroup", () => { 
    test("should delete a group", async () => {
      const mockReq = {
        body:{ 
          name:"group1"
        },
        cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
      }
      const mockRes = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
        locals: {
          refreshedTokenMessage: undefined
        }
      }
      const inputGroup = {
        name:"group1", members:[{email:"user1@mail.com", username:"user1"}, {email:"user2@mail.com", username:"user2"}, {email:"user3@mail.com", username:"user3"}]
      }
  
      jest.spyOn(Group, "findOne").mockResolvedValueOnce(inputGroup)
      jest.spyOn(Group, "deleteOne").mockResolvedValueOnce({acknowledged: true, deletedCount: 1})
      verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
      await deleteGroup(mockReq, mockRes)
      expect(Group.findOne).toHaveBeenCalled()
      expect(Group.deleteOne).toHaveBeenCalled()
      expect(mockRes.status).toHaveBeenCalledWith(200)
      expect(mockRes.json).toHaveBeenCalledWith({data: {message: "Group deleted successfully"}, refreshedTokenMessage: mockRes.locals.refreshedTokenMessage})
    })
    test("should retrieve error 400,the request body does not contain all the necessary attributes", async () => {
      const mockReq = {
        body:{ 
        },
        cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
      }
      const mockRes = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
        locals: {
          refreshedTokenMessage: undefined
        }
      }
      const inputGroup = {
        name:"group1", members:[{email:"user1@mail.com", username:"user1"}, {email:"user2@mail.com", username:"user2"}, {email:"user3@mail.com", username:"user3"}]
      }
  
    
      verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
      await deleteGroup(mockReq, mockRes)
      expect(Group.findOne).not.toHaveBeenCalled()
      expect(Group.deleteOne).not.toHaveBeenCalled()
      expect(mockRes.status).toHaveBeenCalledWith(400)
    })

    test("should retrieve error 400,the request body in an empty string", async () => {
    const mockReq = {
      body:{ 
        name:""
      },
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }

    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    await deleteGroup(mockReq, mockRes)
    expect(Group.findOne).not.toHaveBeenCalled()
    expect(Group.deleteOne).not.toHaveBeenCalled()
    expect(mockRes.status).toHaveBeenCalledWith(400)
    expect(mockRes.json).toHaveBeenCalledWith({ message: "Invalid request format. Name must be a string and not empty." })
  })

  test("should retrive an 400 error, the name passed in the request body does not represent a group in the database", async () => {
    const mockReq = {
      body:{ 
        name:"group1"
      },
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }


    jest.spyOn(Group, "findOne").mockResolvedValueOnce(undefined)
    verifyAuth.mockImplementation(() => { return { flag: true, cause: "Authorized" } })
    await deleteGroup(mockReq, mockRes)
    expect(Group.findOne).toHaveBeenCalled()
    expect(mockRes.status).toHaveBeenCalledWith(400)
  })

  test("should retrive an 401 error, user who calls the API is not an admin", async () => {
    const mockReq = {
      body:{ 
        name:"group1"
      },
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
    }
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        refreshedTokenMessage: undefined
      }
    }

    verifyAuth.mockImplementation(() => { return { flag: false, cause: "Unauthorized" } })
    await deleteGroup(mockReq, mockRes)
    expect(Group.findOne).not.toHaveBeenCalled()
    expect(Group.deleteOne).not.toHaveBeenCalled()
    expect(mockRes.status).toHaveBeenCalledWith(401)
  })
})

