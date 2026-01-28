
import request from 'supertest';
import { app } from '../app';

import { categories, transactions } from '../models/model';
import { Group, User } from '../models/User.js';

import { handleAmountFilterParams, handleDateFilterParams, verifyAuth } from '../controllers/utils';
import { createCategory, deleteCategory ,deleteTransaction,deleteTransactions, getCategories, updateCategory, createTransaction, getAllTransactions, getTransactionsByUser, getTransactionsByUserByCategory, getTransactionsByGroup, getTransactionsByGroupByCategory} from '../controllers/controller';
import mongoose from 'mongoose';
jest.mock('../models/model');

jest.mock('../models/User.js');

jest.mock("../controllers/utils.js", () => ({
    verifyAuth: jest.fn(),
    
    handleDateFilterParams:jest.fn(),
    handleAmountFilterParams:jest.fn(),
    

    
  }))


  const tokenAdmin="eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiIiLCJpYXQiOjE2ODUwOTA0NjgsImV4cCI6MTcxNjYyNjQ2OSwiYXVkIjoiIiwic3ViIjoiIiwiZW1haWwiOiJ1c2VyMUB0ZXN0LmNvbSIsInVzZXJuYW1lIjoidXNlcjEiLCJyb2xlIjoiQWRtaW4ifQ.IxcRGjDVWmuce5Vb7_i-cpfWeOfmviL3850WujfswrM";




beforeEach(() => {
 categories.find.mockClear();
 categories.findOne.mockClear();
 categories.prototype.save.mockClear();
 transactions.prototype.save.mockClear();
 User.find.mockClear();
 Group.find.mockClear();
 User.findOne.mockClear();
 Group.findOne.mockClear();
 transactions.deleteMany.mockClear();
 categories.updateMany.mockClear();
 transactions.findById.mockClear();
 categories.findOneAndUpdate.mockClear();
 categories.deleteMany.mockClear();
 
})

afterEach(async() => {
  jest.clearAllMocks();

});
 
describe("createCategory", () => { 
  
  
    beforeEach(async () =>{
    categories.find.mockClear();
    categories.prototype.save.mockClear();
    transactions.find.mockClear();
    transactions.deleteOne.mockClear();
    transactions.aggregate.mockClear();
    transactions.prototype.save.mockClear();
})

   afterEach(async() => {
    jest.clearAllMocks();
  });
   
    
    test('Category Added Correctly', async () => {
       
        const mockReq = {
            cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,    
            body :{
                type: 'category1',
                color:'red'
            }}
        const mockRes = {
            status : jest.fn().mockReturnThis(),
            json: jest.fn(),
            locals :{
                refreshedTokenMessage: undefined
            }
        }    
        const retrievedResponse = {
            type: 'category1',
            color:'red'
        } 
       jest.spyOn(categories, "findOne").mockResolvedValue(undefined);
       categories.prototype.save = jest.fn().mockResolvedValue({type: 'category1', color: 'red'});

       verifyAuth.mockImplementation(()=> { return { flag:true,cause:"Authorized"} });

       await createCategory(mockReq, mockRes);
       expect(mockRes.json).toHaveBeenCalledWith({ data: retrievedResponse, refreshedTokenMessage: mockRes.locals.refreshedTokenMessage })

       expect(categories.findOne).toHaveBeenCalled();
       expect(categories.prototype.save).toHaveBeenCalled();
       
       
    });
    test('Generic Error', async () => {
       
      const mockReq = {
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,    
          body :{
              type: 'category1',
              color:'red'
          }}
      const mockRes = {
          status : jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals :{
              refreshedTokenMessage: undefined
          }
      }    
      const retrievedResponse = {
          type: 'category1',
          color:'red'
      } 
     jest.spyOn(categories, "findOne").mockResolvedValue(undefined);
     categories.prototype.save = jest.fn().mockResolvedValue({type: 'category1', color: 'red'});
     const mockError =  new Error("Generic error");
     verifyAuth.mockImplementation(()=> { throw mockError});

     await createCategory(mockReq, mockRes);

    expect(mockRes.json).toHaveBeenCalledWith({error:mockError.message});
    expect(mockRes.status).toHaveBeenCalledWith(400);    
     
  });

    test('Error during categories.save', async () => {
       
        const mockReq = {
            cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,    
            body :{
                type: 'category1',
                color:'red'
            }}
        const mockRes = {
            status : jest.fn().mockReturnThis(),
            json: jest.fn(),
            locals :{
                refreshedTokenMessage: undefined
            }
        }    
        const retrievedResponse = {
            type: 'category1',
            color:'red'
        } 
       jest.spyOn(categories, "findOne").mockResolvedValue(undefined);
       const mockAggregateError = new Error('Error in aggregation');
       jest.spyOn(categories.prototype, 'save').mockRejectedValue(mockAggregateError);

       verifyAuth.mockImplementation(()=>{return { flag:true,cause:"Authorized"}});

      await createCategory(mockReq, mockRes);

        expect(mockRes.status).toHaveBeenCalledWith(400);
        expect(mockRes.json).toHaveBeenCalledWith({ error: mockAggregateError.message });



       });
       
      

       


       
  
        




       
      // expect(categories.findOne).toHaveBeenCalled();
     //  expect(categories.prototype.save).toHaveBeenCalled();
       //expect(mockRes.status).toHaveBeenCalledWith(200);
      // expect(mockRes.json).toHaveBeenCalledWith({ data: retrievedResponse, refreshedTokenMessage: mockRes.locals.refreshedTokenMessage })
       
       
   

    test('Category already exists', async () => {
       
      const mockReq = {
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,    
          body :{
              type: 'category1',
              color:'red'
          }}
      const mockRes = {
          status : jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals :{
              refreshedTokenMessage: undefined
          }
      }    
      const retrievedResponse = {
          type: 'category1',
          color:'red'
      } 
     jest.spyOn(categories, "findOne").mockResolvedValue(retrievedResponse);

     verifyAuth.mockImplementation(()=> { return { flag:true,cause:"Authorized"} });

     await createCategory(mockReq, mockRes);
     expect(mockRes.json).toHaveBeenCalledWith({error:"a category with this type already exists"});
     expect(categories.findOne).toHaveBeenCalled();
     expect(categories.prototype.save).not.toHaveBeenCalled();
     
     
  });


    test("Missing attribute in request", async () => {
             
        const mockReq = {
            cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,    
            body :{
                type: 'category1',
            }}
            const mockRes = {
                status : jest.fn().mockReturnThis(),
                json: jest.fn(),
                locals :{
                    refreshedTokenMessage: undefined
                }
             } 


             verifyAuth.mockImplementation(()=>{return { flag:true,cause:"Authorized"}});

             await createCategory(mockReq, mockRes);

             expect(mockRes.status).toHaveBeenCalledWith(400);
             expect(mockRes.json).toHaveBeenCalledWith({error:"an attribute is missing"});
             


 });

 test("Empty field in request", async () => {
             
    const mockReq = {
        cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,    
        body :{
            type: ' ',
            color: ' '
        }}
        const mockRes = {
            status : jest.fn().mockReturnThis(),
            json: jest.fn(),
            locals :{
                refreshedTokenMessage: undefined
            }
         } 


         verifyAuth.mockImplementation(()=>{return { flag:true,cause:"Authorized"}});

         await createCategory(mockReq, mockRes);

         expect(mockRes.status).toHaveBeenCalledWith(400);
         expect(mockRes.json).toHaveBeenCalledWith({error:"an attribute is missing"});
         


});


test("User not authenticated", async () => {

    const mockReq = {
        cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,    
        body :{
            type: 'category1',
            color: 'red'
        }}
        const mockRes = {
            status : jest.fn().mockReturnThis(),
            json: jest.fn(),
            locals :{
                refreshedTokenMessage: undefined
            }
         } 

         verifyAuth.mockImplementation(()=>{return { flag:false,cause:"User doesn't have Admin privileges"}});

         await createCategory(mockReq, mockRes);

         expect(mockRes.status).toHaveBeenCalledWith(401);
         expect(mockRes.json).toHaveBeenCalledWith({error:"User doesn't have Admin privileges"});


});


});

describe("updateCategory", () => { 
    beforeEach(async () =>{
        categories.find.mockClear();
        categories.prototype.save.mockClear();
        transactions.find.mockClear();
        transactions.deleteOne.mockClear();
        transactions.aggregate.mockClear();
        transactions.prototype.save.mockClear();
    
       })
    
       afterEach(async() => {
        jest.clearAllMocks();
      });

      test("Generic Error", async () => {

        const mockReq = {
            cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,    
            params:{type:"category0"},
            body :{
                type: 'category1',
                color: 'red'
            }}
            const mockRes = {
                status : jest.fn().mockReturnThis(),
                json: jest.fn(),
                locals :{
                    refreshedTokenMessage: undefined
                }
             } 
    
             const mockError =  new Error("Generic error");
             verifyAuth.mockImplementation(()=> { throw mockError});    
             await updateCategory(mockReq, mockRes);
    
             expect(mockRes.json).toHaveBeenCalledWith({error:mockError.message});
            expect(mockRes.status).toHaveBeenCalledWith(400);    
    
    });


    test("User not authenticated", async () => {

        const mockReq = {
            cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,    
            params:{type:"category0"},
            body :{
                type: 'category1',
                color: 'red'
            }}
            const mockRes = {
                status : jest.fn().mockReturnThis(),
                json: jest.fn(),
                locals :{
                    refreshedTokenMessage: undefined
                }
             } 
    
             verifyAuth.mockImplementation(()=>{return { flag:false,cause:"User doesn't have Admin privileges"}});
    
             await updateCategory(mockReq, mockRes);
    
             expect(mockRes.status).toHaveBeenCalledWith(401);
             expect(mockRes.json).toHaveBeenCalledWith({error:"User doesn't have Admin privileges"});
    
    
    });


    test("Missing attribute in request", async () => {
             
        const mockReq = {
            params: {type:"category0"},
            cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,    
            body :{
                type: 'category1',
            }}
            const mockRes = {
                status : jest.fn().mockReturnThis(),
                json: jest.fn(),
                locals :{
                    refreshedTokenMessage: undefined
                }
             } 


             verifyAuth.mockImplementation(()=>{return { flag:true,cause:"Authorized"}});

             await updateCategory(mockReq, mockRes);

             expect(mockRes.status).toHaveBeenCalledWith(400);
             expect(mockRes.json).toHaveBeenCalledWith({error:"an attribute is missing"});
             


 });

 test("Empty field in request", async () => {
             
    const mockReq = {
        params:{type: 'category0'},
        cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,    
        body :{
            type: ' ',
            color: ' '
        }}
        const mockRes = {
            status : jest.fn().mockReturnThis(),
            json: jest.fn(),
            locals :{
                refreshedTokenMessage: undefined
            }
         } 


         verifyAuth.mockImplementation(()=>{return { flag:true,cause:"Authorized"}});

         await updateCategory(mockReq, mockRes);

         expect(mockRes.status).toHaveBeenCalledWith(400);
         expect(mockRes.json).toHaveBeenCalledWith({error:"an attribute is missing"});
         


});

test("Old category doesn't exist in database", async () => {
    const mockReq = {
        cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,    
        params:{type:"category0"},
        body :{
            type: 'category1',
            color: 'red'
        }}
        const mockRes = {
            status : jest.fn().mockReturnThis(),
            json: jest.fn(),
            locals :{
                refreshedTokenMessage: undefined
            }
         } 

         verifyAuth.mockImplementation(()=>{return { flag:true,cause:"Authorized"}});
         jest.spyOn(categories, "findOne").mockResolvedValue(undefined);

         await updateCategory(mockReq,mockRes);
         expect(categories.findOne).toHaveBeenCalled();
       

         expect(mockRes.status).toHaveBeenCalledWith(400);
         expect(mockRes.json).toHaveBeenCalledWith({error:"the category to modify does not exist"});



});

test("The new category is already in database ", async () => {
  const mockReq = {
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,    
      params:{type:"category0"},
      body :{
          type: 'category1',
          color: 'red'
      }}
      const mockRes = {
          status : jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals :{
              refreshedTokenMessage: undefined
          }
       } 

       verifyAuth.mockImplementation(()=>{return { flag:true,cause:"Authorized"}});
       jest.spyOn(categories, "findOne").mockResolvedValueOnce({type:"category0",color:"blue"});
       jest.spyOn(categories, "findOne").mockResolvedValueOnce({type:"category1",color:"pin"});

       await updateCategory(mockReq,mockRes);
       expect(categories.findOne).toHaveBeenCalled();
     

       expect(mockRes.status).toHaveBeenCalledWith(400);
       expect(mockRes.json).toHaveBeenCalledWith({error:"a category with the new desired type already exists"});



});


test("New category has not been saved properly", async () => {
    const mockReq = {
        cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,    
        params:{type:"category0"},
        body :{
            type: 'category1',
            color: 'red'
        }}
        const mockRes = {
            status : jest.fn().mockReturnThis(),
            json: jest.fn(),
            locals :{
                refreshedTokenMessage: undefined
            }
         } 

         const retrieveObjects = [
            {type: "category0", color: 'blue'},
            
            {type: "category1", color:"red"}

         ];

         verifyAuth.mockImplementation(()=>{return { flag:true,cause:"Authorized"}});
         jest.spyOn(categories, "findOne").mockResolvedValueOnce(retrieveObjects[0]);
         jest.spyOn(categories, "findOne").mockResolvedValueOnce(undefined);
         jest.spyOn(categories, "findOneAndUpdate").mockResolvedValueOnce(undefined);
         await updateCategory(mockReq,mockRes);
         expect(categories.findOne).toHaveBeenCalled();
         expect(categories.findOneAndUpdate).toHaveBeenCalled();

         expect(mockRes.json).toHaveBeenCalledWith({error:"Category not found"});
         expect(mockRes.status).toHaveBeenCalledWith(400);



});

test("Category updated with oldType = newType", async () => {
    const mockReq = {
        cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,    
        params:{type:"category0"},
        body :{
            type: 'category1',
            color: 'red'
        }}
        const mockRes = {
            status : jest.fn().mockReturnThis(),
            json: jest.fn(),
            locals :{
                refreshedTokenMessage: undefined
            }
         } 

         const retrievedObjects = [
            {type: "category0", color: 'blue'},
            
            {type: "category1", color:"red"},

            { modifiedCount:3  }

         ];

         verifyAuth.mockImplementation(()=>{return { flag:true,cause:"Authorized"}});
         jest.spyOn(categories, "findOne").mockResolvedValueOnce(retrievedObjects[0]);
         jest.spyOn(categories, "findOne").mockResolvedValueOnce(undefined);
         jest.spyOn(categories, "findOneAndUpdate").mockResolvedValueOnce(retrievedObjects[1]);
         jest.spyOn(transactions, "updateMany").mockResolvedValueOnce(retrievedObjects[2]);
         await updateCategory(mockReq,mockRes);
         
         expect(categories.findOne).toHaveBeenCalled();
         expect(categories.findOneAndUpdate).toHaveBeenCalled();
         expect(transactions.updateMany).toHaveBeenCalled();


         expect(mockRes.json).toHaveBeenCalledWith({data: {message:"Category edited successfully", count:retrievedObjects[2].modifiedCount, refreshedTokenMessage:  mockRes.locals.refreshedTokenMessage}});
         expect(mockRes.status).toHaveBeenCalledWith(200);



});

test("Category updated with oldType!=newType", async () => {
  const mockReq = {
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,    
      params:{type:"category0"},
      body :{
          type: 'category0',
          color: 'red'
      }}
      const mockRes = {
          status : jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals :{
              refreshedTokenMessage: undefined
          }
       } 

       const retrievedObjects = [
          {type: "category0", color: 'blue'},
          
         

          { modifiedCount:3  }

       ];

       verifyAuth.mockImplementation(()=>{return { flag:true,cause:"Authorized"}});
       jest.spyOn(categories, "findOne").mockResolvedValueOnce(retrievedObjects[0]);
       jest.spyOn(categories, "findOne").mockResolvedValueOnce(undefined);
       jest.spyOn(categories, "findOneAndUpdate").mockResolvedValueOnce(retrievedObjects[0]);
       jest.spyOn(transactions, "updateMany").mockResolvedValueOnce(retrievedObjects[1]);
       await updateCategory(mockReq,mockRes);
       
       expect(categories.findOne).toHaveBeenCalled();
       expect(categories.findOneAndUpdate).toHaveBeenCalled();
       expect(transactions.updateMany).toHaveBeenCalled();


       expect(mockRes.json).toHaveBeenCalledWith({data: {message:"Category edited successfully", count:retrievedObjects[1].modifiedCount, refreshedTokenMessage:  mockRes.locals.refreshedTokenMessage}});
       expect(mockRes.status).toHaveBeenCalledWith(200);



});












})


