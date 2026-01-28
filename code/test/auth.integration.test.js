import request from 'supertest';
import { app } from '../app';
import { User } from '../models/User.js';
import jwt from 'jsonwebtoken';
const bcrypt = require("bcryptjs")
import mongoose, { Model } from 'mongoose';
import dotenv from 'dotenv';
import { response } from 'express';

dotenv.config();

const tokenAdmin="eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiIiLCJpYXQiOjE2ODUwOTA0NjgsImV4cCI6MTcxNjYyNjQ2OSwiYXVkIjoiIiwic3ViIjoiIiwiZW1haWwiOiJ1c2VyMUB0ZXN0LmNvbSIsInVzZXJuYW1lIjoidXNlcjEiLCJyb2xlIjoiQWRtaW4ifQ.IxcRGjDVWmuce5Vb7_i-cpfWeOfmviL3850WujfswrM";
const tokenUser="eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiIiLCJpYXQiOjE2ODUwOTA0NjgsImV4cCI6MTcxNjYyNjQ2OSwiYXVkIjoiIiwic3ViIjoiIiwiZW1haWwiOiJ1c2VyMkB0ZXN0LmNvbSIsInVzZXJuYW1lIjoidXNlcjIiLCJyb2xlIjoiUmVndWxhciJ9.UB0TxrkCHJpdfrvhaa1PhcTEhpxK-YQ0eqWXQ3P4mgc";