describe("getCategories", () => { 

    beforeEach(async () =>{
        categories.find.mockClear();
        categories.prototype.save.mockClear();
        transactions.find.mockClear();
        transactions.deleteOne.mockClear();
        transactions.aggregate.mockClear();
        transactions.prototype.save.mockClear();
        transactions.updateMany.mockClear();

    
       })
    
       afterEach(async() => {
        jest.clearAllMocks();
      })

      test("Admin Not authenticated", async () => {

        const mockReq = {
            cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,    
         
            }
            const mockRes = {
                status : jest.fn().mockReturnThis(),
                json: jest.fn(),
                locals :{
                    refreshedTokenMessage: undefined
                }
             } 
    

             verifyAuth.mockImplementation(()=>{return { flag:false,cause:"User doesn't have Admin privileges"}});
    
             await getCategories(mockReq, mockRes);


             expect(mockRes.status).toHaveBeenCalledWith(401);
             expect(mockRes.json).toHaveBeenCalledWith({error:"User doesn't have Admin privileges"});
    
    
    });



    test("Generic Error", async () => {

      const mockReq = {
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,    
       
          }
          const mockRes = {
              status : jest.fn().mockReturnThis(),
              json: jest.fn(),
              locals :{
                  refreshedTokenMessage: undefined
              }
           } 
  

           const mockError =  new Error("Generic error");
           verifyAuth.mockImplementation(()=> { throw mockError});      
           await getCategories(mockReq, mockRes);


           expect(mockRes.json).toHaveBeenCalledWith({error:mockError.message});
           expect(mockRes.status).toHaveBeenCalledWith(400);    
  
  
  });





    test("Categories retrieved", async()=>{
        const mockReq = {
            cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,    
         
            }
            const mockRes = {
                status : jest.fn().mockReturnThis(),
                json: jest.fn(),
                locals :{
                    refreshedTokenMessage: undefined
                }
             } 
             const  retrieveCategories = [
              {type:"category1", color: "red"},
              {type:"category2", color: "blue"},
              {type:"category3", color: "green"},
              {type:"category4", color: "pink"},

            ];
             verifyAuth.mockImplementation(()=>{return { flag:true,cause:"Authorized"}});
             jest.spyOn(categories,"find").mockResolvedValue(retrieveCategories);

             await getCategories(mockReq, mockRes);

             expect(mockRes.json).toHaveBeenCalledWith({data: retrieveCategories, refreshedTokenMessage: mockRes.locals.message});

             expect(mockRes.status).toHaveBeenCalledWith(200);


    });




    });


describe("createTransaction", () => { 
    beforeEach(async () =>{

      categories.find.mockClear();
        categories.findOne.mockClear();


        categories.prototype.save.mockClear();
        transactions.find.mockClear();
        transactions.deleteOne.mockClear();
        transactions.aggregate.mockClear();
        transactions.prototype.save.mockClear();
        transactions.updateMany.mockClear();
        User.find.mockClear(),
        User.findOne.mockClear()

    
       })
    
       afterEach(async() => {
        jest.clearAllMocks()
      });




  
   test("Transaction Created Successfully", async () => {
    const mockReq = {
        cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
      params: {
        username: 'testuser',
      },
      body: {
        username: 'testuser',
        amount: '100.00',
        type: 'expense',
      },
    };
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals:
      {
        message:undefined
      }
    };
    const retrievedResponse = {
      username: 'testuser',
      amount: '100.00',
      type: 'expense',
      date: expect.any(Date),
    };
   
    const existingCategoryMock = jest.spyOn(categories, 'find').mockResolvedValue([{ type: mockReq.body.type }]);
    const existingUserMock = jest.spyOn(User, 'find').mockResolvedValue([{ username: mockReq.body.username }]);
    transactions.prototype.save = jest
    .fn()
    .mockResolvedValue(retrievedResponse);
    
    verifyAuth.mockImplementation(() => ({
      flag: true,
      cause: 'Authorized',
    }));
  
    await createTransaction(mockReq, mockRes);
  
    expect(existingCategoryMock).toHaveBeenCalledWith({ type: mockReq.body.type });
    expect(existingUserMock).toHaveBeenCalledWith({ username: mockReq.body.username });
    expect(mockRes.json).toHaveBeenCalledWith({
      data: retrievedResponse,
      refreshedTokenMessage: mockRes.locals.message,
    });
  });
  test("Error in transactions.save", async () => {
    const mockReq = {
        cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
      params: {
        username: 'testuser',
      },
      body: {
        username: 'testuser',
        amount: '100.00',
        type: 'expense',
      },
    };
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals:
      {
        message:undefined
      }
    };
    const retrievedResponse = {
      username: 'testuser',
      amount: '100.00',
      type: 'expense',
      date: expect.any(Date),
    };
   
    const existingCategoryMock = jest.spyOn(categories, 'find').mockResolvedValue([{ type: mockReq.body.type }]);
    const existingUserMock = jest.spyOn(User, 'find').mockResolvedValue([{ username: mockReq.body.username }]);
    const mockError = new Error("Error in save");
    
    jest.spyOn(transactions.prototype, "save").mockRejectedValue(mockError);
    
    verifyAuth.mockImplementation(() => ({
      flag: true,
      cause: 'Authorized',
    }));
  
    await createTransaction(mockReq, mockRes);
  
    expect(existingCategoryMock).toHaveBeenCalledWith({ type: mockReq.body.type });
    expect(existingUserMock).toHaveBeenCalledWith({ username: mockReq.body.username });
    expect(mockRes.json).toHaveBeenCalledWith({
     error:mockError.message
    });
    expect(mockRes.status).toHaveBeenCalledWith(400);
  });
  





  test("Not Authorized to Access Another User's Info", async () => {
    const mockReq = {
        cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
      params: {
        username: 'testuser',
      },
      body: {
        username: 'testuser',
        amount: '100.00',
        type: 'expense',
      },
    };
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
  
    verifyAuth.mockImplementation(() => ({
      flag: false,
      cause: "You can't access the info of another user",
    }));

    jest.spyOn(User, "find").mockResolvedValue({username:"testuser"})
  
    await createTransaction(mockReq, mockRes);
    
    expect(mockRes.status).toHaveBeenCalledWith(401);
    expect(mockRes.json).toHaveBeenCalledWith({
      error: "You can't access the info of another user",
    });
  });

  test("Generic Error", async () => {
    const mockReq = {
        cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
      params: {
        username: 'testuser',
      },
      body: {
        username: 'testuser',
        amount: '100.00',
        type: 'expense',
      },
    };
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
  
    const mockError =  new Error("Generic error");
             verifyAuth.mockImplementation(()=> { throw mockError});    

    jest.spyOn(User, "find").mockResolvedValue({username:"testuser"})
  
    await createTransaction(mockReq, mockRes);
    
    expect(mockRes.json).toHaveBeenCalledWith({error:mockError.message});
    expect(mockRes.status).toHaveBeenCalledWith(400);    
  });


  test('Missing Attribute in Request', async () => {
    const mockReq = {
        cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
      params: {
        username: 'testuser',
      },
      body: {
        username: 'testuser',
        amount: '100.00',
      },
    };
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
  
    verifyAuth.mockImplementation(() => ({
      flag: true,
      cause: 'Authorized',
    }));
    
    jest.spyOn(User, "find").mockResolvedValue({username:"testuser"})
     
    await createTransaction(mockReq, mockRes);
    expect(User.find).toHaveBeenCalled();

    expect(mockRes.status).toHaveBeenCalledWith(400);
    expect(mockRes.json).toHaveBeenCalledWith({
      error: 'an attribute is missing',
    });
  });


  test('Empty Attribute in Request', async () => {
    const mockReq = {
        cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
      params: {
        username: 'testuser',
      },
      body: {
        username: ' ',
        amount: '100.00',
        type: 'expense',
      },
    };
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
  
    verifyAuth.mockImplementation(() => ({
      flag: true,
      cause: 'Authorized',
    }));
  

    jest.spyOn(User, "find").mockResolvedValue({username:"testuser"})

    await createTransaction(mockReq, mockRes);
    expect(User.find).toHaveBeenCalled();

    expect(mockRes.status).toHaveBeenCalledWith(400);
    expect(mockRes.json).toHaveBeenCalledWith({
      error: 'an attribute is empty',
    });
  });

  test('Non-existing Category', async () => {
    const mockReq = {
        cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
      params: {
        username: 'testuser',
      },
      body: {
        username: 'testuser',
        amount: '100.00',
        type: 'nonexisting',
      },
    };
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
    
    jest.spyOn(User, "find").mockResolvedValue({username:"testuser"})

    const existingCategoryMock = jest.spyOn(categories, 'find').mockResolvedValue([]);
    verifyAuth.mockImplementation(() => ({
      flag: true,
      cause: 'Authorized',
    }));
  
    await createTransaction(mockReq, mockRes);
    
    expect(User.find).toHaveBeenCalled();
    expect(existingCategoryMock).toHaveBeenCalledWith({ type: 'nonexisting' });
    expect(mockRes.status).toHaveBeenCalledWith(400);
    expect(mockRes.json).toHaveBeenCalledWith({
      error: 'the desired type does not identify an existing category',
    });
  });


  test("User in the params doesn't exists", async () => {
    const mockReq = {
        cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
      params: {
        username: 'nonexistinguser',
      },
      body: {
        username: 'nonexistinguser',
        amount: '100.00',
        type: 'expense',
      },
    };
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
  
    const existingUserMock = jest.spyOn(User, 'find').mockResolvedValue([]);
    verifyAuth.mockImplementation(() => ({
      flag: true,
      cause: 'Authorized',
    }));
  
    await createTransaction(mockReq, mockRes);
    expect(mockRes.json).toHaveBeenCalledWith({
      error: 'the desired username does not identify an existing user',
    });
    //expect(categories.find).toHaveBeenCalled();
    expect(existingUserMock).toHaveBeenCalledWith({ username: 'nonexistinguser' });
    expect(mockRes.status).toHaveBeenCalledWith(400);
    expect(mockRes.json).toHaveBeenCalledWith({
      error: 'the desired username does not identify an existing user',
    });
  });
  test("User in the body request doesn't exists", async () => {
    const mockReq = {
        cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
      params: {
        username: 'existinguser',
      },
      body: {
        username: 'nonexistinguser',
        amount: '100.00',
        type: 'expense',
      },
    };
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
  
   
   jest.spyOn(User, 'find').mockResolvedValueOnce({username:"existinguser"});
   //User.find.mockClear();
   jest.spyOn(User, 'find').mockResolvedValueOnce([]);
   jest.spyOn(categories, 'find').mockResolvedValue([{type:"expense", color:"red"}]);

    verifyAuth.mockImplementation(() => ({
      flag: true,
      cause: 'Authorized',
    }));
  
    await createTransaction(mockReq, mockRes);
    expect(mockRes.json).toHaveBeenCalledWith({
      error: 'the desired username does not identify an existing user',
    });
    //expect(categories.find).toHaveBeenCalled();
    expect(User.find).toHaveBeenNthCalledWith(1, { username: 'existinguser' });
    
    //expect(User.find).toHaveBeenNthCalledWith(2, { username: 'nonexistinguser' });

    expect(mockRes.status).toHaveBeenCalledWith(400);
   
  });

  test('Invalid Amount', async () => {
    const mockReq = {
        cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
      params: {
        username: 'testuser',
      },
      body: {
        username: 'testuser',
        amount: 'invalid',
        type: 'expense',
      },
    };
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
  
    const existingCategoryMock = jest.spyOn(categories, 'find').mockResolvedValue([{ type: 'existing' }]);
    const existingUserMock = jest.spyOn(User, 'find').mockResolvedValue([{ username: 'testuser' }]);
    verifyAuth.mockImplementation(() => ({
      flag: true,
      cause: 'Authorized',
    }));
  
    await createTransaction(mockReq, mockRes);
  
    expect(existingCategoryMock).toHaveBeenCalledWith({ type: 'expense' });
    expect(existingUserMock).toHaveBeenCalledWith({ username: 'testuser' });
    expect(mockRes.status).toHaveBeenCalledWith(400);
    expect(mockRes.json).toHaveBeenCalledWith({
      error: 'the amount is not parsable as a floating value number',
    });
  });

  test("Cannot Create Transaction for Another User", async () => {
    const mockReq = {
        cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
      params: {
        username: 'testuser',
      },
      body: {
        username: 'anotheruser',
        amount: '100.00',
        type: 'expense',
      },
    };
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
  
    const existingCategoryMock = jest.spyOn(categories, 'find').mockResolvedValue([{ type: 'expense' }]);
    const existingUserMock = jest.spyOn(User, 'find').mockResolvedValue([{ username: 'anotheruser' }]);
    verifyAuth.mockImplementation(() => ({
      flag: true,
      cause: 'Authorized',
    }));
  
    await createTransaction(mockReq, mockRes);
  
    expect(existingCategoryMock).toHaveBeenCalledWith({ type: 'expense' });
    expect(existingUserMock).toHaveBeenCalledWith({ username: 'anotheruser' });
    expect(mockRes.status).toHaveBeenCalledWith(400);
    expect(mockRes.json).toHaveBeenCalledWith({
      error: 'Could not create a transaction for another user',
    });
  });
  


  
  








  
})

describe("getAllTransactions", () => { 

    beforeEach(async () =>{
        categories.find.mockClear();
        categories.prototype.save.mockClear();
        transactions.find.mockClear();
        transactions.deleteOne.mockClear();
        transactions.aggregate.mockClear();
        transactions.prototype.save.mockClear();
        transactions.updateMany.mockClear();
        User.find.mockClear(),
        User.findOne.mockClear()

    
       })
    
       afterEach(async() => {
        jest.clearAllMocks();
      });


    test('Non-Amdin User', async () => {
        const mockReq = {
            cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`

        };
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
        };
      
        verifyAuth.mockImplementation(() => ({
          flag: false,
          cause: "User doesn't have Admin privileges",
        }));
      
        await getAllTransactions(mockReq, mockRes);
      
        expect(verifyAuth).toHaveBeenCalledWith(mockReq, mockRes, { authType: 'Admin' });
        expect(mockRes.status).toHaveBeenCalledWith(401);
        expect(mockRes.json).toHaveBeenCalledWith({ error: "User doesn't have Admin privileges" });
      });

      test('Generic Error', async () => {
        const mockReq = {
            cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`

        };
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
        };
      
        const mockError =  new Error("Generic error");
        verifyAuth.mockImplementation(()=> { throw mockError});    
      
        await getAllTransactions(mockReq, mockRes);
      
        expect(verifyAuth).toHaveBeenCalledWith(mockReq, mockRes, { authType: 'Admin' });
        expect(mockRes.json).toHaveBeenCalledWith({error:mockError.message});
        expect(mockRes.status).toHaveBeenCalledWith(400);    
      });



      test('Return All Transactions', async () => {
        const mockReq = {
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
        };
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: undefined,
          },
        };
      
        verifyAuth.mockImplementation(() => ({
          flag: true,
          cause: 'Authorized',
        }));
      
        const mockAggregateResult = [
          { username: 'user1', type: 'type1', amount: 100.0, date: '2023-06-01', categories_info: { color: 'red' } },
          { username: 'user2', type: 'type2', amount: 200.0, date: '2023-06-02', categories_info: { color: 'blue' } },
        ];
        transactions.aggregate.mockResolvedValue(mockAggregateResult);
      
        await getAllTransactions(mockReq, mockRes);
      
        expect(verifyAuth).toHaveBeenCalledWith(mockReq, mockRes, { authType: 'Admin' });
        expect(transactions.aggregate).toHaveBeenCalled();
        expect(mockRes.status).toHaveBeenCalledWith(200);
        expect(mockRes.json).toHaveBeenCalledWith({
          data: [
            { username: 'user1', type: 'type1', amount: 100.0, date: '2023-06-01', color: 'red' },
            { username: 'user2', type: 'type2', amount: 200.0, date: '2023-06-02', color: 'blue' },
          ],
          refreshedTokenMessage: mockRes.locals.message,
        });
     
    });


    test('Throw Error in transactions.aggregate', async () => {
        const mockReq = {
            cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
        };
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: undefined,
          },
        };
      
        const mockAggregateError = new Error('Error in aggregation');
       jest.spyOn (transactions, 'aggregate').mockRejectedValue(mockAggregateError);
        verifyAuth.mockImplementation(() => ({
          flag: true,
          cause: 'Authorized',
        }));
      
       
          await getAllTransactions(mockReq, mockRes);
        
          expect(mockRes.status).toHaveBeenCalledWith(400);
          expect(mockRes.json).toHaveBeenCalledWith({error:mockAggregateError.message});
          
      
      
        
      
      


    } ); 
  });  


describe("getTransactionsByUser", () => { 

    test('Admin Authentication Failure for Admin path', async () => {
        const mockReq = {
          params: {
            username: 'testuser',
          },
          url: '/transactions/users/',
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
        };
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: undefined,
          },
        };
      
        verifyAuth.mockImplementation(() => ({
          flag: false,
          cause: "User doesn't have Admin privileges",
        }));


        jest.spyOn(User, "findOne").mockResolvedValue({username:mockReq.params.username});
        
        await getTransactionsByUser(mockReq, mockRes);

        expect(mockReq.url.indexOf("/transactions/users/")).toBeGreaterThanOrEqual(0);

        expect(User.findOne).toHaveBeenCalled();
        expect(verifyAuth).toHaveBeenCalledWith(mockReq, mockRes, { authType: 'Admin' });
        expect(mockRes.status).toHaveBeenCalledWith(401);
        expect(mockRes.json).toHaveBeenCalledWith({ error: "User doesn't have Admin privileges" });
      });


      test('Generic Error', async () => {
        const mockReq = {
          params: {
            username: 'testuser',
          },
          url: '/transactions/users/',
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
        };
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: undefined,
          },
        };
      
        const mockError =  new Error("Generic error");
        verifyAuth.mockImplementation(()=> { throw mockError});    


        jest.spyOn(User, "findOne").mockResolvedValue({username:mockReq.params.username});
        
        await getTransactionsByUser(mockReq, mockRes);


        expect(mockRes.json).toHaveBeenCalledWith({error:mockError.message});
        expect(mockRes.status).toHaveBeenCalledWith(400);    
      });

      test("User does not exist for Admin path", async () => {
        const mockReq = {
          params: {
            username: "testuser",
          },
          url: "/transactions/users/",
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
        };
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: undefined,
          },
        };
      
        verifyAuth.mockImplementation(() => ({
          flag: true,
          cause: "Authorized",
        }));
      
        const existingUser = null;
        User.findOne.mockResolvedValue(existingUser);
      
        await getTransactionsByUser(mockReq, mockRes);
        expect(mockReq.url.indexOf("/transactions/users/")).toBeGreaterThanOrEqual(0);

        expect(User.findOne).toHaveBeenCalledWith({ username: mockReq.params.username });
        expect(mockRes.status).toHaveBeenCalledWith(400);
        expect(mockRes.json).toHaveBeenCalledWith({ error: "The user does not exist" });
      });


      test("Successful aggregation for Admin path", async () => {
        const mockReq = {
          params: {
            username: "testuser",
          },
          url: "/transactions/users/",
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
        };
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: undefined,
          },
        };
      
        verifyAuth.mockImplementation(() => ({
          flag: true,
          cause: "Authorized",
        }));
      
        const existingUser = { username: "testuser" };
        User.findOne.mockResolvedValue(existingUser);
      
        const mockAggregateResult = [
          {
            username: "testuser",
            type: "expense",
            amount: 100,
            date: new Date(),
            categories_info: { color: "red" },
          },
          {
            username: "testuser",
            type: "income",
            amount: 200,
            date: new Date(),
            categories_info: { color: "green" },
          },
        ];
        transactions.aggregate.mockResolvedValue(mockAggregateResult);
      
        await getTransactionsByUser(mockReq, mockRes);
        expect(mockReq.url.indexOf("/transactions/users/")).toBeGreaterThanOrEqual(0);

        expect(User.findOne).toHaveBeenCalledWith({ username: mockReq.params.username });
        expect(transactions.aggregate).toHaveBeenCalledWith([
          { $match: { username: mockReq.params.username } },
          {
            $lookup: {
              from: "categories",
              localField: "type",
              foreignField: "type",
              as: "categories_info",
            },
          },
          { $unwind: "$categories_info" },
        ]);
        expect(mockRes.status).toHaveBeenCalledWith(200);
        expect(mockRes.json).toHaveBeenCalledWith({
          data: mockAggregateResult.map((v) =>
            Object.assign({}, { username: v.username, type: v.type, amount: v.amount, date: v.date, color: v.categories_info.color })
          ),
          refreshedTokenMessage: mockRes.locals.message,
        });
      });


      test("Error during aggregation for Admin path", async () => {
        const mockReq = {
          params:{
            username:"testuser"
          },
          url: "/transactions/users/",
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
        };
        
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: undefined,
          },
        };
        const existingUser = { username: "testuser" };


        verifyAuth.mockImplementation(() => ({
            flag: true,
            cause: "Authorized",
          }));
        
        User.findOne.mockResolvedValue(existingUser);

        const mockAggregateError = new Error('Error in aggregation');
        jest.spyOn (transactions, 'aggregate').mockRejectedValue(mockAggregateError);
      
       
          await getTransactionsByUser(mockReq, mockRes);
       
          
        
        expect(mockReq.url.indexOf("/transactions/users/")).toBeGreaterThanOrEqual(0);
        expect(User.findOne).toHaveBeenCalledWith({ username: mockReq.params.username });

        expect(mockRes.status).toHaveBeenCalledWith(400);
        expect(mockRes.json).toHaveBeenCalledWith({error:"Error in aggregation"});
         
       
       
      
     
      });


    test("User Authentication failure for User path", async () => {
    const mockReq = {
      url: "/users/:username/transactions",
      params: {
        username: "testuser",
      },
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
    };
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        message: undefined,
      },
    };

    const mockAuthOptions = {
        authType: 'User',
        username: 'testuser2',
      };

    verifyAuth.mockImplementation((req, res, options) => {
        if (mockAuthOptions.authType === 'User' && mockAuthOptions.username === mockReq.params.username) {
          return {
            flag: true,
            cause: 'Authorized',
          };
        }
        return {
          flag: false,
          cause: "You can't access the info of another user",
        };
      });
      
      
      
    jest.spyOn(User,"findOne").mockResolvedValue({username: mockReq.params.username});
     await getTransactionsByUser(mockReq, mockRes);
     expect(User.findOne).toHaveBeenCalled;
    expect(transactions.aggregate).not.toHaveBeenCalled();
    expect(mockRes.status).toHaveBeenCalledWith(401);
    expect(mockRes.json).toHaveBeenCalledWith({ error:"You can't access the info of another user" });
  });
  
  test("User does not exist for User path", async () => {
    const mockReq = {
      params: {
        username: "testuser",
      },
      url: "/users/:username/transactions",
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
    };
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        message: undefined,
      },
    };
  
    const mockAuthOptions = {
        authType: 'User',
        username: 'testuser',
      };

    verifyAuth.mockImplementation((req, res, options) => {
        if (mockAuthOptions.authType === 'User' && mockAuthOptions.username === mockReq.params.username) {
          return {
            flag: true,
            cause: 'Authorized',
          };
        }
        return {
          flag: false,
          cause: "You can't access the info of another user",
        };
      });
  
    const existingUser = null;
    User.findOne.mockResolvedValue(existingUser);
  
    await getTransactionsByUser(mockReq, mockRes);
  
    expect(User.findOne).toHaveBeenCalledWith({ username: mockReq.params.username });
    expect(mockRes.status).toHaveBeenCalledWith(400);
    expect(mockRes.json).toHaveBeenCalledWith({ error: "The user does not exist" });
  });

  test("Successful aggregation for User path", async () => {
    const mockReq = {
      params: {
        username: "testuser",
      },
      url: "/users/:username/transactions",
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
    };
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        message: undefined,
      },
    };
  
    const mockAuthOptions = {
      authType: 'User',
      username: mockReq.params.username,
    };
  
    verifyAuth.mockImplementation((req, res, options) => {
      if (mockAuthOptions.authType === 'User' && mockAuthOptions.username === mockReq.params.username) {
        return {
          flag: true,
          cause: 'Authorized',
        };
      }
      return {
        flag: false,
        cause: "You can't access the info of another user",
      };
    });
  
    const existingUser = { username: mockReq.params.username };
    jest.spyOn(User,"findOne").mockResolvedValue(existingUser);
  
    const mockAggregationResult = [
      {
        username: "testuser",
        type: "expense",
        amount: 100,
        date: "2023-06-01",
        categories_info: { color: "#fcbe44" },
      },
      // Add more data as needed
    ];
    transactions.aggregate.mockResolvedValue(mockAggregationResult);
  
    await getTransactionsByUser(mockReq, mockRes);
    
    expect(User.findOne).toHaveBeenCalled();
    expect(mockRes.json).toHaveBeenCalledWith({
        data: expect.arrayContaining([
          {
            username: "testuser",
            type: "expense",
            amount: 100,
            date: "2023-06-01",
            color: "#fcbe44",
          },
          // Add more expected data as needed
        ]),
        refreshedTokenMessage: undefined,
      });
    expect(transactions.aggregate).toHaveBeenCalled();
    expect(mockRes.status).toHaveBeenCalledWith(200);
   
  });


  test("Error in transactions.aggregate for User path", async () => {
    const mockReq = {
        params: {
          username: "testuser",
        },
        url: "/users/:username/transactions",
        cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
      };
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        message: undefined,
      },
    };

    const mockAuthOptions = {
        authType: 'User',
        username: mockReq.params.username,
      };
    
      verifyAuth.mockImplementation((req, res, options) => {
        if (mockAuthOptions.authType === 'User' && mockAuthOptions.username === mockReq.params.username) {
          return {
            flag: true,
            cause: 'Authorized',
          };
        }
        return {
          flag: false,
          cause: "You can't access the info of another user",
        };
      });
    
      const existingUser = { username: mockReq.params.username };
      jest.spyOn(User,"findOne").mockResolvedValue(existingUser);

  
      const mockAggregateError = new Error('Error in aggregation');
      jest.spyOn (transactions, 'aggregate').mockRejectedValue(mockAggregateError);
    
      await getTransactionsByUser(mockReq, mockRes);
    
      expect(User.findOne).toHaveBeenCalled();
       expect(mockRes.status).toHaveBeenCalledWith(400);
       expect(mockRes.json).toHaveBeenCalledWith({error:mockAggregateError.message});
  });
});
  
  describe("getTransactionsByUserByCategory", () => { 
    beforeEach(async () =>{
        categories.find.mockClear();
        categories.findOne.mockClear();

        categories.prototype.save.mockClear();
        transactions.find.mockClear();
        transactions.deleteOne.mockClear();
        transactions.aggregate.mockClear();
        transactions.prototype.save.mockClear();
        transactions.updateMany.mockClear();
        User.find.mockClear(),
        User.findOne.mockClear()

    
       })
    
       afterEach(async() => {
        jest.clearAllMocks();
      });

      test('Admin Authentication Failure for Admin path', async () => {
        const mockReq = {
          params: {
            username: 'testuser',
            category: 'category1'
          },
          url: '/transactions/users/:username/category/:category',
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
        };
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: undefined,
          },
        };
      
        verifyAuth.mockImplementation(() => ({
          flag: false,
          cause: "User doesn't have Admin privileges",
        }));


        jest.spyOn(User, "findOne").mockResolvedValue({username:mockReq.params.username});
        jest.spyOn(categories, "findOne").mockResolvedValue({username:mockReq.params.category});

        await getTransactionsByUserByCategory(mockReq, mockRes);

        expect(mockReq.url.indexOf("/transactions/users/")).toBeGreaterThanOrEqual(0);

        expect(User.findOne).toHaveBeenCalled();
        expect(categories.findOne).toHaveBeenCalled();
        
        expect(mockRes.status).toHaveBeenCalledWith(401);
        expect(mockRes.json).toHaveBeenCalledWith({ error: "User doesn't have Admin privileges" });
      });

      test('Generic Error', async () => {
        const mockReq = {
          params: {
            username: 'testuser',
            category: 'category1'
          },
          url: '/transactions/users/:username/category/:category',
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
        };
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: undefined,
          },
        };
      
        verifyAuth.mockImplementation(() => {
         throw new Error("Generic Error")
        })


        jest.spyOn(User, "findOne").mockResolvedValue({username:mockReq.params.username});
        jest.spyOn(categories, "findOne").mockResolvedValue({username:mockReq.params.category});

        await getTransactionsByUserByCategory(mockReq, mockRes);

        expect(mockReq.url.indexOf("/transactions/users/")).toBeGreaterThanOrEqual(0);

        expect(User.findOne).toHaveBeenCalled();
        expect(categories.findOne).toHaveBeenCalled();
        
        expect(mockRes.status).toHaveBeenCalledWith(400);
        expect(mockRes.json).toHaveBeenCalledWith({ error: "Generic Error" });
      });


    