beforeAll(async () => {
  const dbName = "testingDatabaseAuth";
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

describe('register', () => {
   
  beforeEach(async () => {
    await User.deleteMany({})
  })

  test("Error 400: Test that username is missing", (done)=>{
   const reqBody = {
    
    email:"user@test.it",
    password: "password"

   }
   
   
    request(app)
    .post("/api/register")
    .send(reqBody)
    .then((response) => {
      expect(response.status).toBe(400);
      expect(response.body.error).toBe("An attribute is missing")
      done();


    })
    .catch( (err) => done(err) );
    
    
  
  });

  test("Error 400: Test that username is blank", (done)=>{
    const reqBody = {
     username:" ",
     email:"user@test.it",
     password: "password"
 
    }
    
    
     request(app)
     .post("/api/register")
     .send(reqBody)
     .then((response) => {
       expect(response.status).toBe(400);
       expect(response.body.error).toBe("An attribute is missing")

       done();
 
 
     })
     .catch( (err) => done(err) );
     
     
   
   });


  test("Error 400: Test that mail is blank", (done)=>{
    const reqBody = {
     username:"username",
     password: "password"
 
    }
    
    
     request(app)
     .post("/api/register")
     .send(reqBody)
     .then((response) => {
       expect(response.status).toBe(400);
       expect(response.body.error).toBe("An attribute is missing")

       done();
 
 
     })
     .catch( (err) => done(err) );
     
     
   
   });

   test("Error 400: Test that mail is missing", (done)=>{
    const reqBody = {
     username:"username",
     email:" ",
     password: "password"
 
    }
    
    
     request(app)
     .post("/api/register")
     .send(reqBody)
     .then((response) => {
       expect(response.status).toBe(400);
       expect(response.body.error).toBe("An attribute is missing")

       done();
 
 
     })
     .catch( (err) => done(err) );
     
     
   
   });
   test("Error 400: Test that password is missing", (done)=>{
    const reqBody = {
     username:"username",
     email:"user@test.it",
 
    }
    
    
     request(app)
     .post("/api/register")
     .send(reqBody)
     .then((response) => {
       expect(response.status).toBe(400);
       expect(response.body.error).toBe("An attribute is missing")

       done();
 
 
     })
     .catch( (err) => done(err) );
     
     
   
   });

   test("Error 400: Test that password is missing", (done)=>{
    const reqBody = {
     username:"username",
     email:"user@test.it",
     password:" "
 
    }
    
    
     request(app)
     .post("/api/register")
     .send(reqBody)
     .then((response) => {
       expect(response.status).toBe(400);
       expect(response.body.error).toBe("An attribute is missing")

       done();
 
 
     })
     .catch( (err) => done(err) );
     
     
   
   });

   test("Error 400: Wrong email format", (done)=>{
    const reqBody = {
     username:"username",
     email:"usertest.it",
     password:"password",
    }
    
    
     request(app)
     .post("/api/register")
     .send(reqBody)
     .then((response) => {
       expect(response.status).toBe(400);
       expect(response.body.error).toBe("Invalid email format")

       done();
 
 
     })
     .catch( (err) => done(err) );
     
     
   
   });

   test("Error 400: Username already exists", (done)=>{
    const reqBody = {
     username:"username",
     email:"user@test.it",
     password:"password",
    }
    
    User.create({
      username: "username",
      email: "user2@test.it",
      password: "tester2",
      
    }).then(() =>{

     request(app)
     .post("/api/register")
     .send(reqBody)
     .then((response) => {
       expect(response.status).toBe(400);
       expect(response.body.error).toBe("you are already registered")

       done();
 
 
     })
     .catch( (err) => done(err) );
    });
     
   
   });
   test("Error 400: Mail already exists", (done)=>{
    const reqBody = {
     username:"username",
     email:"user@test.it",
     password:"password",
    }
    
    User.create({
      username: "username2",
      email: "user@test.it",
      password: "tester2",
      
    }).then(() =>{

     request(app)
     .post("/api/register")
     .send(reqBody)
     .then((response) => {
       expect(response.status).toBe(400);
       expect(response.body.error).toBe("you are already registered")

       done();
 
 
     })
     .catch( (err) => done(err) );
    });
     
   
   });


   test("User Added Successfully", (done)=>{
    const reqBody = {
     username:"username",
     email:"user@test.it",
     password:"password",
    }
    
    
     request(app)
     .post("/api/register")
     .send(reqBody)
     .then((response) => {
       expect(response.status).toBe(200);
       done();
 
 
     })
     .catch( (err) => done(err) );
     
     
   
   });





});

describe("registerAdmin", () => { 

  beforeEach(async () => {
    await User.deleteMany({})
  })

  test("Error 400: Test that username is missing", (done)=>{
   const reqBody = {
    
    email:"user@test.it",
    password: "password"

   }
   
   
    request(app)
    .post("/api/admin")
    .send(reqBody)
    .then((response) => {
      expect(response.status).toBe(400);
      expect(response.body.error).toBe("an attribute is missing")
      done();


    })
    .catch( (err) => done(err) );
    
    
  
  });
  test("Error 400: Test that username is blank", (done)=>{
    const reqBody = {
     username:" ",
     email:"user@test.it",
     password: "password"
 
    }
    
    
     request(app)
     .post("/api/admin")
     .send(reqBody)
     .then((response) => {
       expect(response.status).toBe(400);
       expect(response.body.error).toBe("an attribute is missing")

       done();
 
 
     })
     .catch( (err) => done(err) );
     
     
   
   });
  test("Error 400: Test that mail is missing", (done)=>{
    const reqBody = {
     username:"username",
     password: "password"
 
    }
    
    
     request(app)
     .post("/api/admin")
     .send(reqBody)
     .then((response) => {
       expect(response.status).toBe(400);
       expect(response.body.error).toBe("an attribute is missing")

       done();
 
 
     })
     .catch( (err) => done(err) );
     
     
   
   });

   test("Error 400: Test that mail is blank", (done)=>{
    const reqBody = {
     username:"username",
     email:" ",
     password: "password"
 
    }
    
    
     request(app)
     .post("/api/admin")
     .send(reqBody)
     .then((response) => {
       expect(response.status).toBe(400);
       expect(response.body.error).toBe("an attribute is missing")

       done();
 
 
     })
     .catch( (err) => done(err) );
     
     
   
   });
   test("Error 400: Test that password is missing", (done)=>{
    const reqBody = {
     username:"username",
     email:"user@test.it",
     
 
    }
    
    
     request(app)
     .post("/api/admin")
     .send(reqBody)
     .then((response) => {
       expect(response.status).toBe(400);
       expect(response.body.error).toBe("an attribute is missing")

       done();
 
 
     })
     .catch( (err) => done(err) );
     
     
   
   });
   test("Error 400: Test that password is blank", (done)=>{
    const reqBody = {
     username:"username",
     email:"user@test.it",
     password:" "
     
 
    }
    
    
     request(app)
     .post("/api/admin")
     .send(reqBody)
     .then((response) => {
       expect(response.status).toBe(400);
       expect(response.body.error).toBe("an attribute is missing")

       done();
 
 
     })
     .catch( (err) => done(err) );
     
     
   
   });
   test("Error 400: Wrong email format", (done)=>{
    const reqBody = {
     username:"username",
     email:"usertest.it",
     password:"password",
    }
    
    
     request(app)
     .post("/api/admin")
     .send(reqBody)
     .then((response) => {
       expect(response.status).toBe(400);
       expect(response.body.error).toBe("Invalid email format")

       done();
 
 
     })
     .catch( (err) => done(err) );
     
     
   
   });

   test("Error 400: Username already exists", (done)=>{
    const reqBody = {
     username:"username",
     email:"user@test.it",
     password:"password",
    }
    
    User.create({
      username: "username",
      email: "user2@test.it",
      password: "tester2",
      
    }).then(() =>{

     request(app)
     .post("/api/admin")
     .send(reqBody)
     .then((response) => {
       expect(response.status).toBe(400);
       done();
 
 
     })
     .catch( (err) => done(err) );
    });
     
   
   });
   test("Error 400: Mail already exists", (done)=>{
    const reqBody = {
     username:"username",
     email:"user@test.it",
     password:"password",
    }
    
    User.create({
      username: "username2",
      email: "user@test.it",
      password: "tester2",
      
    }).then(() =>{

     request(app)
     .post("/api/admin")
     .send(reqBody)
     .then((response) => {
       expect(response.status).toBe(400);
       expect(response.body.error).toBe("you are already registered")

       
       done();
 
 
     })
     .catch( (err) => done(err) );
    });
     
   
   });

   test("User Added Successfully", (done)=>{
    const reqBody = {
     username:"username",
     email:"user@test.it",
     password:"password",
    }
    
    
     request(app)
     .post("/api/admin")
     .send(reqBody)
     .then((response) => {
       expect(response.status).toBe(200);
       done();
 
 
     })
     .catch( (err) => done(err) );
     
     
   
   });


  


})

describe('login', () => { 
   
  beforeEach(async () => {
    await User.deleteMany({})
  })

  test("Error 400: Test that mail is missing", (done)=>{
    const reqBody = {
     password: "password"
 
    }
    
    
     request(app)
     .post("/api/login")
     .send(reqBody)
     .then((response) => {
       expect(response.status).toBe(400);
       expect(response.body.error).toBe("an attribute is missing")

       done();
 
 
     })
     .catch( (err) => done(err) );
     
     
   
   });

   test("Error 400: Test that mail is blank", (done)=>{
    const reqBody = {
     email:" ",
     password: "password"
 
    }
    
    
     request(app)
     .post("/api/login")
     .send(reqBody)
     .then((response) => {
       expect(response.status).toBe(400);
       expect(response.body.error).toBe("an attribute is missing")

       done();
 
 
     })
     .catch( (err) => done(err) );
     
     
   
   });
   test("Error 400: Test that password is missing", (done)=>{
    const reqBody = {
     email:"user@test.it",
     
 
    }
    
    
     request(app)
     .post("/api/login")
     .send(reqBody)
     .then((response) => {
       expect(response.status).toBe(400);
       done();
 
 
     })
     .catch( (err) => done(err) );
     
     
   
   });
   test("Error 400: Test that password is blank", (done)=>{
    const reqBody = {
     email:"user@test.it",
     password:" "
     
 
    }
    
    
     request(app)
     .post("/api/login")
     .send(reqBody)
     .then((response) => {
       expect(response.status).toBe(400);
       expect(response.body.error).toBe("an attribute is missing")

       done();
 
 
     })
     .catch( (err) => done(err) );
     
     
   
   });

   test("Error 400: Wrong email format", (done)=>{
    const reqBody = {
    
     email:"usertest.it",
     password:"password",
    }
    
    
     request(app)
     .post("/api/login")
     .send(reqBody)
     .then((response) => {
       expect(response.status).toBe(400);
       expect(response.body.error).toBe("Invalid email format")

       
       done();
 
 
     })
     .catch( (err) => done(err) );
     
     
   
   });
   test("User doesn't exist", (done)=>{
   
    const reqBody2 = {
      email:"user@test.it",
      password:"password",
     }
    
    
    
      request(app)
      .post("/api/login")
      .send(reqBody2)
      .then((response) => {

        expect(response.status).toBe(400);
        expect(response.body.error).toBe('please you need to register');

        
        
        done();
  
  
      })
      .catch( (err) => done(err) );
 
     
     
   
   });

   test("Error 400: Password doesn't match", (done)=>{
    const reqBody = {
     username:"username",
     email: "user@test.it",
     password:"password",
    }
    const reqBody2 = {
    
      email:"user@test.it",
      password:"password2",
     }
    
    request(app)
     .post("/api/register")
     .send(reqBody)
     .then((response) => {

     request(app)
     .post("/api/login")
     .send(reqBody2)
     .then((response2) => {
       expect(response2.status).toBe(400);
       expect(response2.body.error).toBe('wrong credentials');

       done();
 
 
     })
     .catch( (err) => done(err) );
     
    });
   
   });
   test("Logged in Properly", (done)=>{
    const reqBody = {
     username:"username",
     email: "user@test.it",
     password:"password",
    }
    const reqBody2 = {
    
      email:"user@test.it",
      password:"password",
     }
    
    request(app)
     .post("/api/register")
     .send(reqBody)
     .then((response) => {

     request(app)
     .post("/api/login")
     .send(reqBody2)
     .then((response2) => {
       expect(response2.status).toBe(200);
       expect(response2.headers['set-cookie']).toBeDefined();
          
       // Verifica i cookie
       const cookies = response2.headers['set-cookie'];
       const accessTokenCookie = cookies.find((cookie) => cookie.includes('accessToken'));
       const refreshTokenCookie = cookies.find((cookie) => cookie.includes('refreshToken'));
       
       expect(accessTokenCookie).toBeDefined();
       expect(refreshTokenCookie).toBeDefined();
       
       
       done();
 
 
     })
     .catch( (err) => done(err) );
     
    });
   
   });








});

describe('logout', () => { 
    
  beforeEach(async () => {
    await User.deleteMany({})
  })
  
   
  test("Error 400: User not logged", (done)=>{
    request(app)
    .get("/api/logout")
    .set("Cookie", `accessToken=${tokenAdmin};`)
    .then((response) => {
      expect(response.status).toBe(400);
      expect(response.body.error).toBe( "you are not logged in")
      done();
    })
    .catch((err) => done(err))
  })
  
  test("Error400: User to logged out not found", (done)=>{
  request(app)
  .get("/api/logout")
  .set("Cookie", `accessToken=${tokenAdmin}; refreshToken=${tokenAdmin}`)
  .then((response) => {
    expect(response.status).toBe(400);
    expect(response.body.error).toBe( "user not found")
    done();
  })
  .catch((err) => done(err))
})


 
test("User logged out", (done)=>{
  const reqBody = {
    username:"username",
    email:"user@test.it",
    password:"password",
   }
   const reqBody2 ={
    email:"user@test.it",
    password:"password",
   };


   request(app)
   .post("/api/register")
   .send(reqBody).then((response) => {

    request(app)
    .post("/api/login")
    .send(reqBody2).then((response2) => {

      const cookies = response2.headers['set-cookie'];
      let accessTokenCookie = cookies.find((cookie) => cookie.includes('accessToken'));
      let refreshTokenCookie = cookies.find((cookie) => cookie.includes('refreshToken'));
      
      accessTokenCookie = accessTokenCookie.split(";")[0];
      accessTokenCookie = accessTokenCookie+";"
      refreshTokenCookie = refreshTokenCookie.split(";")[0];
      refreshTokenCookie = refreshTokenCookie+";"


      
    
      
      request(app)
      .get("/api/logout")
       
      .set("Cookie", `${accessTokenCookie} ${refreshTokenCookie}`)
      .then((response3) => {
        
        expect(response3.status).toBe(200);
        
        const cookies = response3.headers['set-cookie'];
        let accessTokenCookie = cookies.find((cookie) => cookie.includes('accessToken'));
        let refreshTokenCookie = cookies.find((cookie) => cookie.includes('refreshToken'));
       
       accessTokenCookie = accessTokenCookie.split(";")[0];
       refreshTokenCookie = refreshTokenCookie.split(";")[0];
       
       expect(accessTokenCookie).toBe("accessToken=");
       expect(refreshTokenCookie).toBe("refreshToken=");
       
        
        
        
        
        done();
      }) .catch((err) => done(err))

    }).catch((err) => done(err));

  }) .catch((err) => done(err));


});

});



  