test('User does not exist for Admin path', async () => {
    const mockReq = {
      params: {
        username: 'testuser',
        category: 'category1'
      },
      url: '/transactions/users/:username/category/:category',
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
    };
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        message: undefined,
      },
    };
  
    verifyAuth.mockImplementation(() => ({
      flag: true,
      cause: 'Authorized',
    }));
  
    const existingUser = null;
    jest.spyOn(User, 'findOne').mockResolvedValue(existingUser);
    jest.spyOn(categories, 'findOne').mockResolvedValue({ type: mockReq.params.category });
  
    await getTransactionsByUserByCategory(mockReq, mockRes);
    
    expect(mockReq.url.indexOf("/transactions/users/")).toBeGreaterThanOrEqual(0);
    expect(User.findOne).toHaveBeenCalled();
    expect(categories.findOne).toHaveBeenCalled();

    expect(mockRes.status).toHaveBeenCalledWith(400);
    expect(mockRes.json).toHaveBeenCalledWith({ error: 'The user does not exist' });
  });


  test("Category does not exist for Admin path", async () => {
    const mockReq = {
      params: {
        username: "testuser",
        category: "nonexistentcategory",
      },
      url: "/transactions/users/:username/category/:category",
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
    };
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        message: undefined,
      },
    };
  
    verifyAuth.mockImplementation(() => ({
      flag: true,
      cause: "Authorized",
    }));
  
    jest.spyOn(User, "findOne").mockResolvedValue({ username: mockReq.params.username });
    jest.spyOn(categories, "findOne").mockResolvedValue(null);
  
    await getTransactionsByUserByCategory(mockReq, mockRes);
  
    expect(User.findOne).toHaveBeenCalledWith({ username: mockReq.params.username });
    expect(categories.findOne).toHaveBeenCalledWith({ type: mockReq.params.category });
    expect(mockReq.url.indexOf("/transactions/users/")).toBeGreaterThanOrEqual(0);
    expect(mockRes.status).toHaveBeenCalledWith(400);
    expect(mockRes.json).toHaveBeenCalledWith({ error: "The category does not exist" });
  });

  test("Successful aggregation for Admin path", async () => {
    const mockReq = {
      params: {
        username: "testuser",
        category: "category1",
      },
      url: "/transactions/users/:username/category/:category",
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
    };
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        message: undefined,
      },
    };
  
    verifyAuth.mockImplementation(() => ({
      flag: true,
      cause: "Authorized",
    }));
  
    jest.spyOn(User, "findOne").mockResolvedValue({ username: mockReq.params.username });
    jest.spyOn(categories, "findOne").mockResolvedValue({ type: mockReq.params.category });
  
    const mockAggregateResult = [
      {
        username: "testuser",
        type: "category1",
        amount: 100.0,
        date: new Date(),
        categories_info: { color: "blue" },
      },
    ];
    transactions.aggregate.mockResolvedValue(mockAggregateResult);
  
    await getTransactionsByUserByCategory(mockReq, mockRes);
  
    expect(User.findOne).toHaveBeenCalledWith({ username: mockReq.params.username });
    expect(categories.findOne).toHaveBeenCalledWith({ type: mockReq.params.category });
    expect(mockReq.url.indexOf("/transactions/users/")).toBeGreaterThanOrEqual(0);
    expect(transactions.aggregate).toHaveBeenCalled();
    expect(mockRes.status).toHaveBeenCalledWith(200);
    expect(mockRes.json).toHaveBeenCalledWith({
      data: [
        {
          username: "testuser",
          type: "category1",
          amount: 100.0,
          date: expect.any(Date),
          color: "blue",
        },
      ],
      refreshedTokenMessage: mockRes.locals.message,
    });
  });


  test("Error in transactions.aggregate for Admin path", async () => {
    const mockReq = {
      params: {
        username: "testuser",
        category: "category1",
      },
      url: "/transactions/users/:username/category/:category",
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
    };
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        message: undefined,
      },
    };
  
    verifyAuth.mockImplementation(() => ({
      flag: true,
      cause: "Authorized",
    }));
  
    jest.spyOn(User, "findOne").mockResolvedValue({ username: mockReq.params.username });
    jest.spyOn(categories, "findOne").mockResolvedValue({ type: mockReq.params.category });
  
    const mockAggregateError = new Error('Error in aggregation');
    jest.spyOn (transactions, 'aggregate').mockRejectedValue(mockAggregateError);
  
   
      await getTransactionsByUserByCategory(mockReq, mockRes);
  
      expect(User.findOne).toHaveBeenCalledWith({ username: mockReq.params.username });
      expect(categories.findOne).toHaveBeenCalledWith({ type: mockReq.params.category });
      expect(mockReq.url.indexOf("/transactions/users/")).toBeGreaterThanOrEqual(0);
      expect(mockRes.status).toHaveBeenCalledWith(400);
      expect(mockRes.json).toHaveBeenCalledWith({error:mockAggregateError.message});
    
  });
  


  test('User Authentication Failure for User path', async () => {
    const mockReq = {
      params: {
        username: 'testuser',
        category: 'category1'
      },
      url: '/users/:username/transactions/category/:category',
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
    };
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        message: undefined,
      },
    };
  
    verifyAuth.mockImplementation(() => ({
      flag: false,
      cause: "You can't access the info of another user",
    }));


    jest.spyOn(User, "findOne").mockResolvedValue({username:mockReq.params.username});
    jest.spyOn(categories, "findOne").mockResolvedValue({username:mockReq.params.category});

    await getTransactionsByUserByCategory(mockReq, mockRes);

    expect(mockReq.url.indexOf("/transactions/users/")).toBeLessThan(0);

    expect(User.findOne).toHaveBeenCalled();
    expect(categories.findOne).toHaveBeenCalled();
    
    expect(mockRes.status).toHaveBeenCalledWith(401);
    expect(mockRes.json).toHaveBeenCalledWith({ error: "You can't access the info of another user" });
  });

  test('User does not exist for User path', async () => {
    const mockReq = {
      params: {
        username: 'testuser',
        category: 'category1'
      },
      url: '/users/:username/transactions/category/:category',
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
    };
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        message: undefined,
      },
    };
  
    verifyAuth.mockImplementation(() => ({
      flag: true,
      cause: 'Authorized',
    }));
  
    const existingUser = null;
    jest.spyOn(User, 'findOne').mockResolvedValue(existingUser);
    jest.spyOn(categories, 'findOne').mockResolvedValue({ type: mockReq.params.category });
  
    await getTransactionsByUserByCategory(mockReq, mockRes);
    
    expect(mockReq.url.indexOf("/transactions/users/")).toBeLessThan(0);
    expect(User.findOne).toHaveBeenCalled();
    expect(categories.findOne).toHaveBeenCalled();

    expect(mockRes.status).toHaveBeenCalledWith(400);
    expect(mockRes.json).toHaveBeenCalledWith({ error: 'The user does not exist' });
  });


  test("Category does not exist for User path", async () => {
    const mockReq = {
      params: {
        username: "testuser",
        category: "nonexistentcategory",
      },
      url: "/users/:username/transactions/category/:category",
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
    };
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        message: undefined,
      },
    };
  
    verifyAuth.mockImplementation(() => ({
      flag: true,
      cause: "Authorized",
    }));
  
    jest.spyOn(User, "findOne").mockResolvedValue({ username: mockReq.params.username });
    jest.spyOn(categories, "findOne").mockResolvedValue(null);
  
    await getTransactionsByUserByCategory(mockReq, mockRes);
  
    expect(User.findOne).toHaveBeenCalledWith({ username: mockReq.params.username });
    expect(categories.findOne).toHaveBeenCalledWith({ type: mockReq.params.category });
    expect(mockReq.url.indexOf("/transactions/users/")).toBeLessThan(0);
    expect(mockRes.status).toHaveBeenCalledWith(400);
    expect(mockRes.json).toHaveBeenCalledWith({ error: "The category does not exist" });
  });

  test("Successful aggregation for User path", async () => {
    const mockReq = {
      params: {
        username: "testuser",
        category: "category1",
      },
      url: "/users/:username/transactions/category/:category",
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
    };
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        message: undefined,
      },
    };
  
    verifyAuth.mockImplementation(() => ({
      flag: true,
      cause: "Authorized",
    }));
  
    jest.spyOn(User, "findOne").mockResolvedValue({ username: mockReq.params.username });
    jest.spyOn(categories, "findOne").mockResolvedValue({ type: mockReq.params.category });
  
    const mockAggregateResult = [
      {
        username: "testuser",
        type: "category1",
        amount: 100.0,
        date: new Date(),
        categories_info: { color: "blue" },
      },
    ];
    transactions.aggregate.mockResolvedValue(mockAggregateResult);
  
    await getTransactionsByUserByCategory(mockReq, mockRes);
  
    expect(User.findOne).toHaveBeenCalledWith({ username: mockReq.params.username });
    expect(categories.findOne).toHaveBeenCalledWith({ type: mockReq.params.category });
    expect(mockReq.url.indexOf("/transactions/users/")).toBeLessThan(0);
    expect(transactions.aggregate).toHaveBeenCalled();
    expect(mockRes.status).toHaveBeenCalledWith(200);
    expect(mockRes.json).toHaveBeenCalledWith({
      data: [
        {
          username: "testuser",
          type: "category1",
          amount: 100.0,
          date: expect.any(Date),
          color: "blue",
        },
      ],
      refreshedTokenMessage: mockRes.locals.message,
    });
  });

  test("Error in transactions.aggregate for User path", async () => {
    const mockReq = {
      params: {
        username: "testuser",
        category: "category1",
      },
      url: "/users/:username/transactions/category/:category",
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
    };
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      locals: {
        message: undefined,
      },
    };
  
    verifyAuth.mockImplementation(() => ({
      flag: true,
      cause: "Authorized",
    }));
  
    jest.spyOn(User, "findOne").mockResolvedValue({ username: mockReq.params.username });
    jest.spyOn(categories, "findOne").mockResolvedValue({ type: mockReq.params.category });
  
    const mockAggregateError = new Error('Error in aggregation');
    jest.spyOn (transactions, 'aggregate').mockRejectedValue(mockAggregateError);
  
    
      await getTransactionsByUserByCategory(mockReq, mockRes);
   
      expect(User.findOne).toHaveBeenCalledWith({ username: mockReq.params.username });
      expect(categories.findOne).toHaveBeenCalledWith({ type: mockReq.params.category });
      expect(mockReq.url.indexOf("/transactions/users/")).toBeLessThan(0);
      expect(transactions.aggregate).toHaveBeenCalled();
      expect(mockRes.status).toHaveBeenCalledWith(400);
      expect(mockRes.json).toHaveBeenCalledWith({error:mockAggregateError.message});
    
  });
});
  



describe("getTransactionsByGroup", () => { 

    beforeEach(async () =>{
        jest.resetAllMocks();
        categories.find.mockClear();
        categories.findOne.mockClear();

        categories.prototype.save.mockClear();
        transactions.find.mockClear();
        transactions.deleteOne.mockClear();
        transactions.aggregate.mockClear();
        transactions.prototype.save.mockClear();
        transactions.updateMany.mockClear();
        User.find.mockClear(),
        User.findOne.mockClear()

    
       })
    
       afterEach(async() => {
        jest.clearAllMocks();
      });

      test('Admin Authentication Failure for Admin Auth', async () => {
        const mockReq = {
          params: {
           
            name: 'group1'
          },
          url: '/transactions/groups/:name',
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
        };
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: undefined,
          },
        };
      
        verifyAuth.mockImplementation(() => ({
          flag: false,
          cause: "User doesn't have Admin privileges",
        }));

        const group = {
            name: "group1",
            members: [
              { email: "user1@example.com", user: {} },
              { email: "user2@example.com", user: {} },
            ],
          };
          
          const users = 
            [
              "user1",
              "user2",
            ]
          
          
          
          const queryBuilder  ={
            exec : jest.fn(()=>queryBuilder),
            map :jest.fn(()=>users)
            }
        jest.spyOn(User, 'find').mockImplementation( jest.fn(()=>queryBuilder))
      
       jest.spyOn(Group, "findOne").mockResolvedValue(group);

        await getTransactionsByGroup(mockReq, mockRes);

        expect(mockReq.url.indexOf("/transactions/groups/")).toBeGreaterThanOrEqual(0);

        expect(Group.findOne).toHaveBeenCalled();
        
        expect(mockRes.json).toHaveBeenCalledWith({ error: "User doesn't have Admin privileges" });

        expect(mockRes.status).toHaveBeenCalledWith(401);
      });


      test('Generic Error', async () => {
        const mockReq = {
          params: {
           
            name: 'group1'
          },
          url: '/transactions/groups/:name',
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
        };
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: undefined,
          },
        };
      
        verifyAuth.mockImplementation(() => ({
          flag: false,
          cause: "User doesn't have Admin privileges",
        }));

        const group = {
            name: "group1",
            members: [
              { email: "user1@example.com", user: {} },
              { email: "user2@example.com", user: {} },
            ],
          };
          
          const users = 
            [
              "user1",
              "user2",
            ]
          
          
          
          const queryBuilder  ={
            exec : jest.fn(()=>queryBuilder),
            map :jest.fn(()=> {throw  new Error("Generic Error")})
            }
        jest.spyOn(User, 'find').mockImplementation( jest.fn(()=>queryBuilder))
      
       jest.spyOn(Group, "findOne").mockResolvedValue(group);

        await getTransactionsByGroup(mockReq, mockRes);

        expect(mockReq.url.indexOf("/transactions/groups/")).toBeGreaterThanOrEqual(0);

        expect(Group.findOne).toHaveBeenCalled();
        
        expect(mockRes.json).toHaveBeenCalledWith({ error: "Generic Error" });

        expect(mockRes.status).toHaveBeenCalledWith(400);
      });


      test("Group does not exist for Admin path", async () => {
        const mockReq = {
          params: {
            name: "group1",
          },
          url: "/transactions/groups/:name",
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
        };
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: undefined,
          },
        };
      
        verifyAuth.mockImplementation(() => ({
          flag: true,
          cause: "Authorized",
        }));
      
        jest.spyOn(Group, "findOne").mockResolvedValue(null);
      
        await getTransactionsByGroup(mockReq, mockRes);
      
        expect(Group.findOne).toHaveBeenCalledWith({ name: mockReq.params.name });
        expect(mockRes.status).toHaveBeenCalledWith(400);
        expect(mockRes.json).toHaveBeenCalledWith({ error: "The group does not exist" });
        expect(mockReq.url.indexOf("/transactions/groups/")).toBeGreaterThanOrEqual(0);
      });

      test("Successful aggregation for Admin path", async () => {
        const mockReq = {
          params: {
            name: "group1",
          },
          url: "/transactions/groups/:name",
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
        };
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: undefined,
          },
        };
      
        verifyAuth.mockImplementation(() => ({
          flag: true,
          cause: "Authorized",
        }));
      
        const group = {
          name: "group1",
          members: [
            { email: "user1@example.com", user: {} },
            { email: "user2@example.com", user:{} },
          ],
        };

        const users  =  
           [
             "user1",
             "user2"
             ] ;

             const queryBuilder  ={
              exec : jest.fn(()=>queryBuilder),
              map :jest.fn(()=>users)
              }
          jest.spyOn(User, 'find').mockImplementation( jest.fn(()=>queryBuilder))
        

      
        jest.spyOn(Group, "findOne").mockResolvedValue(group);
          
          
         const aggregateResult = [
          {
            username: "user1",
            type: "type1",
            amount: 100,
            date: new Date(),
            categories_info: { color: "red" },
          },
          {
            username: "user2",
            type: "type2",
            amount: 200,
            date: new Date(),
            categories_info: { color: "blue" },
          },
        ];
      
        
        transactions.aggregate.mockResolvedValue(aggregateResult);
      
        await getTransactionsByGroup(mockReq, mockRes);
        
        expect(mockReq.url.indexOf("/transactions/groups/")).toBeGreaterThanOrEqual(0);

        expect(mockRes.json).toHaveBeenCalledWith({
            data: [
              {
                username: "user1",
                type: "type1",
                amount: 100,
                date: expect.any(Date),
                color: "red",
              },
              {
                username: "user2",
                type: "type2",
                amount: 200,
                date: expect.any(Date),
                color: "blue",
              },
            ],
            refreshedTokenMessage: undefined,
          });
        expect(Group.findOne).toHaveBeenCalledWith({ name: mockReq.params.name });
        expect(User.find).toHaveBeenCalledWith({
          email: { $in: group.members.map((m) => m.email) },
        });


        expect(transactions.aggregate).toHaveBeenCalledWith([
          {
            $match: { username: { $in: ["user1", "user2"] } },
          },
          {
            $lookup: {
              from: "categories",
              localField: "type",
              foreignField: "type",
              as: "categories_info",
            },
          },
          {
            $unwind: "$categories_info",
          },
        ]);
        expect(mockRes.status).toHaveBeenCalledWith(200);
        expect(mockRes.json).toHaveBeenCalledWith({
          data: [
            {
              username: "user1",
              type: "type1",
              amount: 100,
              date: expect.any(Date),
              color: "red",
            },
            {
              username: "user2",
              type: "type2",
              amount: 200,
              date: expect.any(Date),
              color: "blue",
            },
          ],
          refreshedTokenMessage: undefined,
        });
      });

      test("Failure aggregation for Admin path", async () => {
        const mockReq = {
          params: {
            name: "group1",
          },
          url: "/transactions/groups/:name",
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
        };
      
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: undefined,
          },
        };
        
        verifyAuth.mockImplementation(() => ({
          flag: true,
          cause: "Authorized",
        }));
      
        const group = {
          name: "group1",
          members: [
            { email: "user1@example.com", user: {} },
            { email: "user2@example.com", user:{} },
          ],
        };
      
        const groupUsers = ["user1", "user2"];
        const queryBuilder  ={
          exec : jest.fn(()=>queryBuilder),
          map :jest.fn(()=>groupUsers)
          }
      jest.spyOn(User, 'find').mockImplementation( jest.fn(()=>queryBuilder))
      
        jest.spyOn(Group, "findOne").mockResolvedValue(group);
       
        // Mocking the aggregate function to throw an error
        const mockAggregateError = new Error('Error in aggregation');
       jest.spyOn (transactions, 'aggregate').mockRejectedValue(mockAggregateError);
        
       
          await getTransactionsByGroup(mockReq, mockRes);
       
          expect(mockRes.json).toHaveBeenCalledWith({error:mockAggregateError.message});

        
        expect(mockReq.url.indexOf("/transactions/groups/")).toBeGreaterThanOrEqual(0);

        expect(Group.findOne).toHaveBeenCalledWith({ name: mockReq.params.name });
        expect(User.find).toHaveBeenCalledWith({
          email: { $in: group.members.map((m) => m.email) },
        });
        
        expect(transactions.aggregate).toHaveBeenCalledWith([
          {
            $match: { username: { $in: ["user1", "user2"] } },
          },
          {
            $lookup: {
              from: "categories",
              localField: "type",
              foreignField: "type",
              as: "categories_info",
            },
          },
          {
            $unwind: "$categories_info",
          },
        ]);
      
        expect(mockRes.status).toHaveBeenCalledWith(400);
        expect(mockRes.json).toHaveBeenCalledWith({error:mockAggregateError.message});
      });
      

      test('Group Authentication Failure for Group path', async () => {
        const mockReq = {
          params: {
          name: 'group1'
          },
          url: '/groups/:name/transactions',
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
        };
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: undefined,
          },
        };
        const group = {
            name: "group1",
            members: [
              { email: "user1@example.com", user:{} },
              { email: "user2@example.com", user:{} },
            ],
          };

          const users = ["user1@example.com", "user2@example.com"]
          const queryBuilder  ={
            exec : jest.fn(()=>queryBuilder),
            map :jest.fn(()=>users)
            }
        jest.spyOn(User, 'find').mockImplementation( jest.fn(()=>queryBuilder))
        
          jest.spyOn(Group, "findOne").mockResolvedValue(group);
        verifyAuth.mockImplementation(() => ({
            flag: false,
            cause: "User is not in the group",
          }));
  

        await getTransactionsByGroup(mockReq, mockRes);

        expect(mockReq.url.indexOf("/transactions/groups/")).toBeLessThan(0);

        expect(Group.findOne).toHaveBeenCalled();
        
        expect(mockRes.json).toHaveBeenCalledWith({ error: "User is not in the group" });

        expect(mockRes.status).toHaveBeenCalledWith(401);
      });


      test("Group does not exist for Group path", async () => {
        const mockReq = {
          params: {
            name: "group1",
          },
          url: "/groups/:name/transactions",
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
        };
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: undefined,
          },
        };
      
        verifyAuth.mockImplementation(() => ({
          flag: false,
          cause: "User is not in the group",
        }));
      
        jest.spyOn(Group, "findOne").mockResolvedValue(null);
      
        await getTransactionsByGroup(mockReq, mockRes);
        
        expect(verifyAuth).not.toHaveBeenCalled();
        expect(Group.findOne).toHaveBeenCalledWith({ name: mockReq.params.name });
        expect(mockRes.status).toHaveBeenCalledWith(400);
        expect(mockRes.json).toHaveBeenCalledWith({ error: "The group does not exist" });
        expect(mockReq.url.indexOf("/transactions/groups/")).toBeLessThan(0);
      });


      test("Successful aggregation for Group path", async () => {
        const mockReq = {
          params: {
            name: "group1",
          },
          url: "/groups/:name/transactions",
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
        };
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: undefined,
          },
        };
      
        verifyAuth.mockImplementation(() => ({
          flag: true,
          cause: "Authorized",
        }));
      
        const group = {
          name: "group1",
          members: [
            { email: "user1@example.com", user: {} },
            { email: "user2@example.com", user:{} },
          ],
        };

        const users  =  
           [
             "user1",
             "user2"
             ] ;

             const queryBuilder  ={
              exec : jest.fn(()=>queryBuilder),
              map :jest.fn(()=>users)
              }
          jest.spyOn(User, 'find').mockImplementation( jest.fn(()=>queryBuilder))
        jest.spyOn(Group, "findOne").mockResolvedValue(group);
          
          const aggregateResult = [
          {
            username: "user1",
            type: "type1",
            amount: 100,
            date: new Date(),
            categories_info: { color: "red" },
          },
          {
            username: "user2",
            type: "type2",
            amount: 200,
            date: new Date(),
            categories_info: { color: "blue" },
          },
        ];
      
        transactions.aggregate.mockResolvedValue(aggregateResult);
        await getTransactionsByGroup(mockReq, mockRes);
        
        expect(mockRes.json).toHaveBeenCalledWith({
            data: [
              {
                username: "user1",
                type: "type1",
                amount: 100,
                date: expect.any(Date),
                color: "red",
              },
              {
                username: "user2",
                type: "type2",
                amount: 200,
                date: expect.any(Date),
                color: "blue",
              },
            ],
            refreshedTokenMessage: undefined,
          });
        expect(Group.findOne).toHaveBeenCalledWith({ name: mockReq.params.name });
        expect(User.find).toHaveBeenCalledWith({
          email: { $in: group.members.map((m) => m.email) },
        });
        expect(transactions.aggregate).toHaveBeenCalledWith([
          {
            $match: { username: { $in: ["user1", "user2"] } },
          },
          {
            $lookup: {
              from: "categories",
              localField: "type",
              foreignField: "type",
              as: "categories_info",
            },
          },
          {
            $unwind: "$categories_info",
          },
        ]);
        expect(mockReq.url.indexOf("/transactions/groups/")).toBeLessThan(0);

        expect(mockRes.status).toHaveBeenCalledWith(200);
        expect(mockRes.json).toHaveBeenCalledWith({
          data: [
            {
              username: "user1",
              type: "type1",
              amount: 100,
              date: expect.any(Date),
              color: "red",
            },
            {
              username: "user2",
              type: "type2",
              amount: 200,
              date: expect.any(Date),
              color: "blue",
            },
          ],
          refreshedTokenMessage: undefined,
        });
      });

    



      test("Failure aggregation for Group path", async () => {
        const mockReq = {
          params: {
            name: "group1",
          },
          url: "/groups/:name/transactions",
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
        };
      
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: undefined,
          },
        };
        
        verifyAuth.mockImplementation(() => ({
          flag: true,
          cause: "Authorized",
        }));
      
        const group = {
          name: "group1",
          members: [
            { email: "user1@example.com", user:{} },
            { email: "user2@example.com", user: {} },
          ],
        };
      
        const groupUsers = ["user1", "user2"];
        const queryBuilder  ={
          exec : jest.fn(()=>queryBuilder),
          map :jest.fn(()=>groupUsers)
          }
      jest.spyOn(User, 'find').mockImplementation( jest.fn(()=>queryBuilder))
      
        jest.spyOn(Group, "findOne").mockResolvedValue(group);
       
        // Mocking the aggregate function to throw an error
        const mockAggregateError = new Error('Error in aggregation');
        jest.spyOn (transactions, 'aggregate').mockRejectedValue(mockAggregateError);
        
       
          await getTransactionsByGroup(mockReq, mockRes);
        
          
        
        expect(mockReq.url.indexOf("/transactions/groups/")).toBeLessThan(0);

        expect(Group.findOne).toHaveBeenCalledWith({ name: mockReq.params.name });
        expect(User.find).toHaveBeenCalledWith({
          email: { $in: group.members.map((m) => m.email) },
        });
        
        expect(transactions.aggregate).toHaveBeenCalledWith([
          {
            $match: { username: { $in: ["user1", "user2"] } },
          },
          {
            $lookup: {
              from: "categories",
              localField: "type",
              foreignField: "type",
              as: "categories_info",
            },
          },
          {
            $unwind: "$categories_info",
          },
        ]);
        
       expect(mockRes.status).toHaveBeenCalledWith(400);
       expect(mockRes.json).toHaveBeenCalledWith({error:mockAggregateError.message});
      });

    });
      
describe("getTransactionsByGroupByCategory", () => { 

    beforeEach(async () =>{
        categories.find.mockClear();
        categories.findOne.mockClear();

        categories.prototype.save.mockClear();
        transactions.find.mockClear();
        transactions.deleteOne.mockClear();
        transactions.aggregate.mockClear();
        transactions.prototype.save.mockClear();
        transactions.updateMany.mockClear();
        User.find.mockClear(),
        User.findOne.mockClear()

    
       })
    
       afterEach(async() => {
        jest.clearAllMocks();
      });
   


      test('Generic Error', async () => {
        const mockReq = {
          params: {
           
            name: 'group1',
            category: 'category'
          },
          url: '/transactions/groups/:name/category/:category',
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
        };
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: undefined,
          },
        };
      
        verifyAuth.mockImplementation(() => {
        throw new Error('Generic Error');
        });

        const group = {
            name: "group1",
            members: [
              { email: "user1@example.com", user: {} },
              { email: "user2@example.com", user:{} },
            ],
          };
        

        jest.spyOn(Group, "findOne").mockResolvedValue(group);
        jest.spyOn(categories, "findOne").mockResolvedValue({name:mockReq.params.name});
        
        await getTransactionsByGroupByCategory(mockReq, mockRes);

        expect(mockReq.url.indexOf("/transactions/groups/")).toBeGreaterThanOrEqual(0);

        expect(Group.findOne).toHaveBeenCalled();
        expect(categories.findOne).toHaveBeenCalled();
        
        expect(mockRes.json).toHaveBeenCalledWith({ error: "Generic Error" });

        expect(mockRes.status).toHaveBeenCalledWith(400);
      });


    test('Admin Authentication Failure for Admin path', async () => {
        const mockReq = {
          params: {
           
            name: 'group1',
            category: 'category'
          },
          url: '/transactions/groups/:name/category/:category',
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
        };
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: undefined,
          },
        };
      
        verifyAuth.mockImplementation(() => ({
          flag: false,
          cause: "User doesn't have Admin privileges",
        }));

        const group = {
            name: "group1",
            members: [
              { email: "user1@example.com", user: {} },
              { email: "user2@example.com", user:{} },
            ],
          };
        

        jest.spyOn(Group, "findOne").mockResolvedValue(group);
        jest.spyOn(categories, "findOne").mockResolvedValue({name:mockReq.params.name});
        
        await getTransactionsByGroupByCategory(mockReq, mockRes);

        expect(mockReq.url.indexOf("/transactions/groups/")).toBeGreaterThanOrEqual(0);

        expect(Group.findOne).toHaveBeenCalled();
        expect(categories.findOne).toHaveBeenCalled();
        
        expect(mockRes.json).toHaveBeenCalledWith({ error: "User doesn't have Admin privileges" });

        expect(mockRes.status).toHaveBeenCalledWith(401);
      });

    test('Group does not exist for Admin path', async () => {
        const mockReq = {
          params: {
            name: 'group1',
            category: 'category'
          },
          url: '/transactions/groups/:name/category/:category',
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
        };
    
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: undefined,
          },
        };
      
        verifyAuth.mockImplementation(() => ({
          flag: true,
          cause: "Authorized",
        }));
    
        jest.spyOn(Group, "findOne").mockResolvedValue(null); // Mock Group.findOne to return null, indicating that the group does not exist
        jest.spyOn(categories, "findOne").mockResolvedValue({name:mockReq.params.name});
        
        await getTransactionsByGroupByCategory(mockReq, mockRes);
    
        expect(mockReq.url.indexOf("/transactions/groups/")).toBeGreaterThanOrEqual(0);
    
        expect(Group.findOne).toHaveBeenCalled();
        expect(categories.findOne).toHaveBeenCalled();
        
        expect(mockRes.json).toHaveBeenCalledWith({ error: "The group does not exist" });
    
        expect(mockRes.status).toHaveBeenCalledWith(400);
    });

    test('Category does not exist for Admin path', async () => {
        const mockReq = {
          params: {
            name: 'group1',
            category: 'category'
          },
          url: '/transactions/groups/:name/category/:category',
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
        };
    
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: undefined,
          },
        };
    
        const group = {
          name: "group1",
          members: [
            { email: "user1@example.com", user: {} },
            { email: "user2@example.com", user:{}},
          ],
        };
      
        verifyAuth.mockImplementation(() => ({
          flag: true,
          cause: "Authorized",
        }));
    
        jest.spyOn(Group, "findOne").mockResolvedValue(group); 
        jest.spyOn(categories, "findOne").mockResolvedValue(null); // Mock categories.findOne to return null, indicating that the category does not exist
        
        await getTransactionsByGroupByCategory(mockReq, mockRes);
    
        expect(mockReq.url.indexOf("/transactions/groups/")).toBeGreaterThanOrEqual(0);
    
        expect(Group.findOne).toHaveBeenCalled();
        expect(categories.findOne).toHaveBeenCalled();
        
        expect(mockRes.json).toHaveBeenCalledWith({ error: "The category does not exist" });
    
        expect(mockRes.status).toHaveBeenCalledWith(400);
    });

   test('Aggregation succeeds for Admin path', async () => {
        const mockReq = {
          params: {
            name: 'group1',
            category: 'category1'
          },
          url: '/transactions/groups/:name/category/:category',
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
        };
    
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: 'Refreshed token message',
          },
        };
    
        const group = {
          name: "group1",
          members: [
            { email: "user1@example.com", user:{} },
            { email: "user2@example.com", user:{} },
          ],
        };
    
        const category = {
          type: "category1",
          color: "#ff0000"


}
    
        const mockAggregateResult = [
            {
              username: "testuser1",
              type: "category1",
              amount: 100.0,
              date: new Date(),
              categories_info: { color: "blue" },
            },
            {
              username: "testuser2",
              type: "category2",
              amount: 200.0,
              date: new Date(),
              categories_info: { color: "red" },
            },
          ];
          const groupUsers = ["user1", "user2"];
      
          verifyAuth.mockImplementation(() => ({
            flag: true,
            cause: "Authorized",
          }));

          const queryBuilder  ={
            exec : jest.fn(()=>queryBuilder),
            map :jest.fn(()=>groupUsers)
            }
        jest.spyOn(User, 'find').mockImplementation( jest.fn(()=>queryBuilder))
        
          jest.spyOn(Group, "findOne").mockResolvedValue(group);
      
          jest.spyOn(categories, "findOne").mockResolvedValue(category);
      
          // Mock the transactions.aggregate function
          jest.spyOn(transactions, 'aggregate').mockResolvedValue(mockAggregateResult);
          
          await getTransactionsByGroupByCategory(mockReq, mockRes);
          expect(mockReq.url.indexOf("/transactions/groups/")).toBeGreaterThanOrEqual(0);

          expect(Group.findOne).toHaveBeenCalled();
          expect(categories.findOne).toHaveBeenCalled();
          expect(User.find).toHaveBeenCalled();
          expect(transactions.aggregate).toHaveBeenCalled();
          
          expect(mockRes.json).toHaveBeenCalledWith({
              data: mockAggregateResult.map(v => Object.assign({}, { 
                  username: v.username,  
                  type: v.type, 
                  amount: v.amount,  
                  date: v.date, 
                  color: v.categories_info.color})),
              refreshedTokenMessage: mockRes.locals.message
          });
      
          expect(mockRes.status).toHaveBeenCalledWith(200);
      });
   
      test('Aggregation failed for Admin path', async () => {
        const mockReq = {
          params: {
            name: 'group1',
            category: 'category1'
          },
          url: '/transactions/groups/:name',
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
        };
    
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: 'Refreshed token message',
          },
        };
    
        const group = {
          name: "group1",
          members: [
            { email: "user1@example.com", user:{} },
            { email: "user2@example.com", user:{}},
          ],
        };
    
        const category = {
          type: "category1",
          color: "#ff0000"
        }
    
        const groupUsers = [
          { username: "user1" },
          { username: "user2" },
        ];
    
    
        verifyAuth.mockImplementation(() => ({
          flag: true,
          cause: "Authorized",
        }));
    
        jest.spyOn(Group, "findOne").mockResolvedValue(group);
        jest.spyOn(categories, "findOne").mockResolvedValue(category);
    
        const queryBuilder  ={
          exec : jest.fn(()=>queryBuilder),
          map :jest.fn(()=>groupUsers)
          }
      jest.spyOn(User, 'find').mockImplementation( jest.fn(()=>queryBuilder))
    
        // Mock the transactions.aggregate function to fail
        const mockAggregateError = new Error('Error in aggregation');
        jest.spyOn (transactions, 'aggregate').mockRejectedValue(mockAggregateError);
        
        
          await getTransactionsByGroupByCategory(mockReq, mockRes);
       
         
    
        expect(Group.findOne).toHaveBeenCalled();
        expect(categories.findOne).toHaveBeenCalled();
        expect(User.find).toHaveBeenCalled();
        expect(transactions.aggregate).toHaveBeenCalled();
    
        expect(mockReq.url.indexOf("/transactions/groups/")).toBeGreaterThanOrEqual(0);
        expect(mockRes.status).toHaveBeenCalledWith(400);
        expect(mockRes.json).toHaveBeenCalledWith({error:mockAggregateError.message});
    });
    
    test('Group Authentication Failure for group path', async () => {
        const mockReq = {
          params: {
           
            name: 'group1',
            category: 'category'
          },
          url: '/groups/:name/transactions/category/:category',
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
        };
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: undefined,
          },
        };
      
        verifyAuth.mockImplementation(() => ({
          flag: false,
          cause: "User is not in the group",
        }));

        const group = {
            name: "group1",
            members: [
              { email: "user1@example.com", user:{}},
              { email: "user2@example.com", user:{} },
            ],
          };
        

        jest.spyOn(Group, "findOne").mockResolvedValue(group);
        jest.spyOn(categories, "findOne").mockResolvedValue({name:mockReq.params.name});
        
        await getTransactionsByGroupByCategory(mockReq, mockRes);

        expect(mockReq.url.indexOf("/transactions/groups/")).toBeLessThan(0);

        expect(Group.findOne).toHaveBeenCalled();
        expect(categories.findOne).toHaveBeenCalled();
        
        expect(mockRes.json).toHaveBeenCalledWith({ error: "User is not in the group" });

        expect(mockRes.status).toHaveBeenCalledWith(401);
      });

      test('Group does not exist for Group path', async () => {
        const mockReq = {
          params: {
            name: 'group1',
            category: 'category'
          },
          url: '/groups/:name/transactions/category/:category',
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
        };
    
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: undefined,
          },
        };
      
        verifyAuth.mockImplementation(() => ({
          flag: false,
          cause: "User is not in the group",
        }));
    
        jest.spyOn(Group, "findOne").mockResolvedValue(null); // Mock Group.findOne to return null, indicating that the group does not exist
        jest.spyOn(categories, "findOne").mockResolvedValue({name:mockReq.params.name});
        
        await getTransactionsByGroupByCategory(mockReq, mockRes);
    
        expect(mockReq.url.indexOf("/transactions/groups/")).toBeLessThan(0);
    
        expect(Group.findOne).toHaveBeenCalled();
        expect(categories.findOne).toHaveBeenCalled();
        
        expect(mockRes.json).toHaveBeenCalledWith({ error: "The group does not exist" });
    
        expect(mockRes.status).toHaveBeenCalledWith(400);
    });

    test('Category does not exist for Group path', async () => {
        const mockReq = {
          params: {
            name: 'group1',
            category: 'category'
          },
          url: '/groups/:name/transactions/category/:category',
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
        };
    
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: undefined,
          },
        };
    
        const group = {
          name: "group1",
          members: [
            { email: "user1@example.com", user:{}},
            { email: "user2@example.com", user:{}},
          ],
        };
      
        verifyAuth.mockImplementation(() => ({
          flag: true,
          cause: "Authorized",
        }));
    
        jest.spyOn(Group, "findOne").mockResolvedValue(group); 
        jest.spyOn(categories, "findOne").mockResolvedValue(null); // Mock categories.findOne to return null, indicating that the category does not exist
        
        await getTransactionsByGroupByCategory(mockReq, mockRes);
    
        expect(mockReq.url.indexOf("/transactions/groups/")).toBeLessThan(0);
    
        expect(Group.findOne).toHaveBeenCalled();
        expect(categories.findOne).toHaveBeenCalled();
        
        expect(mockRes.json).toHaveBeenCalledWith({ error: "The category does not exist" });
    
        expect(mockRes.status).toHaveBeenCalledWith(400);
    });

    test('Aggregation succeeds for Group path', async () => {
        const mockReq = {
          params: {
            name: 'group1',
            category: 'category1'
          },
          url: '/groups/:name/transactions/category/:category',
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
        };
    
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: 'Refreshed token message',
          },
        };
    
        const group = {
          name: "group1",
          members: [
            { email: "user1@example.com", user:{} },
            { email: "user2@example.com", user:{} },
          ],
        };
    
        const category = {
          type: "category1",
          color: "#ff0000"
}
    
        const mockAggregateResult = [
            {
              username: "testuser1",
              type: "category1",
              amount: 100.0,
              date: new Date(),
              categories_info: { color: "blue" },
            },
            {
              username: "testuser2",
              type: "category2",
              amount: 200.0,
              date: new Date(),
              categories_info: { color: "red" },
            },
          ];
          const groupUsers = ["user1", "user2"];
      
          verifyAuth.mockImplementation(() => ({
            flag: true,
            cause: "Authorized",
          }));

          const queryBuilder  ={
            exec : jest.fn(()=>queryBuilder),
            map :jest.fn(()=>groupUsers)
            }
        jest.spyOn(User, 'find').mockImplementation( jest.fn(()=>queryBuilder))
        
          jest.spyOn(Group, "findOne").mockResolvedValue(group);
      
          jest.spyOn(categories, "findOne").mockResolvedValue(category);
      
          // Mock the transactions.aggregate function
          jest.spyOn(transactions, 'aggregate').mockResolvedValue(mockAggregateResult);
          
          await getTransactionsByGroupByCategory(mockReq, mockRes);
          expect(mockReq.url.indexOf("/transactions/groups/")).toBeLessThan(0);

          expect(Group.findOne).toHaveBeenCalled();
          expect(categories.findOne).toHaveBeenCalled();
          expect(User.find).toHaveBeenCalled();
          expect(transactions.aggregate).toHaveBeenCalled();
          
          expect(mockRes.json).toHaveBeenCalledWith({
              data: mockAggregateResult.map(v => Object.assign({}, { 
                  username: v.username,  
                  type: v.type, 
                  amount: v.amount,  
                  date: v.date, 
                  color: v.categories_info.color})),
              refreshedTokenMessage: mockRes.locals.message
          });
      
          expect(mockRes.status).toHaveBeenCalledWith(200);
      });

      test('Aggregation failed for Group path', async () => {
        const mockReq = {
          params: {
            name: 'group1',
            category: 'category1'
          },
          url: '/groups/:name/transactions/category/:category',
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,
        };
    
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: 'Refreshed token message',
          },
        };
    
        const group = {
          name: "group1",
          members: [
            { email: "user1@example.com", user:{}},
            { email: "user2@example.com", user:{}},
          ],
        };
    
        const category = {
          type: "category1",
          color: "#ff0000"
        }
    
        const groupUsers = [
          { username: "user1" },
          { username: "user2" },
        ];
    
    
        verifyAuth.mockImplementation(() => ({
          flag: true,
          cause: "Authorized",
        }));
    
        jest.spyOn(Group, "findOne").mockResolvedValue(group);
        jest.spyOn(categories, "findOne").mockResolvedValue(category);
    
        const queryBuilder  ={
            exec : jest.fn(()=>queryBuilder),
            map :jest.fn(()=>groupUsers)
            }
        jest.spyOn(User, 'find').mockImplementation( jest.fn(()=>queryBuilder))
    
    
        // Mock the transactions.aggregate function to fail
        const mockAggregateError = new Error('Error in aggregation');
        jest.spyOn (transactions, 'aggregate').mockRejectedValue(mockAggregateError);  
        
        
        
          await getTransactionsByGroupByCategory(mockReq, mockRes);
      
    
        expect(Group.findOne).toHaveBeenCalled();
        expect(categories.findOne).toHaveBeenCalled();
        expect(User.find).toHaveBeenCalled();
        expect(transactions.aggregate).toHaveBeenCalled();
    
        expect(mockReq.url.indexOf("/transactions/groups/")).toBeLessThan(0);
        expect(mockRes.status).toHaveBeenCalledWith(400);
        expect(mockRes.json).toHaveBeenCalledWith({error:mockAggregateError.message});
    });
});  




describe("deleteTransaction", () => { 

    beforeEach(async () =>{
        jest.resetAllMocks();
        categories.find.mockClear();
        categories.findOne.mockClear();

        categories.prototype.save.mockClear();
        transactions.find.mockClear();
        transactions.deleteOne.mockClear();
        transactions.aggregate.mockClear();
        transactions.prototype.save.mockClear();
        transactions.updateMany.mockClear();
        User.find.mockClear(),
        User.findOne.mockClear()

    
       })
    
       afterEach(async() => {
        jest.clearAllMocks();
      });


      test('returns 401 if verifyAuth returns false', async () => {
        // Setup mock for verifyAuth to return false
        verifyAuth.mockImplementation(() => ({ flag: false, cause: "You can't access the info of another user" }));
        
        // Setup mocks for User.findOne and transactions.findById
       
        const mockReq = {
          params: { username: 'test' },
          body: { _id: '123' },
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
        };
    
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: undefined,
          },
        };
    
        await deleteTransaction(mockReq, mockRes);
    
        // Expectations
        expect(mockRes.status).toHaveBeenCalledWith(401);
        expect(mockRes.json).toHaveBeenCalledWith({ error: "You can't access the info of another user" });
    
        // Check if User.findOne and transactions.findById were called
        expect(User.findOne).not.toHaveBeenCalledWith();
        expect(transactions.findById).not.toHaveBeenCalledWith();
      });

      test('returns 400 if generic error occurs', async () => {
        // Setup mock for verifyAuth to return false
       
        verifyAuth.mockImplementation(() => ({ flag: true, cause: 'Authorized' }));
        // Setup mock for transactions.findById
       
       
        User.findOne.mockImplementation(()=>{throw new Error("Generic Error")});
        
        const mockReq = {
          body: { _id:'123' },
          params: { username: 'test' },
          // Added more ids
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
        };
      
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: undefined,
          },
        };
         
        await deleteTransaction(mockReq, mockRes);
      
        // Expectations
        expect(mockRes.json).toHaveBeenCalledWith({error:"Generic Error"});
        expect(mockRes.status).toHaveBeenCalledWith(400);    
    });
  
 
      


      test('returns 400 if the user does not exist', async () => {
        // Setup mock for verifyAuth to return true
        verifyAuth.mockImplementation(() => ({ flag: true, cause: 'Authorized' }));
    
        // Setup mocks for User.findOne and transactions.findById
        User.findOne.mockResolvedValue(null); // User does not exist
    
        const mockReq = {
          params: { username: 'test' },
          body: { _id: '123' },
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
        };
    
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: undefined,
          },
        };
    
        await deleteTransaction(mockReq, mockRes);
    
        // Expectations
        expect(mockRes.status).toHaveBeenCalledWith(400);
        expect(mockRes.json).toHaveBeenCalledWith({ error: "The user does not exist" });
    
        // Check if User.findOne and transactions.findById were called
        expect(User.findOne).toHaveBeenCalledWith({ username: 'test' });
        expect(transactions.findById).not.toHaveBeenCalledWith();
    });


    test('returns 400 if the id is missing', async () => {
        // Setup mock for verifyAuth to return true
        verifyAuth.mockImplementation(() => ({ flag: true, cause: 'Authorized' }));
    
        // Setup mocks for User.findOne and transactions.findById
        User.findOne.mockResolvedValue({ username: 'test' }); 
    
        const mockReq = {
          params: { username: 'test' },
          body: {}, // id is missing
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
        };
    
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: undefined,
          },
        };
    
        await deleteTransaction(mockReq, mockRes);
    
        // Expectations
        expect(mockRes.status).toHaveBeenCalledWith(400);
        expect(mockRes.json).toHaveBeenCalledWith({ error: "An attribute is missing" });
    
        // Check if User.findOne and transactions.findById were called
        expect(transactions.findById).not.toHaveBeenCalled(); // findById should not be called as id is missing
    });
    

    test('returns 400 if the id is an empty string', async () => {
        // Setup mock for verifyAuth to return true
        verifyAuth.mockImplementation(() => ({ flag: true, cause: 'Authorized' }));
    
        // Setup mocks for User.findOne
        User.findOne.mockResolvedValue({ username: 'test' }); 
    
        const mockReq = {
          params: { username: 'test' },
          body: { _id: ' ' }, // id is an empty string
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
        };
    
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: undefined,
          },
        };
    
        await deleteTransaction(mockReq, mockRes);
    
        // Expectations
        expect(mockRes.status).toHaveBeenCalledWith(400);
        expect(mockRes.json).toHaveBeenCalledWith({ error: "An attribute is missing" });
    
        // Check if User.findOne was called
    });


    test('returns 400 if the transaction does not exist', async () => {
        // Setup mock for verifyAuth to return true
        verifyAuth.mockImplementation(() => ({ flag: true, cause: 'Authorized' }));
    
        // Setup mocks for User.findOne and transactions.findById
        User.findOne.mockResolvedValue({ username: 'test' });
        transactions.findById.mockResolvedValue(null); // Transaction does not exist
    
        const mockReq = {
          params: { username: 'test' },
          body: { _id: '123' },
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
        };
    
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: undefined,
          },
        };
    
        await deleteTransaction(mockReq, mockRes);
    
        // Expectations
        expect(mockRes.status).toHaveBeenCalledWith(400);
        expect(mockRes.json).toHaveBeenCalledWith({ error: "The transaction does not exist" });
    
        // Check if User.findOne and transactions.findById were called
        expect(User.findOne).toHaveBeenCalledWith({ username: 'test' });
        expect(transactions.findById).toHaveBeenCalledWith({ _id: '123' });
    });

    test('returns 400 if the transaction does not belong to the user', async () => {
        // Setup mock for verifyAuth to return true
        verifyAuth.mockImplementation(() => ({ flag: true, cause: 'Authorized' }));
    
        // Setup mocks for User.findOne and transactions.findById
        User.findOne.mockResolvedValue({ username: 'test' });
        transactions.findById.mockResolvedValue({ _id: '123', username: 'otherUser' }); // Transaction belongs to another user
    
        const mockReq = {
          params: { username: 'test' },
          body: { _id: '123' },
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
        };
    
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: undefined,
          },
        };
    
        await deleteTransaction(mockReq, mockRes);
    
        // Expectations
        expect(mockRes.status).toHaveBeenCalledWith(400);
        expect(mockRes.json).toHaveBeenCalledWith({ error: "The transaction does not belong to the user" });
    
        // Check if User.findOne and transactions.findById were called
        expect(User.findOne).toHaveBeenCalledWith({ username: 'test' });
        expect(transactions.findById).toHaveBeenCalledWith({ _id: '123' });
    });

    test('returns 200 and deletes transaction if all requirements are met', async () => {
        verifyAuth.mockImplementation(() => ({ flag: true, cause: 'Authorized' }));
    
        // Setup mocks for User.findOne, transactions.findById, and transactions.deleteOne
        User.findOne.mockResolvedValue({ username: 'test' });
        transactions.findById.mockResolvedValue({ _id: '123', username: 'test' }); // Transaction belongs to the user
        transactions.deleteOne.mockResolvedValue({}); 
    
        const mockReq = {
          params: { username: 'test' },
          body: { _id: '123' },
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
        };
    
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: undefined,
          },
        };
    
        await deleteTransaction(mockReq, mockRes);
    
        // Expectations
        expect(mockRes.status).toHaveBeenCalledWith(200);
        expect(mockRes.json).toHaveBeenCalledWith({
            data: { message: "Transaction deleted" },
            refreshedTokenMessage: mockRes.locals.message
        });
    
        // Check if User.findOne, transactions.findById, and transactions.deleteOne were called
        expect(User.findOne).toHaveBeenCalledWith({ username: 'test' });
        expect(transactions.findById).toHaveBeenCalledWith({ _id: '123' });
        expect(transactions.deleteOne).toHaveBeenCalledWith({ _id: '123' });
    });

})

describe("deleteTransactions", () => { 

    beforeEach(async () =>{
        categories.find.mockClear();
        categories.findOne.mockClear();

        categories.prototype.save.mockClear();
        transactions.find.mockClear();
        transactions.deleteOne.mockClear();
        transactions.aggregate.mockClear();
        transactions.prototype.save.mockClear();
        transactions.updateMany.mockClear();
        User.find.mockClear(),
        User.findOne.mockClear()
        mongoose.Types.ObjectId.isValid = jest.fn().mockClear();

    
       })
    
       afterEach(async() => {
        jest.clearAllMocks();
      });
   

      test('returns 401 if verifyAuth returns false', async () => {
        // Setup mock for verifyAuth to return false
        verifyAuth.mockImplementation(() => ({ flag: false, cause: "User doesn't have Admin privileges" }));
        
        // Setup mock for transactions.findById
        transactions.findById.mockResolvedValue({ _id: '123' });
        
        const mockReq = {
          body: { _ids: ['123', '456', '789'] }, // Added more ids
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
        };
      
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: undefined,
          },
        };
      
        await deleteTransactions(mockReq, mockRes);
      
        // Expectations
        expect(mockRes.status).toHaveBeenCalledWith(401);
        expect(mockRes.json).toHaveBeenCalledWith({ error: "User doesn't have Admin privileges" });
    });
    test('returns 400 if generic error occurs', async () => {
      // Setup mock for verifyAuth to return false
      const mockError =  new Error("Generic error");
      verifyAuth.mockImplementation(()=> { throw mockError});          
      // Setup mock for transactions.findById
      transactions.findById.mockResolvedValue({ _id: '123' });
      
      const mockReq = {
        body: { _ids: ['123', '456', '789'] }, // Added more ids
        cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
      };
    
      const mockRes = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
        locals: {
          message: undefined,
        },
      };
       
      await deleteTransactions(mockReq, mockRes);
    
      // Expectations
      expect(mockRes.json).toHaveBeenCalledWith({error:mockError.message});
      expect(mockRes.status).toHaveBeenCalledWith(400);    
  });


    test('returns 400 if _ids is missing from request body', async () => {
        // Setup mock for verifyAuth to return true
        verifyAuth.mockImplementation(() => ({ flag: true, cause: 'Authorized' }));
      
        const mockReq = {
          body: {}, // _ids attribute is missing
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
        };
      
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: undefined,
          },
        };
      
        await deleteTransactions(mockReq, mockRes);
      
        // Expectations
        expect(mockRes.status).toHaveBeenCalledWith(400);
        expect(mockRes.json).toHaveBeenCalledWith({ error: "An attribute is missing" });
    });

    test('returns 400 if _ids is empty', async () => {
      // Setup mock for verifyAuth to return true
      verifyAuth.mockImplementation(() => ({ flag: true, cause: 'Authorized' }));
    
      const mockReq = {
        body: {
          _ids:[]

          }, // _ids attribute is missing
        cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
      };
    
      const mockRes = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
        locals: {
          message: undefined,
        },
      };
    
      await deleteTransactions(mockReq, mockRes);
    
      // Expectations
      expect(mockRes.status).toHaveBeenCalledWith(400);
      expect(mockRes.json).toHaveBeenCalledWith({ error: "Ids array cannot be empty" });
  });

    test('returns 400 if an id is undefined', async () => {
        // Setup mock for verifyAuth to return true
        verifyAuth.mockImplementation(() => ({ flag: true, cause: 'Authorized' }));
    
        const mockReq = {
          body: { _ids: [ undefined, '456'] }, // one id is undefined
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
        };
    
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: undefined,
          },
        };


    
        await deleteTransactions(mockReq, mockRes);
    
        // Expectations
        expect(mockRes.status).toHaveBeenCalledWith(400);
        expect(mockRes.json).toHaveBeenCalledWith({ error: "An id is empty" });
    });

    test('returns 400 if an id is an empty string', async () => {
        // Setup mock for verifyAuth to return true
        verifyAuth.mockImplementation(() => ({ flag: true, cause: 'Authorized' }));
       // transactions.findById.mockResolvedValue(null);
        const mockReq = {
            body: { _ids:[' '] }, // one id is an empty string
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
        };
    
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: undefined,
          },
        };
    
        await deleteTransactions(mockReq, mockRes);
    
        // Expectations
        expect(mockRes.status).toHaveBeenCalledWith(400);
        expect(mockRes.json).toHaveBeenCalledWith({ error: "An id is empty" });
    });

    test('returns 400 if at least one id does not have a corresponding transaction', async () => {
        // Setup mock for verifyAuth to return true
        verifyAuth.mockImplementation(() => ({ flag: true, cause: 'Authorized' }));
      
        // Setup mocks for transactions.findById
        transactions.findById.mockResolvedValueOnce({ _id: '123' }) // Found transaction
                       .mockResolvedValueOnce(null) // Transaction not found
                       .mockResolvedValueOnce({ _id: '456' }); // Found transaction
        
         mongoose.Types.ObjectId.isValid = jest.fn().mockReturnValue(true);
                       const mockReq = {
          body: { _ids: ['123', '789', '456'] }, // One id does not have a corresponding transaction
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
        };
      
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: undefined,
          },
        };
      
        await deleteTransactions(mockReq, mockRes);
      
        // Expectations
        expect(mockRes.status).toHaveBeenCalledWith(400);
        expect(mockRes.json).toHaveBeenCalledWith({ error: "at least one of ids does not have a corresponding transaction" });
        
        // Check if transactions.findById was called for each id
        expect(transactions.findById).toHaveBeenNthCalledWith(1, '123');
        expect(transactions.findById).toHaveBeenNthCalledWith(2, '789');
        //expect(transactions.findById).toHaveBeenNthCalledWith(3, '456');
      
        // Check if transactions.deleteMany was not called
        expect(transactions.deleteMany).not.toHaveBeenCalled();
      });
      test('returns 200 and deletes transactions if all requirements are met', async () => {
        // Setup mock for verifyAuth to return true
        verifyAuth.mockImplementation(() => ({ flag: true, cause: 'Authorized' }));
        mongoose.Types.ObjectId.isValid = jest.fn().mockReturnValue(true);

        // Setup mocks for transactions.findById and transactions.deleteMany
        transactions.findById
          .mockResolvedValueOnce({ _id: '123' }) // Found transaction for the first ID
          .mockResolvedValueOnce({ _id: '456' }) // Found transaction for the second ID
          .mockResolvedValueOnce({ _id: '789' }); // Found transaction for the third ID
      
        transactions.deleteMany.mockResolvedValue({});
      
        const mockReq = {
          body: { _ids: ['123', '456', '789'] }, // Provided IDs
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`
        };
      
        const mockRes = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals: {
            message: undefined,
          },
        };
      
        await deleteTransactions(mockReq, mockRes);
      
        // Expectations
        expect(mockRes.status).toHaveBeenCalledWith(200);
        expect(mockRes.json).toHaveBeenCalledWith({
          data: { message: 'Transactions deleted' },
          refreshedTokenMessage: mockRes.locals.message
        });
      
        // Check if transactions.findById was called for each ID
        expect(transactions.findById).toHaveBeenNthCalledWith(1, '123');
        expect(transactions.findById).toHaveBeenNthCalledWith(2, '456');
        expect(transactions.findById).toHaveBeenNthCalledWith(3, '789');
      
        // Check if transactions.deleteMany was called with the provided IDs
        expect(transactions.deleteMany).toHaveBeenCalledWith({ _id: { $in: ['123', '456', '789'] } });
      });
      
      
})



describe("deleteCategory",  () => { 


  beforeEach(async () =>{
      categories.find.mockClear();
      categories.findOne.mockClear();

      categories.prototype.save.mockClear();
      transactions.find.mockClear();
      transactions.deleteOne.mockClear();
      transactions.aggregate.mockClear();
      transactions.prototype.save.mockClear();
      transactions.updateMany.mockClear();
 

  
     })
  
     afterEach(async() => {
      jest.clearAllMocks();
    });
    test("Empty type in request", async () => {

      const mockReq = {
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,    
       
          body :{
              types: [undefined]
              
          }}
        console.log(mockReq)
          const mockRes = {
              status : jest.fn().mockReturnThis(),
              json: jest.fn(),
              locals :{
                  refreshedTokenMessage: undefined
              }
           } 
    
           const  retrieveCategories = [
              {type:"category1",color: "red"},
              {type:"category2", color:"blue"},
    
    
      
             ];
             
             const queryBuilder  ={
              exec : jest.fn(() => retrieveCategories),
          }
           
    
          verifyAuth.mockImplementation(()=>{return { flag:true,cause:"Authorized"}});
           jest.spyOn(categories, "find").mockImplementation(jest.fn(() =>queryBuilder));
           jest.spyOn(categories, "findOne").mockResolvedValue(retrieveCategories[0]);
    
               
    
      
      
          
    
           await deleteCategory(mockReq, mockRes);
           
           expect(categories.find).toHaveBeenCalled();
           expect(mockRes.status).toHaveBeenCalledWith(400);
           expect(mockRes.json).toHaveBeenCalledWith({error: "a type is empty"});
           
    
    
          });
    
    test("User not authenticated", async () => {

      const mockReq = {
          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,    
       
          body :{
              types: ['category1', 'category2', 'category3']
              
          }}
          const mockRes = {
              status : jest.fn().mockReturnThis(),
              json: jest.fn(),
              locals :{
                  refreshedTokenMessage: undefined
              }
           } 
  
           verifyAuth.mockImplementation(()=>{return { flag:false,cause:"User doesn't have Admin privileges"}});
  
           await deleteCategory(mockReq, mockRes);
  
           expect(mockRes.status).toHaveBeenCalledWith(401);
           expect(mockRes.json).toHaveBeenCalledWith({error:"User doesn't have Admin privileges"});
  
  
  });

  test("Generic Error", async () => {

    const mockReq = {
        cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,    
     
        body :{
            types: ['category1', 'category2', 'category3']
            
        }}
        const mockRes = {
            status : jest.fn().mockReturnThis(),
            json: jest.fn(),
            locals :{
                refreshedTokenMessage: undefined
            }
         } 

         const mockError =  new Error("Generic error");
         verifyAuth.mockImplementation(()=> { throw mockError});      
       
         await deleteCategory(mockReq, mockRes);

         expect(mockRes.json).toHaveBeenCalledWith({error:mockError.message});
          expect(mockRes.status).toHaveBeenCalledWith(400);    


});

test("Missing attribute in request", async() =>{

  const mockReq = {
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,    
   
      body :{
          
      }}
      const mockRes = {
          status : jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals :{
              refreshedTokenMessage: undefined
          }
       } 

       verifyAuth.mockImplementation(()=>{return { flag:true,cause:"Authorized"}});

       await deleteCategory(mockReq, mockRes);

       expect(mockRes.status).toHaveBeenCalledWith(400);
       expect(mockRes.json).toHaveBeenCalledWith({error:"an attribute is missing"});

});


test("Last category remained in database", async()=>{

  const mockReq = {
      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,    
   
      body :{
          types: ['category1']
          
      }}
      const mockRes = {
          status : jest.fn().mockReturnThis(),
          json: jest.fn(),
          locals :{
              refreshedTokenMessage: undefined
          }
       } 

     const  retrieveCategories = [
      new categories("category1", "red")

     ];

   

  
       verifyAuth.mockImplementation(()=>{return { flag:true,cause:"Authorized"}});
       const queryBuilder  ={
          exec : jest.fn(() => retrieveCategories),
      }
      jest.spyOn(categories, "find").mockImplementation(jest.fn(() =>queryBuilder));
  
       
       
         
      await deleteCategory(mockReq, mockRes);

       expect(mockRes.status).toHaveBeenCalledWith(400);
       expect(mockRes.json).toHaveBeenCalledWith({error: "the only remaining category cannot be deleted"});
       expect(categories.find).toHaveBeenCalled();

       

});



          test("Empty attribute in request", async () => {

              const mockReq = {
                  cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,    
               
                  body :{
                      types: ['category1', " "]
                      
                  }}
                  const mockRes = {
                      status : jest.fn().mockReturnThis(),
                      json: jest.fn(),
                      locals :{
                          refreshedTokenMessage: undefined
                      }
                   } 
      
                   const  retrieveCategories = [
                      new categories("category1", "red"),
                      new categories("category2", "blue")
      
      
              
                     ];
      
                   verifyAuth.mockImplementation(()=>{ return { flag:true,cause:"Authorized"}});
                   const queryBuilder  ={
                    exec : jest.fn(() => retrieveCategories),
                }
                jest.spyOn(categories, "find").mockImplementation(jest.fn(() =>queryBuilder));                    
                jest.spyOn(categories, "findOne").mockResolvedValue(retrieveCategories[0]);
                     await deleteCategory(mockReq, mockRes);

                   expect(categories.find).toHaveBeenCalled();
                   expect(mockRes.status).toHaveBeenCalledWith(400);
                   expect(mockRes.json).toHaveBeenCalledWith({error: "a type is empty"});
                   
      
      
                  });


                  test("Category not found in database", async() =>{

                      const mockReq = {
                          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,    
                       
                          body :{
                              types: ['category4', "category2"]
                              
                          }}
                          const mockRes = {
                              status : jest.fn().mockReturnThis(),
                              json: jest.fn(),
                              locals :{
                                  refreshedTokenMessage: undefined
                              }
                           } 

                           const  retrieveCategories = [
                              new categories("category1", "red"),
                              new categories("category2", "blue"),
                              new categories("category3", "pink")

              
              
                      
                             ];

                           verifyAuth.mockImplementation(()=>{return { flag:true,cause:"Authorized"}});
                           const queryBuilder  ={
                            exec : jest.fn(() => retrieveCategories),
                            }
                        jest.spyOn(categories, "find").mockImplementationOnce(jest.fn(() =>queryBuilder));

                      
                      
                          

                       
                              jest.spyOn(categories, "findOne").mockResolvedValueOnce(undefined);
                           
                           await deleteCategory(mockReq, mockRes);
                           expect(mockRes.status).toHaveBeenCalledWith(400);

                           expect(categories.find).toHaveBeenCalled();
                           expect(categories.findOne).toHaveBeenCalled();
                           expect(mockRes.json).toHaveBeenCalledWith({error: "one type does not represent an existing category"})
                           
                           

                           






                  });



                  test("Categories in database greater than categories to delete", async() =>{

                      const mockReq = {
                          cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,    
                       
                          body :{
                              types: ['category1', "category2"]
                              
                          }}
                          const mockRes = {
                              status : jest.fn().mockReturnThis(),
                              json: jest.fn(),
                              locals :{
                                  refreshedTokenMessage: undefined
                              }
                           } 

                           const  retrieveCategories = [
                              new categories("category1", "red"),
                              new categories("category2", "blue"),
                              new categories("category3", "pink"),
                              new categories("category4", "green")

                          ];

                          const retrieveCategories2 =   [ 
                          new categories("category3", "pink"),
                          new categories("category4", "green")

                          
                          ];
                          const updateTransactionRet = {
                               modifiedCount:3  
                          }
                          const deletedCategories =
                          {
                              deletedCount:2
                          }



                          


                          //Number of retrieve Objects > number of Types to be deleted
                           
                           verifyAuth.mockImplementation(()=>{return { flag:true,cause:"Authorized"}});
                           const queryBuilder  ={
                            exec : jest.fn(() => retrieveCategories),
                            }
                          const queryBuilder2  ={
                            
                              sort:jest.fn(() => retrieveCategories2)
                          }
                      
                      
                          jest.spyOn(categories, "find").mockImplementationOnce(jest.fn(() =>queryBuilder));
                          
                          jest.spyOn(categories, "find").mockImplementationOnce(jest.fn(() =>queryBuilder));
                          jest.spyOn(categories, "find").mockImplementationOnce(jest.fn(() =>queryBuilder2));

                           jest.spyOn(categories, "findOne").mockResolvedValueOnce(retrieveCategories[0]);
                           jest.spyOn(categories, "findOne").mockResolvedValueOnce(retrieveCategories[1]);

                          jest.spyOn(transactions, "updateMany").mockResolvedValueOnce(updateTransactionRet);
                           jest.spyOn(categories, "deleteMany").mockResolvedValue(deletedCategories);
                          
                           await deleteCategory(mockReq, mockRes);

                           expect(categories.findOne).toHaveBeenCalled();
                           expect(categories.find).toHaveBeenCalled();
                           expect(retrieveCategories.length).toBeGreaterThan(mockReq.body.types.length);
                           //expect(transactions.updateMany).toHaveBeenCalled();
                           
                           expect(mockRes.json).toHaveBeenCalledWith({data: {message:"Categories deleted", count:updateTransactionRet.modifiedCount}, refreshedTokenMessage: undefined});

                           expect(mockRes.status).toHaveBeenCalledWith(200);
                           expect(transactions.updateMany).toHaveBeenCalled();
                           expect(categories.deleteMany).toHaveBeenCalled();
              });


              test("Categories in database equal to categories to delete", async() =>{

                  const mockReq = {
                      cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,    
                   
                      body :{
                          types: ['category1', "category2"]
                          
                      }}
                      const mockRes = {
                          status : jest.fn().mockReturnThis(),
                          json: jest.fn(),
                          locals :{
                              refreshedTokenMessage: undefined
                          }
                       } 

                       const  retrieveCategories = [
                          new categories("category1", "red"),
                          new categories("category2", "blue"),
                          

                      ];

                      const retrieveCategories2 =   [ 
                      new categories("category1", "red"),
                      new categories("category2", "blue")

                      
                      ];
                      const updateTransactionRet = {
                           modifiedCount:3  
                      }
                      const deletedCategories =
                      {
                          deletedCount:1
                      }

                      //Number of retrieve Objects > number of Types to be deleted
                       
                       verifyAuth.mockImplementation(()=>{return { flag:true,cause:"Authorized"}});
                       const queryBuilder  ={
                        exec : jest.fn(() => retrieveCategories),
                        }
                      const queryBuilder2  ={
                        
                          sort:jest.fn(() => retrieveCategories2)
                      }
                  
                  
                      jest.spyOn(categories, "find").mockImplementationOnce(jest.fn(() =>queryBuilder));
                      jest.spyOn(categories, "find").mockImplementationOnce(jest.fn(() =>queryBuilder));
                      jest.spyOn(categories, "find").mockImplementationOnce(jest.fn(() =>queryBuilder2));


                                                    

                       jest.spyOn(categories, "findOne").mockResolvedValueOnce(retrieveCategories[0]);
                       jest.spyOn(categories, "findOne").mockResolvedValueOnce(retrieveCategories[1]);

                      
                       jest.spyOn(transactions, "updateMany").mockResolvedValueOnce(updateTransactionRet);
                       jest.spyOn(categories, "deleteMany").mockResolvedValue(deletedCategories);
                       

                       await deleteCategory(mockReq, mockRes);
                       expect(mockRes.json).toHaveBeenCalledWith({data: {message:"Categories deleted", count:updateTransactionRet.modifiedCount}, refreshedTokenMessage: undefined});


                       expect(categories.findOne).toHaveBeenCalled();
                       expect(categories.find).toHaveBeenCalled();
                       

                       expect(retrieveCategories.length).toEqual(mockReq.body.types.length);

                       expect(transactions.updateMany).toHaveBeenCalled();
                       expect(categories.deleteMany).toHaveBeenCalled();
                       
                       expect(mockRes.status).toHaveBeenCalledWith(200);

                       
        
        
                      });




                      test("Delete Category Throws Error (N>T)", async() =>{

                          const mockReq = {
                              cookies: `accessToken=${tokenAdmin};refreshToken=${tokenAdmin}`,    
                           
                              body :{
                                  types: ['category1', "category2"]
                                  
                              }}
                              const mockRes = {
                                  status : jest.fn().mockReturnThis(),
                                  json: jest.fn(),
                                  locals :{
                                      refreshedTokenMessage: undefined
                                  }
                               } 
      
                               const  retrieveCategories = [
                                  new categories("category1", "red"),
                                  new categories("category2", "blue"),
                                  new categories("category3", "pink")


                                  
      
                              ];
      
                              const retrieveCategories2 =   [ 
                              new categories("category3", "pink"),
      
                              ];
                              const updateTransactionRet = {
                                   modifiedCount:3  
                              }
                              const deletedCategories =
                              {
                                  deletedCount:0
                              }
      
                              //Number of retrieve Objects > number of Types to be deleted
                               
                               verifyAuth.mockImplementation(()=>{return { flag:true,cause:"Authorized"}});
                               jest.spyOn(categories, "findOne").mockResolvedValueOnce(retrieveCategories[0]);
                               jest.spyOn(categories, "findOne").mockResolvedValueOnce(retrieveCategories[1]);
                               jest.spyOn(transactions, "updateMany").mockResolvedValueOnce(updateTransactionRet);
                               jest.spyOn(categories, "deleteMany").mockResolvedValue(deletedCategories);
                              
                               const queryBuilder  ={
                                exec : jest.fn(() => retrieveCategories),
                                }
                              const queryBuilder2  ={
                                
                                  sort:jest.fn(() => retrieveCategories2)
                              }
                          
                          
                              jest.spyOn(categories, "find").mockImplementationOnce(jest.fn(() =>queryBuilder));;                            
                              jest.spyOn(categories, "find").mockImplementationOnce(jest.fn(() =>queryBuilder));;                            

                              jest.spyOn(categories, "find").mockImplementationOnce(jest.fn(() =>queryBuilder2));;                            



                               await deleteCategory(mockReq, mockRes);
                              
                               expect(categories.findOne).toHaveBeenCalled();
                               expect(categories.find).toHaveBeenCalled();
                               expect(transactions.updateMany).toHaveBeenCalled();
                               expect(categories.deleteMany).toHaveBeenCalled();
                              
                               
                               await deleteCategory(mockReq, mockRes);
                             
                               expect(mockRes.status).toHaveBeenCalledWith(400);
                               expect(mockRes.json).toHaveBeenCalledWith({error:"The specified category does not exist"});
                               
                              
                               
                
                
                              });
      



})







