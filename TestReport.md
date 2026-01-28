# Test Report

<The goal of this document is to explain how the application was tested, detailing how the test cases were defined and what they cover>

# Contents

- [Dependency graph](#dependency-graph)

- [Integration approach](#integration-approach)

- [Tests](#tests)

- [Coverage](#Coverage)





# Dependency graph 

     <report the here the dependency graph of EzWallet>
    ![Dependency graph](images/DependencyGraph.png)
     
# Integration approach

    <Write here the integration sequence you adopted, in general terms (top down, bottom up, mixed) and as sequence
    (ex: step1: unit A, step 2: unit A+B, step 3: unit A+B+C, etc)> 
    <Some steps may  correspond to unit testing (ex step1 in ex above)>
    <One step will  correspond to API testing, or testing unit route.js>
| Integration Sequence: | bottom up      |    
|-----------------------|----------------|
| Steps                 |                |
| #1                    | utils.js       |
| #2                    | auth.js        |
| #3                    | users.js       |
| #4                    | controllers.js |




# Tests

   <in the table below list the test cases defined For each test report the object tested, the test level (API, integration, unit) and the technique used to define the test case  (BB/ eq partitioning, BB/ boundary, WB/ statement coverage, etc)>   <split the table if needed>


| test number | Test case name                                                                                                                                  | Object(s) tested              | Test level  | Technique used         |
|-------------|-------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------|-------------|------------------------|
| 2           | should successfully register                                                                                                                    | register                      | Unit        | WB/ statement coverage |
| 3           | error 400: username undef                                                                                                                       | register                      | Unit        | WB/ statement coverage |
| 4           | error 400: password undef                                                                                                                       | register                      | Unit        | WB/ statement coverage |
| 5           | error 400: email empty                                                                                                                          | register                      | Unit        | WB/ statement coverage |
| 6           | error 400: username empty                                                                                                                       | register                      | Unit        | WB/ statement coverage |
| 7           | error 400: password empty                                                                                                                       | register                      | Unit        | WB/ statement coverage |
| 8           | error 400: password whitespace                                                                                                                  | register                      | Unit        | WB/ statement coverage |
| 9           | error 400: password missing                                                                                                                     | register                      | Unit        | WB/ statement coverage |
| 10          | error 400: invalid email format                                                                                                                 | register                      | Unit        | WB/ statement coverage |
| 11          | error 400:  username identifies an already existing user                                                                                        | register                      | Unit        | WB/ statement coverage |
| 12          | error 400: email  identifies an already existing user                                                                                           | register                      | Unit        | WB/ statement coverage |
| 13          | should successfully register                                                                                                                    | registerAdmin                 | Unit        | WB/ statement coverage |
| 14          | error 400: email undef                                                                                                                          | registerAdmin                 | Unit        | WB/ statement coverage |
| 15          | error 400: username undef                                                                                                                       | registerAdmin                 | Unit        | WB/ statement coverage |
| 16          | error 400: password undef                                                                                                                       | registerAdmin                 | Unit        | WB/ statement coverage |
| 17          | error 400: email empty                                                                                                                          | registerAdmin                 | Unit        | WB/ statement coverage |
| 18          | error 400: username empty                                                                                                                       | registerAdmin                 | Unit        | WB/ statement coverage |
| 19          | error 400: password empty                                                                                                                       | registerAdmin                 | Unit        | WB/ statement coverage |
| 20          | error 400: password whitespace                                                                                                                  | registerAdmin                 | Unit        | WB/ statement coverage |
| 21          | error 400: password missing                                                                                                                     | registerAdmin                 | Unit        | WB/ statement coverage |
| 22          | error 400: invalid email forma                                                                                                                  | registerAdmin                 | Unit        | WB/ statement coverage |
| 23          | error 400:  username identifies an already existing user                                                                                        | registerAdmin                 | Unit        | WB/ statement coverage |
| 24          | error 400: email  identifies an already existing user                                                                                           | registerAdmin                 | Unit        | WB/ statement coverage |
| 25          | login successfully                                                                                                                              | login                         | Unit        | WB/ statement coverage |
| 26          | 400 error if any necessary attribute is missing                                                                                                 | login                         | Unit        | WB/ statement coverage |
| 27          | 400 error if any parameter is an empty string                                                                                                   | login                         | Unit        | WB/ statement coverage |
| 28          | 400 error if any parameter is A whitespace                                                                                                      | login                         | Unit        | WB/ statement coverage |
| 29          | 400 error if the email is not in a valid format                                                                                                 | login                         | Unit        | WB/ statement coverage |
| 30          | 400 error if the email does not identify a user in the database                                                                                 | login                         | Unit        | WB/ statement coverage |
| 31          | 400 error if the password is wrong                                                                                                              | login                         | Unit        | WB/ statement coverage |
| 32          | should log out the user and return a success message                                                                                            | logout                        | Unit        | WB/ statement coverage |
| 33          | should return a 400 error if the request does not have a refresh token in the cookies                                                           | logout                        | Unit        | WB/ statement coverage |
| 34          | should return a 400 error if the refresh token does not represent a user in the database                                                        | logout                        | Unit        | WB/ statement coverage |
| 35          | returns the correct date filter object when `date` parameter is provided                                                                        | handleDateFilterParams        | Integration | WB/ statement coverage |
| 36          | Returns a date object with $gte attribute when "from" query parameter is provided                                                               | handleDateFilterParams        | Integration | WB/ statement coverage |
| 37          | Returns a date object with $lte attribute when "upTo" query parameter is provided                                                               | handleDateFilterParams        | Integration | WB/ statement coverage |
| 38          | Returns a date object with $gte and $lte attributes when both "from" and "upTo" query parameters are provided                                   | handleDateFilterParams        | Integration | WB/ statement coverage |
| 39          | Returns an empty object when no query parameter is provided                                                                                     | handleDateFilterParams        | Integration | WB/ statement coverage |
| 40          | Throws an error when "date" query parameter is provided with "upTo"                                                                             | handleDateFilterParams        | Integration | WB/ statement coverage |
| 41          | Throws an error when "date" query parameter is provided with "from"                                                                             | handleDateFilterParams        | Integration | WB/ statement coverage |
| 42          | Throws an error when "date" query parameter is provided with "from" and "upTo"                                                                  | handleDateFilterParams        | Integration | WB/ statement coverage |
| 43          | Throws an error when the value of any query parameter is not in the format "YYYY-MM-DD"                                                         | handleDateFilterParams        | Integration | WB/ statement coverage |
| 44          | Should return true in case authType=Simple                                                                                                      | verifyAuth                    | Integration | WB/ statement coverage |
| 45          | Should return false in case of missing username                                                                                                 | verifyAuth                    | Integration | WB/ statement coverage |
| 46          | Should return false in case of missing role                                                                                                     | verifyAuth                    | Integration | WB/ statement coverage |
| 47          | Should return false in case of missing email                                                                                                    | verifyAuth                    | Integration | WB/ statement coverage |
| 48          | Should return that the users are mismatched in case of inconsistent tokens                                                                      | verifyAuth                    | Integration | WB/ statement coverage |
| 49          | Should return true in case of authorized User                                                                                                   | verifyAuth                    | Integration | WB/ statement coverage |
| 50          | Should return that you cannot access the info of another user                                                                                   | verifyAuth                    | Integration | WB/ statement coverage |
| 51          | Should return true in case of authorized Admin                                                                                                  | verifyAuth                    | Integration | WB/ statement coverage |
| 52          | Should return false in case of unauthorized Admin                                                                                               | verifyAuth                    | Integration | WB/ statement coverage |
| 53          | Group: authorized                                                                                                                               | verifyAuth                    | Integration | WB/ statement coverage |
| 54          | Group: not authorized                                                                                                                           | verifyAuth                    | Integration | WB/ statement coverage |
| 55          | Expired accessToken and valid simple authentication (authType=Simple)                                                                           | verifyAuth                    | Integration | WB/ statement coverage |
| 56          | Simple: both access and refresh token expired                                                                                                   | verifyAuth                    | Integration | WB/ statement coverage |
| 57          | Returns an empty object when no query parameter is provided                                                                                     | handleAmountFilterParams      | Integration | WB/ statement coverage |
| 58          | Returns an amount object with $gte attribute when "min" query parameter is provided                                                             | handleAmountFilterParams      | Integration | WB/ statement coverage |
| 59          | Returns an amount object with $lte attribute when "max" query parameter is provided                                                             | handleAmountFilterParams      | Integration | WB/ statement coverage |
| 60          | Returns an amount object with $lte attribute when "max" query parameter is provided and it is floating point                                    | handleAmountFilterParams      | Integration | WB/ statement coverage |
| 61          | Returns an amount object with $gte and $lte attributes when both "min" and "max" query parameters are provided                                  | handleAmountFilterParams      | Integration | WB/ statement coverage |
| 62          | Throws an error when the value of any query parameter is not a numerical value                                                                  | handleAmountFilterParams      | Integration | WB/ statement coverage |
| 63          | should not raise an error when the min is bigger that max                                                                                       | handleAmountFilterParams      | Integration | WB/ statement coverage |
| 64          | returns the correct date filter object when `date` parameter is provided                                                                        | handleDateFilterParams        | Unit        | WB/ statement coverage |
| 65          | Returns a date object with $gte attribute when "from" query parameter is provided                                                               | handleDateFilterParams        | Unit        | WB/ statement coverage |
| 66          | Returns a date object with $lte attribute when "upTo" query parameter is provided                                                               | handleDateFilterParams        | Unit        | WB/ statement coverage |
| 67          | Returns a date object with $gte and $lte attributes when both "from" and "upTo" query parameters are provided                                   | handleDateFilterParams        | Unit        | WB/ statement coverage |
| 68          | Returns an empty object when no query parameter is provided                                                                                     | handleDateFilterParams        | Unit        | WB/ statement coverage |
| 69          | Throws an error when "date" query parameter is provided with "upTo"                                                                             | handleDateFilterParams        | Unit        | WB/ statement coverage |
| 70          | Throws an error when "date" query parameter is provided with "from"                                                                             | handleDateFilterParams        | Unit        | WB/ statement coverage |
| 71          | Throws an error when "date" query parameter is provided with "from" and "upTo"                                                                  | handleDateFilterParams        | Unit        | WB/ statement coverage |
| 72          | Throws an error when the value of any query parameter is not in the format "YYYY-MM-DD"                                                         | handleDateFilterParams        | Unit        | WB/ statement coverage |
| 73          | Should return true in case authType=Simple                                                                                                      | verifyAuth                    | Unit        | WB/ statement coverage |
| 74          | Should return false in case of missing username                                                                                                 | verifyAuth                    | Unit        | WB/ statement coverage |
| 75          | Should return false in case of missing role                                                                                                     | verifyAuth                    | Unit        | WB/ statement coverage |
| 76          | Should return false in case of missing email                                                                                                    | verifyAuth                    | Unit        | WB/ statement coverage |
| 77          | Should return that the users are mismatched in case of inconsistent tokens                                                                      | verifyAuth                    | Unit        | WB/ statement coverage |
| 78          | Should return true in case of authorized User                                                                                                   | verifyAuth                    | Unit        | WB/ statement coverage |
| 79          | Should return that you cannot access the info of another user                                                                                   | verifyAuth                    | Unit        | WB/ statement coverage |
| 80          | Should return true in case of authorized Admin                                                                                                  | verifyAuth                    | Unit        | WB/ statement coverage |
| 81          | Should return false in case of unauthorized Admin                                                                                               | verifyAuth                    | Unit        | WB/ statement coverage |
| 82          | Group: authorized                                                                                                                               | verifyAuth                    | Unit        | WB/ statement coverage |
| 83          | Group: not authorized                                                                                                                           | verifyAuth                    | Unit        | WB/ statement coverage |
| 84          | Expired accessToken and valid simple authentication (authType=Simple)                                                                           | verifyAuth                    | Unit        | WB/ statement coverage |
| 85          | Simple: both access and refresh token expired                                                                                                   | verifyAuth                    | Unit        | WB/ statement coverage |
| 86          | Returns an empty object when no query parameter is provided                                                                                     | handleAmountFilterParams      | Unit        | WB/ statement coverage |
| 87          | Returns an amount object with $gte attribute when "min" query parameter is provided                                                             | handleAmountFilterParams      | Unit        | WB/ statement coverage |
| 88          | Returns an amount object with $lte attribute when "max" query parameter is provided                                                             | handleAmountFilterParams      | Unit        | WB/ statement coverage |
| 89          | Returns an amount object with $lte attribute when "max" query parameter is provided and it is floating point                                    | handleAmountFilterParams      | Unit        | WB/ statement coverage |
| 90          | Returns an amount object with $gte and $lte attributes when both "min" and "max" query parameters are provided                                  | handleAmountFilterParams      | Unit        | WB/ statement coverage |
| 91          | Throws an error when the value of any query parameter is not a numerical value                                                                  | handleAmountFilterParams      | Unit        | WB/ statement coverage |
| 92          | should not raise an error when the min is bigger that max                                                                                       | handleAmountFilterParams      | Unit        | WB/ statement coverage |
| 93          | should return empty list if there are no users                                                                                                  | getUsers                      | Unit        | WB/ statement coverage |
| 94          | should return 401 error, user is no an admin                                                                                                    | getUsers                      | Unit        | WB/ statement coverage |
| 95          | should retrieve list of all users                                                                                                               | getUsers                      | Unit        | WB/ statement coverage |
| 96          | should return an error 400 becuase user doesn't exist                                                                                           | getUser                       | Unit        | WB/ statement coverage |
| 97          | should return an error 401 becuase user is not an admin either is the one passed as parameter                                                   | getUser                       | Unit        | WB/ statement coverage |
| 98          | should retrieve user                                                                                                                            | getUser                       | Unit        | WB/ statement coverage |
| 99          | should return a group                                                                                                                           | createGroup                   | Unit        | WB/ statement coverage |
| 100         | should return a 400 error, request body does not contain all the necessary attributes                                                           | createGroup                   | Unit        | WB/ statement coverage |
| 101         | should return a 400 error, the group name passed in the request body represents an already existing group in the database                       | createGroup                   | Unit        | WB/ statement coverage |
| 102         | should return a 400 error, the group name passed in the request body is an empty string                                                         | createGroup                   | Unit        | WB/ statement coverage |
| 103         | should return a 400, because all users are already in a group or don't exist                                                                    | createGroup                   | Unit        | WB/ statement coverage |
| 104         | should return a 400, because one of the users email is an empty string                                                                          | createGroup                   | Unit        | WB/ statement coverage |
| 105         | should return a 400, because one of the users email is an not valid                                                                             | createGroup                   | Unit        | WB/ statement coverage |
| 106         | should return a group, but one user doesn't exist                                                                                               | createGroup                   | Unit        | WB/ statement coverage |
| 107         | should return a group, but one user is already in a group                                                                                       | createGroup                   | Unit        | WB/ statement coverage |
| 108         | should return error 400, user who calls the API is already in a group                                                                           | createGroup                   | Unit        | WB/ statement coverage |
| 109         | should return error 401, user who calls the API is not authenticated                                                                            | createGroup                   | Unit        | WB/ statement coverage |
| 110         | should return all groups                                                                                                                        | getGroups                     | Unit        | WB/ statement coverage |
| 111         | should return all groups                                                                                                                        | getGroups                     | Unit        | WB/ statement coverage |
| 112         | should return all groups                                                                                                                        | getGroups                     | Unit        | WB/ statement coverage |
| 113         | should return all groups                                                                                                                        | getGroups                     | Unit        | WB/ statement coverage |
| 114         | should return a 401 error, user is not admin                                                                                                    | getGroups                     | Unit        | WB/ statement coverage |
| 115         | should return a 400 error, group doesn't exist                                                                                                  | getGroup                      | Unit        | WB/ statement coverage |
| 116         | should return a 401 error, user in not an admin and he is not part of the group                                                                 | getGroup                      | Unit        | WB/ statement coverage |
| 117         | should return a group, user is admin                                                                                                            | getGroup                      | Unit        | WB/ statement coverage |
| 118         | should return a group, user is a part of the group                                                                                              | getGroup                      | Unit        | WB/ statement coverage |
| 119         | should add users to group                                                                                                                       | addToGroup                    | Unit        | WB/ statement coverage |
| 120         | should add one user to group, the other one doesn't exists                                                                                      | addToGroup                    | Unit        | WB/ statement coverage |
| 121         | should add one user to group, the other one is already in a group                                                                               | addToGroup                    | Unit        | WB/ statement coverage |
| 122         | should retrieve 400 error, request body does not contain all the necessary attributes                                                           | addToGroup                    | Unit        | WB/ statement coverage |
| 123         | should add retrieve 400 error, group name passed as a route parameter does not represent a group in the database                                | addToGroup                    | Unit        | WB/ statement coverage |
| 124         | should add retrieve 401 error, user is not an admin and is not in the group                                                                     | addToGroup                    | Unit        | WB/ statement coverage |
| 125         | should add retrieve 401 error, user is not an admin but use admin's route                                                                       | addToGroup                    | Unit        | WB/ statement coverage |
| 126         | should retive a 400 error, all the provided emails represent users that are already in a group or do not exist in the database                  | addToGroup                    | Unit        | WB/ statement coverage |
| 127         | should retrieve a 400 error, at least one of the member emails is not in a valid email format"                                                  | addToGroup                    | Unit        | WB/ statement coverage |
| 128         | should retrieve a 400 error, at least one of the member emails is an empty string                                                               | addToGroup                    | Unit        | WB/ statement coverage |
| 129         | should remove 2 users to group                                                                                                                  | removeFromGroup               | Unit        | WB/ statement coverage |
| 130         | should remove one user to group, the other one doesn't is in the group                                                                          | removeFromGroup               | Unit        | WB/ statement coverage |
| 131         | should remove one users to group, the other one doesn't exist                                                                                   | removeFromGroup               | Unit        | WB/ statement coverage |
| 132         | should retrieve 400 error, request body does not contain all the necessary attributes                                                           | removeFromGroup               | Unit        | WB/ statement coverage |
| 133         | should retrieve 400 error, group name passed as a route parameter does not represent a group in the database                                    | removeFromGroup               | Unit        | WB/ statement coverage |
| 134         | should retive a 400 error, all the provided emails represent users that are not in the group or do not exist in the database                    | removeFromGroup               | Unit        | WB/ statement coverage |
| 135         | should retrieve a 400 error, at least one of the member emails is not in a valid email format                                                   | removeFromGroup               | Unit        | WB/ statement coverage |
| 136         | should retrieve a 400 error, at least one of the member emails is an empty string                                                               | removeFromGroup               | Unit        | WB/ statement coverage |
| 137         | should retrieve a 400 error, the group contains only one member before deleting any user                                                        | removeFromGroup               | Unit        | WB/ statement coverage |
| 138         | should retrieve a 401 error, the user can't access in the group                                                                                 | removeFromGroup          Unit |             | WB/ statement coverage |
| 139         | should remove a user                                                                                                                            | deleteUser                    | Unit        | WB/ statement coverage |
| 140         | should remove a user who is in a group                                                                                                          | deleteUser                    | Unit        | WB/ statement coverage |
| 141         | should remove a user who is in a group and has 2 transactions                                                                                   | deleteUser                    | Unit        | WB/ statement coverage |
| 142         | should delete a user, the user is the last member in the group, so the group must be deleted                                                    | deleteUser                    | Unit        | WB/ statement coverage |
| 143         | should return a 400 error, the request body does not contain all the necessary attributes                                                       | deleteUser                    | Unit        | WB/ statement coverage |
| 144         | should return a 400 error, the email passed in the request body is an empty string                                                              | deleteUser                    | Unit        | WB/ statement coverage |
| 145         | should return a 400 error, the email passed in the request body is not in correct email format                                                  | deleteUser                    | Unit        | WB/ statement coverage |
| 146         | should return a 400 error, the email passed in the request body does not represent a user in the database                                       | deleteUser                    | Unit        | WB/ statement coverage |
| 147         | should return a 400 error, the email passed in the request body represents an admin                                                             | deleteUser                    | Unit        | WB/ statement coverage |
| 148         | should return a 401 error, the user is not an admin                                                                                             | deleteUser                    | Unit        | WB/ statement coverage |
| 148         | should retrieve error 400,the request body does not contain all the necessary attributes                                                        | deleteGroup                   | Unit        | WB/ statement coverage |
| 149         | should retrieve error 400,the request body in an empty string                                                                                   | deleteGroup                   | Unit        | WB/ statement coverage |
| 150         | should retrive an 400 error, the name passed in the request body does not represent a group in the database                                     | deleteGroup                   | Unit        | WB/ statement coverage |
| 151         | should retrive an 401 error, user who calls the API is not an admin                                                                             | deleteGroup                   | Unit        | WB/ statement coverage |
| 152         | should retrieve 401 error, user is not an admin                                                                                                 | getUsers                      | Integration | WB/ statement coverage |
| 153         | should retrieve list of all users                                                                                                               | getUsers                      | Integration | WB/ statement coverage |                                                                                                                               
| 154         | should return empty list if there are no users                                                                                                  | getUsers                      | Integration | WB/ statement coverage |
| 155         | should return error 400 if there are no users                                                                                                   | getUser                       | Integration | WB/ statement coverage |
| 156         | should return error 401 if user is not admin                                                                                                    | getUser                       | Integration | WB/ statement coverage |
| 157         | should retrieve object having user's attributes                                                                                                 | getUser                       | Integration | WB/ statement coverage |
| 158         | user not authenticated                                                                                                                          | createGroup                   | Integration | WB/ statement coverage |
| 159         | should retrieve object group                                                                                                                    | createGroup                   | Integration | WB/ statement coverage |
| 160         | should retrieve object group, but one user doesn't exist and one is already in a group                                                          | createGroup                   | Integration | WB/ statement coverage |
| 161         | should retrieve an error 400 because group name is already taken                                                                                | createGroup                   | Integration | WB/ statement coverage |
| 162         | should retrieve an error 400 because all the `memberEmails` either do not exist or are already in a group                                       | createGroup                   | Integration | WB/ statement coverage |
| 163         | should retrieve a group and the user who create the group has to be in members even if he is not in the membersEmail array                      | createGroup                   | Integration | WB/ statement coverage |
| 164         | should retrieve an error 400 because the user who create the group is already in an other group                                                 | createGroup                   | Integration | WB/ statement coverage |
| 165         | should retrieve an error 400 because request body does not contain name attributes                                                              | createGroup                   | Integration | WB/ statement coverage |
| 166         | should retrieve an error 400 because request body does not contain email attributes                                                             | createGroup                   | Integration | WB/ statement coverage |
| 167         | should retrieve an error 400 because at least on of the email has the wrong format                                                              | createGroup                   | Integration | WB/ statement coverage |
| 168         | should retrieve an error 400 because at least on of the email is an empty string                                                                | createGroup                   | Integration | WB/ statement coverage |
| 169         | should retrieve all groups                                                                                                                      | getGroups                     | Integration | WB/ statement coverage |
| 170         | should retrieve a 401 error beacuse user is not an Admin                                                                                        | getGroups                     | Integration | WB/ statement coverage |                                                                                                                               |                               |             |                        |
| 171         | should retrieve a group, the Admin is inside the group                                                                                          | getGroups                     | Integration | WB/ statement coverage |
| 172         | should retrieve a group, the Admin is NOT inside the group                                                                                      | getGroup                      | Integration | WB/ statement coverage |
| 173         | should retrieve a group, user is in the group                                                                                                   | getGroup                      | Integration | WB/ statement coverage |
| 174         | should retrieve a 400 error, user is NOT in the group                                                                                           | getGroup                      | Integration | WB/ statement coverage |
| 175         | should retrieve a 400 error, the grou doesn't exist                                                                                             | getGroup                      | Integration | WB/ statement coverage |
| 176         | should retrieve an error 401, because a user uses the admin route                                                                               | addToGroup                    | Integration | WB/ statement coverage |
| 177         | should retrieve an error 401, because a user is not an admin and is not part of the group                                                       | addToGroup                    | Integration | WB/ statement coverage |
| 178         | should retrieve an error 400, because user is not existing                                                                                      | addToGroup                    | Integration | WB/ statement coverage |
| 179         | should retrieve an error 400, because group is not existing                                                                                     | addToGroup                    | Integration | WB/ statement coverage |
| 180         | should retrieve an error 400, because body does not contain the necessary field                                                                 | addToGroup                    | Integration | WB/ statement coverage |
| 181         | should retrieve an error 400, because body contains at least one invalid email                                                                  | addToGroup                    | Integration | WB/ statement coverage |
| 182         | should retrieve an error 400, because body contains at least one void string as email                                                           | addToGroup                    | Integration | WB/ statement coverage |
| 182         | should retrieve an error 400, because users to add not exist or are already in another group                                                    | addToGroup                    | Integration | WB/ statement coverage |
| 183         | should retrieve 200, admin add two users to a group                                                                                             | addToGroup                    | Integration | WB/ statement coverage |
| 184         | should retrieve 200, user who is in a group add two users to the same group                                                                     | addToGroup                    | Integration | WB/ statement coverage |
| 185         | should retrieve 200, user who is in a group add 3 users to the same group                                                                       | addToGroup                    | Integration | WB/ statement coverage |
| 186         | should retrieve an error 401, because a user uses the admin route                                                                               | addToGroup                    | Integration | WB/ statement coverage |
| 187         | should retrieve an error 401, because a user is not an admin and is not part of the group                                                       | addToGroup                    | Integration | WB/ statement coverage |
| 188         | should retrieve an error 400, because user is not existing                                                                                      | addToGroup                    | Integration | WB/ statement coverage |
| 189         | should retrieve an error 400, because group is not existing                                                                                     | addToGroup                    | Integration | WB/ statement coverage |
| 190         | should retrieve an error 400, because body does not contain the necessary field                                                                 | addToGroup                    | Integration | WB/ statement coverage |
| 191         | should retrieve an error 400, because body contains at least one invalid email                                                                  | addToGroup                    | Integration | WB/ statement coverage |
| 192         | should retrieve an error 400, because body contains at least one void string as email                                                           | addToGroup                    | Integration | WB/ statement coverage |
| 193         | should retrieve an error 400, because users to add not exist or are already in another group                                                    | addToGroup                    | Integration | WB/ statement coverage |
| 194         | should retrieve 200, admin add two users to a group                                                                                             | addToGroup                    | Integration | WB/ statement coverage |
| 195         | should retrieve 200, user who is in a group add two users to the same group                                                                     | addToGroup                    | Integration | WB/ statement coverage |
| 196         | should retrieve 200, user who is in a group add 3 users to the same group,but one user is already in an another group and another doesn't exist | addToGroup                    | Integration | WB/ statement coverage |
| 197         | should retrieve an error 401, because a user uses the admin route                                                                               | removeFromGroup               | Integration | WB/ statement coverage |
| 198         | should retrieve an error 400, because user is not part of that group                                                                            | removeFromGroup               | Integration | WB/ statement coverage |
| 199         | should retrieve an error 400, because body does not contain the necessary field                                                                 | removeFromGroup               | Integration | WB/ statement coverage |
| 200         | should retrieve an error 400, because the name of the group in params doesn't represent any group                                               | removeFromGroup               | Integration | WB/ statement coverage |
| 201         | should retrieve an error 400, because body contains at least one invalid email                                                                  | removeFromGroup               | Integration | WB/ statement coverage |
| 202         | should retrieve an error 400, because body contains at least one void string as email                                                           | removeFromGroup               | Integration | WB/ statement coverage |
| 203         | should retrieve an error 400, because users to add is not in the group or doesn't exist                                                         | removeFromGroup               | Integration | WB/ statement coverage |
| 204         | should retrieve an error 400, because there is only one member in the group                                                                     | removeFromGroup               | Integration | WB/ statement coverage |
| 205         | should retrieve an 200, Admin delete 2 users from a group                                                                                       | removeFromGroup               | Integration | WB/ statement coverage |
| 206         | should retrieve an 200, user delete 2 users from a group                                                                                        | removeFromGroup               | Integration | WB/ statement coverage |
| 207         | should retrieve an 200, user try to delete 3 users from a group, but one doesn't exist and one is not in the group                              | removeFromGroup               | Integration | WB/ statement coverage |
| 208         | should retrieve an error 401, because user is not an Admin                                                                                      | deleteUser                    | Integration | WB/ statement coverage |
| 209         | should retrieve an error 400, because request body does not contain all the necessary attributes                                                | deleteUser                    | Integration | WB/ statement coverage |
| 210         | should retrieve an error 400, because email passed in the request body is an empty string                                                       | deleteUser                    | Integration | WB/ statement coverage |
| 211         | should retrieve an error 400, because email passed in the request body is not in correct email format                                           | deleteUser                    | Integration | WB/ statement coverage |
| 212         | should retrieve an error 400, because email passed in the request body does not exist                                                           | deleteUser                    | Integration | WB/ statement coverage |
| 213         | should retrieve 400 error, admin try to delete another admin                                                                                    | deleteUser                    | Integration | WB/ statement coverage |
| 214         | should retrieve 200, admin delete an user (who is in a group)                                                                                   | deleteUser                    | Integration | WB/ statement coverage |
| 215         | should retrieve 200, admin delete an user (who is the last in a group, the group must be deleted)                                               | deleteUser                    | Integration | WB/ statement coverage |
| 216         | should retrieve 200, admin delete an user (who has 2 transactions)                                                                              | deleteUser                    | Integration | WB/ statement coverage |
| 217         | should retrieve 200, admin delete an user (who has 1 transaction and is in a group)                                                             | deleteUser                    | Integration | WB/ statement coverage |
| 218         | should retrieve an error 400, because request body does not contain all the necessary attributes                                                | deleteGroup                   | Integration | WB/ statement coverage |
| 219         | should retrieve an error 400, because name passed in the request body is an empty string                                                        | deleteGroup                   | Integration | WB/ statement coverage |
| 220         | should retrieve an error 400, because name passed in the request body not exists                                                                | deleteGroup                   | Integration | WB/ statement coverage |
| 221         | should retrieve an error 401, because user is not an admin                                                                                      | deleteGroup                   | Integration | WB/ statement coverage |
| 222         | should retrieve 200, delete a group                                                                                                             | deleteGroup                   | Integration | WB/ statement coverage |
| 223         | Throws an error when the value of upTo and from query parameter is not in the format "YYYY-MM-DD"                                               | handleDateFilterParams        | Unit        | WB/ statement coverage |
| 224         | Throws an error when the value of upTo and from query parameter is not in the format "YYYY-MM-DD"                                               | handleDateFilterParams        | Integration | WB/ statement coverage |        
| 225         | Expired accessToken and (authType=Admin)                                                                                                        | verifyAuth                    | Unit        | WB/ statement coverage |
| 226         | Expired accessToken and (authType=Admin)                                                                                                        | verifyAuth                    | Integration | WB/ statement coverage |
| 227         | Expired accessToken and (authType=Group)                                                                                                        | verifyAuth                    | Unit        | WB/ statement coverage |
| 228         | Expired accessToken and (authType=Group)                                                                                                        | verifyAuth                    | Integration | WB/ statement coverage |
| 229         | Expired accessToken and (authType=Admin) invalid                                                                                                | verifyAuth                    | Unit        | WB/ statement coverage |
| 230         | Expired accessToken and (authType=Group) unauthorized                                                                                           | verifyAuth                    | Unit        | WB/ statement coverage |
| 229         | Expired accessToken and (authType=Admin) invalid                                                                                                | verifyAuth                    | Integration | WB/ statement coverage |
| 230         | Expired accessToken and (authType=Group) unauthorized                                                                                           | verifyAuth                    | Integration | WB/ statement coverage |

# Coverage



## Coverage of FR

<Report in the following table the coverage of  functional requirements (from official requirements) >

| Functional Requirements covered | Test(s)          | 
|---------------------------------|------------------| 
| FR11                            | 2-12             |             
| FR12                            | 25-31            | 
| FR12                            | 32-34            | 
| FR14                            | 13-24            | 
| FR15                            | 93-95, 152-154   | 
| FR16                            | 96-98, 155-157   | 
| FR17                            | 139-151, 208-222 | 
| FR21                            | 99-109, 158-168  | 
| FR22                            | 110-114, 169-171 | 
| FR23                            | 115-118, 172-175 | 
| FR24                            | 119-128, 176-196 | 
| FR26                            | 129-138, 197-207 | 
| FR28                            | 148-151, 218-222 | 
| FR31                            |                  | 
| FR32                            |                  | 
| FR33                            |                  | 
| FR34                            |                  | 
| FR35                            |                  | 
| FR36                            |                  | 
| FR37                            |                  | 
| FR38                            |                  | 
| FR41                            |                  | 
| FR42                            |                  | 
| FR43                            |                  | 
| FR44                            |                  | 
| FRy                             |                  | 
| FRy                             |                  | 
| FRy                             |                  | 
| FRy                             |                  | 
| ...                             |                  |



## Coverage white box

Report here the screenshot of coverage values obtained with jest-- coverage 



| File     | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s                                     |
|----------|---------|----------|---------|---------|-------------------------------------------------------|
| utils.js        |   96.15 |    94.79 |     100 |   96.15 | 186-188,198-202                 |
| auth.js  | 95      | 100      | 100     | 93.84   | 41,80,131,161                                         |
| users.js | 96.2    | 100      | 100     | 96.03   | 35,68,181,212,255,355,437,514,566                     |



# Test Report

<The goal of this document is to explain how the application was tested, detailing how the test cases were defined and what they cover>

# Contents

- [Dependency graph](#dependency-graph)

- [Integration approach](#integration-approach)

- [Tests](#tests)

- [Coverage](#Coverage)





# Dependency graph 

     <report the here the dependency graph of EzWallet>
    ![Dependency graph](images/DependencyGraph.png)
     
# Integration approach

    <Write here the integration sequence you adopted, in general terms (top down, bottom up, mixed) and as sequence
    (ex: step1: unit A, step 2: unit A+B, step 3: unit A+B+C, etc)> 
    <Some steps may  correspond to unit testing (ex step1 in ex above)>
    <One step will  correspond to API testing, or testing unit route.js>
| Integration Sequence: | bottom up      |    
|-----------------------|----------------|
| Steps                 |                |
| #1                    | utils.js       |
| #2                    | auth.js        |
| #3                    | users.js       |
| #4                    | controllers.js |




# Tests

   <in the table below list the test cases defined For each test report the object tested, the test level (API, integration, unit) and the technique used to define the test case  (BB/ eq partitioning, BB/ boundary, WB/ statement coverage, etc)>   <split the table if needed>


| test number | Test case name                                                                                                                                  | Object(s) tested              | Test level  | Technique used         |
|-------------|-------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------|-------------|------------------------|
| 2           | should successfully register                                                                                                                    | register                      | Unit a       | WB/ statement coverage |
| 3           | error 400: username undef                                                                                                                       | register                      | Unit        | WB/ statement coverage |
| 4           | error 400: password undef                                                                                                                       | register                      | Unit        | WB/ statement coverage |
| 5           | error 400: email empty                                                                                                                          | register                      | Unit        | WB/ statement coverage |
| 6           | error 400: username empty                                                                                                                       | register                      | Unit        | WB/ statement coverage |
| 7           | error 400: password empty                                                                                                                       | register                      | Unit        | WB/ statement coverage |
| 8           | error 400: password whitespace                                                                                                                  | register                      | Unit        | WB/ statement coverage |
| 9           | error 400: password missing                                                                                                                     | register                      | Unit        | WB/ statement coverage |
| 10          | error 400: invalid email format                                                                                                                 | register                      | Unit        | WB/ statement coverage |
| 11          | error 400:  username identifies an already existing user                                                                                        | register                      | Unit        | WB/ statement coverage |
| 12          | error 400: email  identifies an already existing user                                                                                           | register                      | Unit        | WB/ statement coverage |
| 13          | should successfully register                                                                                                                    | registerAdmin                 | Unit        | WB/ statement coverage |
| 14          | error 400: email undef                                                                                                                          | registerAdmin                 | Unit        | WB/ statement coverage |
| 15          | error 400: username undef                                                                                                                       | registerAdmin                 | Unit        | WB/ statement coverage |
| 16          | error 400: password undef                                                                                                                       | registerAdmin                 | Unit        | WB/ statement coverage |
| 17          | error 400: email empty                                                                                                                          | registerAdmin                 | Unit        | WB/ statement coverage |
| 18          | error 400: username empty                                                                                                                       | registerAdmin                 | Unit        | WB/ statement coverage |
| 19          | error 400: password empty                                                                                                                       | registerAdmin                 | Unit        | WB/ statement coverage |
| 20          | error 400: password whitespace                                                                                                                  | registerAdmin                 | Unit        | WB/ statement coverage |
| 21          | error 400: password missing                                                                                                                     | registerAdmin                 | Unit        | WB/ statement coverage |
| 22          | error 400: invalid email forma                                                                                                                  | registerAdmin                 | Unit        | WB/ statement coverage |
| 23          | error 400:  username identifies an already existing user                                                                                        | registerAdmin                 | Unit        | WB/ statement coverage |
| 24          | error 400: email  identifies an already existing user                                                                                           | registerAdmin                 | Unit        | WB/ statement coverage |
| 25          | login successfully                                                                                                                              | login                         | Unit        | WB/ statement coverage |
| 26          | 400 error if any necessary attribute is missing                                                                                                 | login                         | Unit        | WB/ statement coverage |
| 27          | 400 error if any parameter is an empty string                                                                                                   | login                         | Unit        | WB/ statement coverage |
| 28          | 400 error if any parameter is A whitespace                                                                                                      | login                         | Unit        | WB/ statement coverage |
| 29          | 400 error if the email is not in a valid format                                                                                                 | login                         | Unit        | WB/ statement coverage |
| 30          | 400 error if the email does not identify a user in the database                                                                                 | login                         | Unit        | WB/ statement coverage |
| 31          | 400 error if the password is wrong                                                                                                              | login                         | Unit        | WB/ statement coverage |
| 32          | should log out the user and return a success message                                                                                            | logout                        | Unit        | WB/ statement coverage |
| 33          | should return a 400 error if the request does not have a refresh token in the cookies                                                           | logout                        | Unit        | WB/ statement coverage |
| 34          | should return a 400 error if the refresh token does not represent a user in the database                                                        | logout                        | Unit        | WB/ statement coverage |
| 35          | returns the correct date filter object when `date` parameter is provided                                                                        | handleDateFilterParams        | Integration | WB/ statement coverage |
| 36          | Returns a date object with $gte attribute when "from" query parameter is provided                                                               | handleDateFilterParams        | Integration | WB/ statement coverage |
| 37          | Returns a date object with $lte attribute when "upTo" query parameter is provided                                                               | handleDateFilterParams        | Integration | WB/ statement coverage |
| 38          | Returns a date object with $gte and $lte attributes when both "from" and "upTo" query parameters are provided                                   | handleDateFilterParams        | Integration | WB/ statement coverage |
| 39          | Returns an empty object when no query parameter is provided                                                                                     | handleDateFilterParams        | Integration | WB/ statement coverage |
| 40          | Throws an error when "date" query parameter is provided with "upTo"                                                                             | handleDateFilterParams        | Integration | WB/ statement coverage |
| 41          | Throws an error when "date" query parameter is provided with "from"                                                                             | handleDateFilterParams        | Integration | WB/ statement coverage |
| 42          | Throws an error when "date" query parameter is provided with "from" and "upTo"                                                                  | handleDateFilterParams        | Integration | WB/ statement coverage |
| 43          | Throws an error when the value of any query parameter is not in the format "YYYY-MM-DD"                                                         | handleDateFilterParams        | Integration | WB/ statement coverage |
| 44          | Should return true in case authType=Simple                                                                                                      | verifyAuth                    | Integration | WB/ statement coverage |
| 45          | Should return false in case of missing username                                                                                                 | verifyAuth                    | Integration | WB/ statement coverage |
| 46          | Should return false in case of missing role                                                                                                     | verifyAuth                    | Integration | WB/ statement coverage |
| 47          | Should return false in case of missing email                                                                                                    | verifyAuth                    | Integration | WB/ statement coverage |
| 48          | Should return that the users are mismatched in case of inconsistent tokens                                                                      | verifyAuth                    | Integration | WB/ statement coverage |
| 49          | Should return true in case of authorized User                                                                                                   | verifyAuth                    | Integration | WB/ statement coverage |
| 50          | Should return that you cannot access the info of another user                                                                                   | verifyAuth                    | Integration | WB/ statement coverage |
| 51          | Should return true in case of authorized Admin                                                                                                  | verifyAuth                    | Integration | WB/ statement coverage |
| 52          | Should return false in case of unauthorized Admin                                                                                               | verifyAuth                    | Integration | WB/ statement coverage |
| 53          | Group: authorized                                                                                                                               | verifyAuth                    | Integration | WB/ statement coverage |
| 54          | Group: not authorized                                                                                                                           | verifyAuth                    | Integration | WB/ statement coverage |
| 55          | Expired accessToken and valid simple authentication (authType=Simple)                                                                           | verifyAuth                    | Integration | WB/ statement coverage |
| 56          | Simple: both access and refresh token expired                                                                                                   | verifyAuth                    | Integration | WB/ statement coverage |
| 57          | Returns an empty object when no query parameter is provided                                                                                     | handleAmountFilterParams      | Integration | WB/ statement coverage |
| 58          | Returns an amount object with $gte attribute when "min" query parameter is provided                                                             | handleAmountFilterParams      | Integration | WB/ statement coverage |
| 59          | Returns an amount object with $lte attribute when "max" query parameter is provided                                                             | handleAmountFilterParams      | Integration | WB/ statement coverage |
| 60          | Returns an amount object with $lte attribute when "max" query parameter is provided and it is floating point                                    | handleAmountFilterParams      | Integration | WB/ statement coverage |
| 61          | Returns an amount object with $gte and $lte attributes when both "min" and "max" query parameters are provided                                  | handleAmountFilterParams      | Integration | WB/ statement coverage |
| 62          | Throws an error when the value of any query parameter is not a numerical value                                                                  | handleAmountFilterParams      | Integration | WB/ statement coverage |
| 63          | should not raise an error when the min is bigger that max                                                                                       | handleAmountFilterParams      | Integration | WB/ statement coverage |
| 64          | returns the correct date filter object when `date` parameter is provided                                                                        | handleDateFilterParams        | Unit        | WB/ statement coverage |
| 65          | Returns a date object with $gte attribute when "from" query parameter is provided                                                               | handleDateFilterParams        | Unit        | WB/ statement coverage |
| 66          | Returns a date object with $lte attribute when "upTo" query parameter is provided                                                               | handleDateFilterParams        | Unit        | WB/ statement coverage |
| 67          | Returns a date object with $gte and $lte attributes when both "from" and "upTo" query parameters are provided                                   | handleDateFilterParams        | Unit        | WB/ statement coverage |
| 68          | Returns an empty object when no query parameter is provided                                                                                     | handleDateFilterParams        | Unit        | WB/ statement coverage |
| 69          | Throws an error when "date" query parameter is provided with "upTo"                                                                             | handleDateFilterParams        | Unit        | WB/ statement coverage |
| 70          | Throws an error when "date" query parameter is provided with "from"                                                                             | handleDateFilterParams        | Unit        | WB/ statement coverage |
| 71          | Throws an error when "date" query parameter is provided with "from" and "upTo"                                                                  | handleDateFilterParams        | Unit        | WB/ statement coverage |
| 72          | Throws an error when the value of any query parameter is not in the format "YYYY-MM-DD"                                                         | handleDateFilterParams        | Unit        | WB/ statement coverage |
| 73          | Should return true in case authType=Simple                                                                                                      | verifyAuth                    | Unit        | WB/ statement coverage |
| 74          | Should return false in case of missing username                                                                                                 | verifyAuth                    | Unit        | WB/ statement coverage |
| 75          | Should return false in case of missing role                                                                                                     | verifyAuth                    | Unit        | WB/ statement coverage |
| 76          | Should return false in case of missing email                                                                                                    | verifyAuth                    | Unit        | WB/ statement coverage |
| 77          | Should return that the users are mismatched in case of inconsistent tokens                                                                      | verifyAuth                    | Unit        | WB/ statement coverage |
| 78          | Should return true in case of authorized User                                                                                                   | verifyAuth                    | Unit        | WB/ statement coverage |
| 79          | Should return that you cannot access the info of another user                                                                                   | verifyAuth                    | Unit        | WB/ statement coverage |
| 80          | Should return true in case of authorized Admin                                                                                                  | verifyAuth                    | Unit        | WB/ statement coverage |
| 81          | Should return false in case of unauthorized Admin                                                                                               | verifyAuth                    | Unit        | WB/ statement coverage |
| 82          | Group: authorized                                                                                                                               | verifyAuth                    | Unit        | WB/ statement coverage |
| 83          | Group: not authorized                                                                                                                           | verifyAuth                    | Unit        | WB/ statement coverage |
| 84          | Expired accessToken and valid simple authentication (authType=Simple)                                                                           | verifyAuth                    | Unit        | WB/ statement coverage |
| 85          | Simple: both access and refresh token expired                                                                                                   | verifyAuth                    | Unit        | WB/ statement coverage |
| 86          | Returns an empty object when no query parameter is provided                                                                                     | handleAmountFilterParams      | Unit        | WB/ statement coverage |
| 87          | Returns an amount object with $gte attribute when "min" query parameter is provided                                                             | handleAmountFilterParams      | Unit        | WB/ statement coverage |
| 88          | Returns an amount object with $lte attribute when "max" query parameter is provided                                                             | handleAmountFilterParams      | Unit        | WB/ statement coverage |
| 89          | Returns an amount object with $lte attribute when "max" query parameter is provided and it is floating point                                    | handleAmountFilterParams      | Unit        | WB/ statement coverage |
| 90          | Returns an amount object with $gte and $lte attributes when both "min" and "max" query parameters are provided                                  | handleAmountFilterParams      | Unit        | WB/ statement coverage |
| 91          | Throws an error when the value of any query parameter is not a numerical value                                                                  | handleAmountFilterParams      | Unit        | WB/ statement coverage |
| 92          | should not raise an error when the min is bigger that max                                                                                       | handleAmountFilterParams      | Unit        | WB/ statement coverage |
| 93          | should return empty list if there are no users                                                                                                  | getUsers                      | Unit        | WB/ statement coverage |
| 94          | should return 401 error, user is no an admin                                                                                                    | getUsers                      | Unit        | WB/ statement coverage |
| 95          | should retrieve list of all users                                                                                                               | getUsers                      | Unit        | WB/ statement coverage |
| 96          | should return an error 400 becuase user doesn't exist                                                                                           | getUser                       | Unit        | WB/ statement coverage |
| 97          | should return an error 401 becuase user is not an admin either is the one passed as parameter                                                   | getUser                       | Unit        | WB/ statement coverage |
| 98          | should retrieve user                                                                                                                            | getUser                       | Unit        | WB/ statement coverage |
| 99          | should return a group                                                                                                                           | createGroup                   | Unit        | WB/ statement coverage |
| 100         | should return a 400 error, request body does not contain all the necessary attributes                                                           | createGroup                   | Unit        | WB/ statement coverage |
| 101         | should return a 400 error, the group name passed in the request body represents an already existing group in the database                       | createGroup                   | Unit        | WB/ statement coverage |
| 102         | should return a 400 error, the group name passed in the request body is an empty string                                                         | createGroup                   | Unit        | WB/ statement coverage |
| 103         | should return a 400, because all users are already in a group or don't exist                                                                    | createGroup                   | Unit        | WB/ statement coverage |
| 104         | should return a 400, because one of the users email is an empty string                                                                          | createGroup                   | Unit        | WB/ statement coverage |
| 105         | should return a 400, because one of the users email is an not valid                                                                             | createGroup                   | Unit        | WB/ statement coverage |
| 106         | should return a group, but one user doesn't exist                                                                                               | createGroup                   | Unit        | WB/ statement coverage |
| 107         | should return a group, but one user is already in a group                                                                                       | createGroup                   | Unit        | WB/ statement coverage |
| 108         | should return error 400, user who calls the API is already in a group                                                                           | createGroup                   | Unit        | WB/ statement coverage |
| 109         | should return error 401, user who calls the API is not authenticated                                                                            | createGroup                   | Unit        | WB/ statement coverage |
| 110         | should return all groups                                                                                                                        | getGroups                     | Unit        | WB/ statement coverage |
| 111         | should return all groups                                                                                                                        | getGroups                     | Unit        | WB/ statement coverage |
| 112         | should return all groups                                                                                                                        | getGroups                     | Unit        | WB/ statement coverage |
| 113         | should return all groups                                                                                                                        | getGroups                     | Unit        | WB/ statement coverage |
| 114         | should return a 401 error, user is not admin                                                                                                    | getGroups                     | Unit        | WB/ statement coverage |
| 115         | should return a 400 error, group doesn't exist                                                                                                  | getGroup                      | Unit        | WB/ statement coverage |
| 116         | should return a 401 error, user in not an admin and he is not part of the group                                                                 | getGroup                      | Unit        | WB/ statement coverage |
| 117         | should return a group, user is admin                                                                                                            | getGroup                      | Unit        | WB/ statement coverage |
| 118         | should return a group, user is a part of the group                                                                                              | getGroup                      | Unit        | WB/ statement coverage |
| 119         | should add users to group                                                                                                                       | addToGroup                    | Unit        | WB/ statement coverage |
| 120         | should add one user to group, the other one doesn't exists                                                                                      | addToGroup                    | Unit        | WB/ statement coverage |
| 121         | should add one user to group, the other one is already in a group                                                                               | addToGroup                    | Unit        | WB/ statement coverage |
| 122         | should retrieve 400 error, request body does not contain all the necessary attributes                                                           | addToGroup                    | Unit        | WB/ statement coverage |
| 123         | should add retrieve 400 error, group name passed as a route parameter does not represent a group in the database                                | addToGroup                    | Unit        | WB/ statement coverage |
| 124         | should add retrieve 401 error, user is not an admin and is not in the group                                                                     | addToGroup                    | Unit        | WB/ statement coverage |
| 125         | should add retrieve 401 error, user is not an admin but use admin's route                                                                       | addToGroup                    | Unit        | WB/ statement coverage |
| 126         | should retive a 400 error, all the provided emails represent users that are already in a group or do not exist in the database                  | addToGroup                    | Unit        | WB/ statement coverage |
| 127         | should retrieve a 400 error, at least one of the member emails is not in a valid email format"                                                  | addToGroup                    | Unit        | WB/ statement coverage |
| 128         | should retrieve a 400 error, at least one of the member emails is an empty string                                                               | addToGroup                    | Unit        | WB/ statement coverage |
| 129         | should remove 2 users to group                                                                                                                  | removeFromGroup               | Unit        | WB/ statement coverage |
| 130         | should remove one user to group, the other one doesn't is in the group                                                                          | removeFromGroup               | Unit        | WB/ statement coverage |
| 131         | should remove one users to group, the other one doesn't exist                                                                                   | removeFromGroup               | Unit        | WB/ statement coverage |
| 132         | should retrieve 400 error, request body does not contain all the necessary attributes                                                           | removeFromGroup               | Unit        | WB/ statement coverage |
| 133         | should retrieve 400 error, group name passed as a route parameter does not represent a group in the database                                    | removeFromGroup               | Unit        | WB/ statement coverage |
| 134         | should retive a 400 error, all the provided emails represent users that are not in the group or do not exist in the database                    | removeFromGroup               | Unit        | WB/ statement coverage |
| 135         | should retrieve a 400 error, at least one of the member emails is not in a valid email format                                                   | removeFromGroup               | Unit        | WB/ statement coverage |
| 136         | should retrieve a 400 error, at least one of the member emails is an empty string                                                               | removeFromGroup               | Unit        | WB/ statement coverage |
| 137         | should retrieve a 400 error, the group contains only one member before deleting any user                                                        | removeFromGroup               | Unit        | WB/ statement coverage |
| 138         | should retrieve a 401 error, the user can't access in the group                                                                                 | removeFromGroup          Unit |             | WB/ statement coverage |
| 139         | should remove a user                                                                                                                            | deleteUser                    | Unit        | WB/ statement coverage |
| 140         | should remove a user who is in a group                                                                                                          | deleteUser                    | Unit        | WB/ statement coverage |
| 141         | should remove a user who is in a group and has 2 transactions                                                                                   | deleteUser                    | Unit        | WB/ statement coverage |
| 142         | should delete a user, the user is the last member in the group, so the group must be deleted                                                    | deleteUser                    | Unit        | WB/ statement coverage |
| 143         | should return a 400 error, the request body does not contain all the necessary attributes                                                       | deleteUser                    | Unit        | WB/ statement coverage |
| 144         | should return a 400 error, the email passed in the request body is an empty string                                                              | deleteUser                    | Unit        | WB/ statement coverage |
| 145         | should return a 400 error, the email passed in the request body is not in correct email format                                                  | deleteUser                    | Unit        | WB/ statement coverage |
| 146         | should return a 400 error, the email passed in the request body does not represent a user in the database                                       | deleteUser                    | Unit        | WB/ statement coverage |
| 147         | should return a 400 error, the email passed in the request body represents an admin                                                             | deleteUser                    | Unit        | WB/ statement coverage |
| 148         | should return a 401 error, the user is not an admin                                                                                             | deleteUser                    | Unit        | WB/ statement coverage |
| 148         | should retrieve error 400,the request body does not contain all the necessary attributes                                                        | deleteGroup                   | Unit        | WB/ statement coverage |
| 149         | should retrieve error 400,the request body in an empty string                                                                                   | deleteGroup                   | Unit        | WB/ statement coverage |
| 150         | should retrive an 400 error, the name passed in the request body does not represent a group in the database                                     | deleteGroup                   | Unit        | WB/ statement coverage |
| 151         | should retrive an 401 error, user who calls the API is not an admin                                                                             | deleteGroup                   | Unit        | WB/ statement coverage |
| 152         | should retrieve 401 error, user is not an admin                                                                                                 | getUsers                      | Integration | WB/ statement coverage |
| 153         | should retrieve list of all users                                                                                                               | getUsers                      | Integration | WB/ statement coverage |                                                                                                                               
| 154         | should return empty list if there are no users                                                                                                  | getUsers                      | Integration | WB/ statement coverage |
| 155         | should return error 400 if there are no users                                                                                                   | getUser                       | Integration | WB/ statement coverage |
| 156         | should return error 401 if user is not admin                                                                                                    | getUser                       | Integration | WB/ statement coverage |
| 157         | should retrieve object having user's attributes                                                                                                 | getUser                       | Integration | WB/ statement coverage |
| 158         | user not authenticated                                                                                                                          | createGroup                   | Integration | WB/ statement coverage |
| 159         | should retrieve object group                                                                                                                    | createGroup                   | Integration | WB/ statement coverage |
| 160         | should retrieve object group, but one user doesn't exist and one is already in a group                                                          | createGroup                   | Integration | WB/ statement coverage |
| 161         | should retrieve an error 400 because group name is already taken                                                                                | createGroup                   | Integration | WB/ statement coverage |
| 162         | should retrieve an error 400 because all the `memberEmails` either do not exist or are already in a group                                       | createGroup                   | Integration | WB/ statement coverage |
| 163         | should retrieve a group and the user who create the group has to be in members even if he is not in the membersEmail array                      | createGroup                   | Integration | WB/ statement coverage |
| 164         | should retrieve an error 400 because the user who create the group is already in an other group                                                 | createGroup                   | Integration | WB/ statement coverage |
| 165         | should retrieve an error 400 because request body does not contain name attributes                                                              | createGroup                   | Integration | WB/ statement coverage |
| 166         | should retrieve an error 400 because request body does not contain email attributes                                                             | createGroup                   | Integration | WB/ statement coverage |
| 167         | should retrieve an error 400 because at least on of the email has the wrong format                                                              | createGroup                   | Integration | WB/ statement coverage |
| 168         | should retrieve an error 400 because at least on of the email is an empty string                                                                | createGroup                   | Integration | WB/ statement coverage |
| 169         | should retrieve all groups                                                                                                                      | getGroups                     | Integration | WB/ statement coverage |
| 170         | should retrieve a 401 error beacuse user is not an Admin                                                                                        | getGroups                     | Integration | WB/ statement coverage |                                                                                                                               |                               |             |                        |
| 171         | should retrieve a group, the Admin is inside the group                                                                                          | getGroups                     | Integration | WB/ statement coverage |
| 172         | should retrieve a group, the Admin is NOT inside the group                                                                                      | getGroup                      | Integration | WB/ statement coverage |
| 173         | should retrieve a group, user is in the group                                                                                                   | getGroup                      | Integration | WB/ statement coverage |
| 174         | should retrieve a 400 error, user is NOT in the group                                                                                           | getGroup                      | Integration | WB/ statement coverage |
| 175         | should retrieve a 400 error, the grou doesn't exist                                                                                             | getGroup                      | Integration | WB/ statement coverage |
| 176         | should retrieve an error 401, because a user uses the admin route                                                                               | addToGroup                    | Integration | WB/ statement coverage |
| 177         | should retrieve an error 401, because a user is not an admin and is not part of the group                                                       | addToGroup                    | Integration | WB/ statement coverage |
| 178         | should retrieve an error 400, because user is not existing                                                                                      | addToGroup                    | Integration | WB/ statement coverage |
| 179         | should retrieve an error 400, because group is not existing                                                                                     | addToGroup                    | Integration | WB/ statement coverage |
| 180         | should retrieve an error 400, because body does not contain the necessary field                                                                 | addToGroup                    | Integration | WB/ statement coverage |
| 181         | should retrieve an error 400, because body contains at least one invalid email                                                                  | addToGroup                    | Integration | WB/ statement coverage |
| 182         | should retrieve an error 400, because body contains at least one void string as email                                                           | addToGroup                    | Integration | WB/ statement coverage |
| 182         | should retrieve an error 400, because users to add not exist or are already in another group                                                    | addToGroup                    | Integration | WB/ statement coverage |
| 183         | should retrieve 200, admin add two users to a group                                                                                             | addToGroup                    | Integration | WB/ statement coverage |
| 184         | should retrieve 200, user who is in a group add two users to the same group                                                                     | addToGroup                    | Integration | WB/ statement coverage |
| 185         | should retrieve 200, user who is in a group add 3 users to the same group                                                                       | addToGroup                    | Integration | WB/ statement coverage |
| 186         | should retrieve an error 401, because a user uses the admin route                                                                               | addToGroup                    | Integration | WB/ statement coverage |
| 187         | should retrieve an error 401, because a user is not an admin and is not part of the group                                                       | addToGroup                    | Integration | WB/ statement coverage |
| 188         | should retrieve an error 400, because user is not existing                                                                                      | addToGroup                    | Integration | WB/ statement coverage |
| 189         | should retrieve an error 400, because group is not existing                                                                                     | addToGroup                    | Integration | WB/ statement coverage |
| 190         | should retrieve an error 400, because body does not contain the necessary field                                                                 | addToGroup                    | Integration | WB/ statement coverage |
| 191         | should retrieve an error 400, because body contains at least one invalid email                                                                  | addToGroup                    | Integration | WB/ statement coverage |
| 192         | should retrieve an error 400, because body contains at least one void string as email                                                           | addToGroup                    | Integration | WB/ statement coverage |
| 193         | should retrieve an error 400, because users to add not exist or are already in another group                                                    | addToGroup                    | Integration | WB/ statement coverage |
| 194         | should retrieve 200, admin add two users to a group                                                                                             | addToGroup                    | Integration | WB/ statement coverage |
| 195         | should retrieve 200, user who is in a group add two users to the same group                                                                     | addToGroup                    | Integration | WB/ statement coverage |
| 196         | should retrieve 200, user who is in a group add 3 users to the same group,but one user is already in an another group and another doesn't exist | addToGroup                    | Integration | WB/ statement coverage |
| 197         | should retrieve an error 401, because a user uses the admin route                                                                               | removeFromGroup               | Integration | WB/ statement coverage |
| 198         | should retrieve an error 400, because user is not part of that group                                                                            | removeFromGroup               | Integration | WB/ statement coverage |
| 199         | should retrieve an error 400, because body does not contain the necessary field                                                                 | removeFromGroup               | Integration | WB/ statement coverage |
| 200         | should retrieve an error 400, because the name of the group in params doesn't represent any group                                               | removeFromGroup               | Integration | WB/ statement coverage |
| 201         | should retrieve an error 400, because body contains at least one invalid email                                                                  | removeFromGroup               | Integration | WB/ statement coverage |
| 202         | should retrieve an error 400, because body contains at least one void string as email                                                           | removeFromGroup               | Integration | WB/ statement coverage |
| 203         | should retrieve an error 400, because users to add is not in the group or doesn't exist                                                         | removeFromGroup               | Integration | WB/ statement coverage |
| 204         | should retrieve an error 400, because there is only one member in the group                                                                     | removeFromGroup               | Integration | WB/ statement coverage |
| 205         | should retrieve an 200, Admin delete 2 users from a group                                                                                       | removeFromGroup               | Integration | WB/ statement coverage |
| 206         | should retrieve an 200, user delete 2 users from a group                                                                                        | removeFromGroup               | Integration | WB/ statement coverage |
| 207         | should retrieve an 200, user try to delete 3 users from a group, but one doesn't exist and one is not in the group                              | removeFromGroup               | Integration | WB/ statement coverage |
| 208         | should retrieve an error 401, because user is not an Admin                                                                                      | deleteUser                    | Integration | WB/ statement coverage |
| 209         | should retrieve an error 400, because request body does not contain all the necessary attributes                                                | deleteUser                    | Integration | WB/ statement coverage |
| 210         | should retrieve an error 400, because email passed in the request body is an empty string                                                       | deleteUser                    | Integration | WB/ statement coverage |
| 211         | should retrieve an error 400, because email passed in the request body is not in correct email format                                           | deleteUser                    | Integration | WB/ statement coverage |
| 212         | should retrieve an error 400, because email passed in the request body does not exist                                                           | deleteUser                    | Integration | WB/ statement coverage |
| 213         | should retrieve 400 error, admin try to delete another admin                                                                                    | deleteUser                    | Integration | WB/ statement coverage |
| 214         | should retrieve 200, admin delete an user (who is in a group)                                                                                   | deleteUser                    | Integration | WB/ statement coverage |
| 215         | should retrieve 200, admin delete an user (who is the last in a group, the group must be deleted)                                               | deleteUser                    | Integration | WB/ statement coverage |
| 216         | should retrieve 200, admin delete an user (who has 2 transactions)                                                                              | deleteUser                    | Integration | WB/ statement coverage |
| 217         | should retrieve 200, admin delete an user (who has 1 transaction and is in a group)                                                             | deleteUser                    | Integration | WB/ statement coverage |
| 218         | should retrieve an error 400, because request body does not contain all the necessary attributes                                                | deleteGroup                   | Integration | WB/ statement coverage |
| 219         | should retrieve an error 400, because name passed in the request body is an empty string                                                        | deleteGroup                   | Integration | WB/ statement coverage |
| 220         | should retrieve an error 400, because name passed in the request body not exists                                                                | deleteGroup                   | Integration | WB/ statement coverage |
| 221         | should retrieve an error 401, because user is not an admin                                                                                      | deleteGroup                   | Integration | WB/ statement coverage |
| 222         | should retrieve 200, delete a group                                                                                                             | deleteGroup                   | Integration | WB/ statement coverage |
| 223         | Throws an error when the value of upTo and from query parameter is not in the format "YYYY-MM-DD"                                               | handleDateFilterParams        | Unit        | WB/ statement coverage |
| 224         | Throws an error when the value of upTo and from query parameter is not in the format "YYYY-MM-DD"                                               | handleDateFilterParams        | Integration | WB/ statement coverage |        
| 225         | Expired accessToken and (authType=Admin)                                                                                                        | verifyAuth                    | Unit        | WB/ statement coverage |
| 226         | Expired accessToken and (authType=Admin)                                                                                                        | verifyAuth                    | Integration | WB/ statement coverage |
| 227         | Expired accessToken and (authType=Group)                                                                                                        | verifyAuth                    | Unit        | WB/ statement coverage |
| 228         | Expired accessToken and (authType=Group)                                                                                                        | verifyAuth                    | Integration | WB/ statement coverage |
| 229         | Expired accessToken and (authType=Admin) invalid                                                                                                | verifyAuth                    | Unit        | WB/ statement coverage |
| 230         | Expired accessToken and (authType=Group) unauthorized                                                                                           | verifyAuth                    | Unit        | WB/ statement coverage |
| 229         | Expired accessToken and (authType=Admin) invalid                                                                                                | verifyAuth                    | Integration | WB/ statement coverage |
| 230         | Expired accessToken and (authType=Group) unauthorized                                                                                           | verifyAuth                    | Integration | WB/ statement coverage |
| 230         | Expired accessToken and (authType=Group) unauthorized                                                                                           | verifyAuth                    | Integration | WB/ statement coverage |
| 231         | Expired accessToken and (authType=Group) unauthorized                                                                                           | verifyAuth                    | Integration | WB/ statement coverage |
| 232 | Category Added Correctly            | createCategory | Unit | WB/ statement coverage |
| 233 | Generic Error                       | createCategory | Unit | WB/ statement coverage |
| 234 | Error during categories.save        | createCategory | Unit | WB/ statement coverage |
| 235 | Category already exists             | createCategory | Unit | WB/ statement coverage |
| 236 | Missing attribute in request        | createCategory | Unit | WB/ statement coverage |
| 237 | Empty field in request              | createCategory | Unit | WB/ statement coverage |
| 238 | User not authenticated              | createCategory | Unit | WB/ statement coverage |
| 239 | Generic Error                       | updateCategory | Unit | WB/ statement coverage |
| 240 | User not authenticated              | updateCategory | Unit | WB/ statement coverage |
| 241 | Missing attribute in request        | updateCategory | Unit | WB/ statement coverage |
| 242 | Empty field in request              | updateCategory | Unit | WB/ statement coverage |
| 243 | Old category doesn't exist in database | updateCategory | Unit | WB/ statement coverage |
| 244 | The new category is already in database | updateCategory | Unit | WB/ statement coverage |
| 245 | New category has not been saved properly | updateCategory | Unit | WB/ statement coverage |
| 246 | Category updated with oldType = newType | updateCategory | Unit | WB/ statement coverage |
| 247 | Category updated with oldType!=newType | updateCategory | Unit | WB/ statement coverage |
| 248 | Admin Not authenticated             | getCategories  | Unit | WB/ statement coverage |
| 249 | Generic Error                       | getCategories  | Unit | WB/ statement coverage |
| 250 | Categories retrieved                | getCategories  | Unit | WB/ statement coverage |
| 251 | Transaction Created Successfully    | createTransaction | Unit | WB/ statement coverage |
| 252 | Error in transactions.save          | createTransaction | Unit | WB/ statement coverage |
| 253 | Not Authorized to Access Another User's Info | createTransaction | Unit | WB/ statement coverage |
| 254 | Generic Error                       | createTransaction | Unit | WB/ statement coverage |
| 255 | Missing Attribute in Request        | createTransaction | Unit | WB/ statement coverage |
| 256 | Empty Attribute in Request          | createTransaction | Unit | WB/ statement coverage |
| 257 | Non-existing Category               | createTransaction | Unit | WB/ statement coverage |
| 258 | User in the params doesn't exists   | createTransaction | Unit | WB/ statement coverage |
| 259 | User in the body request doesn't exists | createTransaction | Unit | WB/ statement coverage |
| 260 | Invalid Amount                      | createTransaction | Unit | WB/ statement coverage |
| 261 | Cannot Create Transaction for Another User | createTransaction | Unit | WB/ statement coverage |
| 262 | Non-Admin User                      | getAllTransactions | Unit | WB/ statement coverage |
| 263 | Generic Error                       | getAllTransactions | Unit | WB/ statement coverage |
| 264 | Return All Transactions             | getAllTransactions | Unit | WB/ statement coverage |
| 265 | Throw Error in transactions.aggregate | getAllTransactions | Unit | WB/ statement coverage |
| 266 | Admin Authentication Failure for Admin path | getTransactionsByUser | Unit | WB/ statement coverage |
| 267 | Generic Error                       | getTransactionsByUser | Unit | WB/ statement coverage |
| 268 | User does not exist for Admin path  | getTransactionsByUser | Unit | WB/ statement coverage |
| 269 | Successful aggregation for Admin path | getTransactionsByUser | Unit | WB/ statement coverage |
| 270 | Error during aggregation for Admin path | getTransactionsByUser | Unit | WB/ statement coverage |
| 271 | User Authentication failure for User path | getTransactionsByUser | Unit | WB/ statement coverage |
| 272 | User does not exist for User path   | getTransactionsByUser | Unit | WB/ statement coverage |
| 273 | Successful aggregation for User path | getTransactionsByUser | Unit | WB/ statement coverage |
| 274 | Error in transactions.aggregate for User path | getTransactionsByUser | Unit | WB/ statement coverage |
| 275 | Admin Authentication Failure for Admin path | getTransactionsByUserByCategory | Unit | WB/ statement coverage |
| 276 | Generic Error                       | getTransactionsByUserByCategory | Unit | WB/ statement coverage |
| 277 | User does not exist for Admin path  | getTransactionsByUserByCategory | Unit | WB/ statement coverage |
| 278 | Category does not exist for Admin path | getTransactionsByUserByCategory | Unit | WB/ statement coverage |
| 279 | Successful aggregation for Admin path | getTransactionsByUserByCategory | Unit | WB/ statement coverage |
| 280 | Error in transactions.aggregate for Admin path | getTransactionsByUserByCategory | Unit | WB/ statement coverage |
| 281 | User Authentication Failure for User path | getTransactionsByUserByCategory | Unit | WB/ statement coverage |
| 282 | User does not exist for User path   | getTransactionsByUserByCategory | Unit | WB/ statement coverage |
| 283 | Category does not exist for User path | getTransactionsByUserByCategory | Unit | WB/ statement coverage |
| 284 | Successful aggregation for User path | getTransactionsByUserByCategory | Unit | WB/ statement coverage |
| 285 | Error in transactions.aggregate for User path | getTransactionsByUserByCategory | Unit | WB/ statement coverage |
| 286 | Admin Authentication Failure for Admin Auth | getTransactionsByGroup | Unit | WB/ statement coverage |
| 287 | Generic Error                               | getTransactionsByGroup | Unit | WB/ statement coverage |
| 288 | Group does not exist for Admin path         | getTransactionsByGroup | Unit | WB/ statement coverage |
| 289 | Successful aggregation for Admin path       | getTransactionsByGroup | Unit | WB/ statement coverage |
| 290 | Failure aggregation for Admin path          | getTransactionsByGroup | Unit | WB/ statement coverage |
| 291 | Group Authentication Failure for Group path | getTransactionsByGroup | Unit | WB/ statement coverage |
| 292 | Group does not exist for Group path         | getTransactionsByGroup | Unit | WB/ statement coverage |
| 293 | Successful aggregation for Group path       | getTransactionsByGroup | Unit | WB/ statement coverage |
| 294 | Failure aggregation for Group path          | getTransactionsByGroup | Unit | WB/ statement coverage |
| 295 | Generic Error                               | getTransactionsByGroupByCategory | Unit | WB/ statement coverage |
| 296 | Admin Authentication Failure for Admin path | getTransactionsByGroupByCategory | Unit | WB/ statement coverage |
| 297 | Group does not exist for Admin path         | getTransactionsByGroupByCategory | Unit | WB/ statement coverage |
| 298 | Category does not exist for Admin path      | getTransactionsByGroupByCategory | Unit | WB/ statement coverage |
| 299 | Aggregation succeeds for Admin path         | getTransactionsByGroupByCategory | Unit | WB/ statement coverage |
| 300 | Aggregation failed for Admin path           | getTransactionsByGroupByCategory | Unit | WB/ statement coverage |
| 301 | Group Authentication Failure for group path | getTransactionsByGroupByCategory | Unit | WB/ statement coverage |
| 302 | Group does not exist for Group path         | getTransactionsByGroupByCategory | Unit | WB/ statement coverage |
| 303 | Category does not exist for Group path      | getTransactionsByGroupByCategory | Unit | WB/ statement coverage |
| 304 | Aggregation succeeds for Group path         | getTransactionsByGroupByCategory | Unit | WB/ statement coverage |
| 305 | Aggregation failed for Group path           | getTransactionsByGroupByCategory | Unit | WB/ statement coverage |
| 306 | Returns 401 if verifyAuth returns false     | deleteTransaction | Unit | WB/ statement coverage |
| 307 | Returns 400 if generic error occurs         | deleteTransaction | Unit | WB/ statement coverage |
| 308 | Returns 400 if the user does not exist      | deleteTransaction | Unit | WB/ statement coverage |
| 309 | Returns 400 if the id is missing            | deleteTransaction | Unit | WB/ statement coverage |
| 310 | Returns 400 if the id is an empty string    | deleteTransaction | Unit | WB/ statement coverage |
| 311 | Returns 400 if the transaction does not exist | deleteTransaction | Unit | WB/ statement coverage |
| 312 | Returns 400 if the transaction does not belong to the user | deleteTransaction | Unit | WB/ statement coverage |
| 313 | Returns 200 and deletes transaction if all requirements are met | deleteTransaction | Unit | WB/ statement coverage |
| 314 | Returns 401 if verifyAuth returns false      | deleteTransactions | Unit | WB/ statement coverage |
| 315 | Returns 400 if generic error occurs          | deleteTransactions | Unit | WB/ statement coverage |
| 316 | Returns 400 if _ids is missing from request body | deleteTransactions | Unit | WB/ statement coverage |
| 317 | Returns 400 if _ids is empty                 | deleteTransactions | Unit | WB/ statement coverage |
| 318 | Returns 400 if an id is undefined            | deleteTransactions | Unit | WB/ statement coverage |
| 319 | Returns 400 if an id is an empty string      | deleteTransactions | Unit | WB/ statement coverage |
| 320 | Returns 400 if at least one id does not have a corresponding transaction | deleteTransactions | Unit | WB/ statement coverage |
| 321 | Returns 200 and deletes transactions if all requirements are met | deleteTransactions | Unit | WB/ statement coverage |
| 322 | Empty type in request                        | deleteCategory     | Unit | WB/ statement coverage |
| 323 | User not authenticated                       | deleteCategory     | Unit | WB/ statement coverage |
| 324 | Generic Error                                | deleteCategory     | Unit | WB/ statement coverage |
| 325 | Missing attribute in request                 | deleteCategory     | Unit | WB/ statement coverage |
| 326 | Last category remained in database           | deleteCategory     | Unit | WB/ statement coverage |
| 327 | Empty attribute in request                   | deleteCategory     | Unit | WB/ statement coverage |
| 328 | Category not found in database               | deleteCategory     | Unit | WB/ statement coverage |
| 329 | Categories in database greater than categories to delete | deleteCategory | Unit | WB/ statement coverage |
| 330 | Categories in database equal to categories to delete | deleteCategory | Unit | WB/ statement coverage |
| 331 | Delete Category Throws Error (N>T)           | deleteCategory     | Unit | WB/ statement coverage |
| 332 | Error 400: Test that username is missing     | register | Integration | WB/ statement coverage |
| 333 | Error 400: Test that username is blank       | register | Integration | WB/ statement coverage |
| 334 | Error 400: Test that mail is blank           | register | Integration | WB/ statement coverage |
| 335 | Error 400: Test that mail is missing         | register | Integration | WB/ statement coverage |
| 336 | Error 400: Test that password is missing     | register | Integration | WB/ statement coverage |
| 337 | Error 400: Test that password is missing     | register | Integration | WB/ statement coverage |
| 338 | Error 400: Wrong email format                | register | Integration | WB/ statement coverage |
| 339 | Error 400: Username already exists           | register | Integration | WB/ statement coverage |
| 340 | Error 400: Mail already exists               | register | Integration | WB/ statement coverage |
| 341 | User Added Successfully                      | register | Integration | WB/ statement coverage |
| 342 | Error 400: Test that username is missing     | registerAdmin | Integration | WB/ statement coverage |
| 343 | Error 400: Test that username is blank       | registerAdmin | Integration | WB/ statement coverage |
| 344 | Error 400: Test that mail is missing         | registerAdmin | Integration | WB/ statement coverage |
| 345 | Error 400: Test that mail is blank           | registerAdmin | Integration | WB/ statement coverage |
| 346 | Error 400: Test that password is missing     | registerAdmin | Integration | WB/ statement coverage |
| 347 | Error 400: Test that password is blank       | registerAdmin | Integration | WB/ statement coverage |
| 348 | Error 400: Wrong email format                | registerAdmin | Integration | WB/ statement coverage |
| 349 | Error 400: Username already exists           | registerAdmin | Integration | WB/ statement coverage |
| 350 | Error 400: Mail already exists               | registerAdmin | Integration | WB/ statement coverage |
| 351 | User Added Successfully                      | registerAdmin | Integration | WB/ statement coverage |
| 352 | Error 400: Test that mail is missing         | login    | Integration | WB/ statement coverage |
| 353 | Error 400: Test that mail is blank           | login    | Integration | WB/ statement coverage |
| 354 | Error 400: Test that password is missing     | login    | Integration | WB/ statement coverage |
| 355 | Error 400: Test that password is blank       | login    | Integration | WB/ statement coverage |
| 356 | Error 400: Wrong email format                | login    | Integration | WB/ statement coverage |
| 357 | User doesn't exist                           | login    | Integration | WB/ statement coverage |
| 358 | Error 400: Password doesn't match            | login    | Integration | WB/ statement coverage |
| 359 | Logged in Properly                           | login    | Integration | WB/ statement coverage |
| 360 | Error 400: User not logged                   | logout   | Integration | WB/ statement coverage |
| 361 | Error400: User to logged out not found       | logout   | Integration | WB/ statement coverage |
| 362 | User logged out                              | logout   | Integration | WB/ statement coverage |
| 363 | Returns a 401 error if called by a non-admin authenticated user      | createCategory   | Integration  | WB/ statement coverage |
| 364 | Returns a 400 error if request body does not contain necessary attributes | createCategory   | Integration  | WB/ statement coverage |
| 365 | Returns a 400 error if at least one parameter in request body is empty string | createCategory   | Integration  | WB/ statement coverage |
| 366 | Returns a 400 error if type of category passed already exists in DB  | createCategory   | Integration  | WB/ statement coverage |
| 367 | Returns the newly created category                                   | createCategory   | Integration  | WB/ statement coverage |
| 368 | Returns a 401 error if called by a non-admin authenticated user      | updateCategory   | Integration  | WB/ statement coverage |
| 369 | Returns a 400 error if request body does not contain necessary attributes | updateCategory   | Integration  | WB/ statement coverage |
| 370 | Returns a 400 error if at least one parameter in request body is empty string | updateCategory   | Integration  | WB/ statement coverage |
| 371 | Returns a 400 error if type of category passed does not exist in DB  | updateCategory   | Integration  | WB/ statement coverage |
| 372 | Returns a 400 error if new category type already exists in DB        | updateCategory   | Integration  | WB/ statement coverage |
| 373 | Returns the updated category with no changed transactions            | updateCategory   | Integration  | WB/ statement coverage |
| 374 | Returns the updated category with changed transactions               | updateCategory   | Integration  | WB/ statement coverage |
| 375 |Returns a 401 error if called by an authenticated user who is not an admin|deleteCategory|Integration|WB/ statement coverage|
| 376 |Returns a 400 error if the request body does not contain all the necessary attributes|deleteCategory|Integration|WB/ statement coverage|
| 377 |Returns a 400 error if the array passed in the request body is empty|deleteCategory|Integration|WB/ statement coverage|
| 378 |Returns a 400 error if called when there is only one category in the database|deleteCategory|Integration|WB/ statement coverage|
| 379 |Returns 400 because the request body contains one or more empty strings|deleteCategory|Integration|WB/ statement coverage|
| 380 |Returns a 400 error if at least one of the types in the array does not represent a category in the database|deleteCategory|Integration|WB/ statement coverage|
|381|Return deleted message|deleteCategory|Integration|WB/ statement coverage|
|382|Returns categories deleted message|deleteCategory|Integration|WB/ statement coverage|
| 383 | Returns a 401 error if called by a user who is not authenticated (authType = Simple) | getCategories | Integration | WB/ statement coverage |
| 384 | Return an array of objects, each one having attributes `type` and `color` | getCategories | Integration | WB/ statement coverage |
| 385 | Returns  an empty array if no categories are present | getCategories | Integration | WB/ statement coverage |
| 386 | Returns a 401 error if called by an authenticated user who is not the same user as the one in the route parameter (authType = User) | createTransaction | Integration | WB/ statement coverage |
| 387 | Returns a 400 error if the request body does not contain all the necessary attributes | createTransaction | Integration | WB/ statement coverage |
| 388 | Returns 400 because the required category is not present in the database | createTransaction | Integration | WB/ statement coverage |
| 389 | Returns a 400 error if the username passed in the request body is not equal to the one passed as a route parameter | createTransaction | Integration | WB/ statement coverage |
| 390 | Returns a 400 error if the username passed as a route parameter does not represent a user in the database | createTransaction | Integration | WB/ statement coverage |
| 391 | Returns a 400 error if the amount passed in the request body cannot be parsed as a floating value (negative numbers are accepted) | createTransaction | Integration | WB/ statement coverage |
| 392 | Return the transaction | createTransaction | Integration | WB/ statement coverage |
| 393 | Returns a 401 error if called by an authenticated user who is not an admin (authType = Admin) | getAllTransactions | Integration | WB/ statement coverage |
| 394 | Return all transactions | getAllTransactions | Integration | WB/ statement coverage |
| 395 | Return empty if no transactions are present | getAllTransactions | Integration | WB/ statement coverage |
| 396 | Returns a 401 error if called by an authenticated user who is not an admin (authType = Admin) if the route is `/api/transactions/users/:username` | getTransactionsByUser | Integration | WB/ statement coverage |
| 397 | Returns a 401 error if called by an authenticated user who is not the same user as the one in the route (authType = User) | getTransactionsByUser | Integration | WB/ statement coverage |
| 398 | Returns a 400 error if the username passed as a route parameter does not represent a user in the database | getTransactionsByUser | Integration | WB/ statement coverage |
| 399 | Returns a 400 error if the username passed as a route parameter does not represent a user in the database, even if caller is admin | getTransactionsByUser | Integration | WB/ statement coverage |
| 400 | Return all the transactions of the selected user (authType=Admin) | getTransactionsByUser | Integration | WB/ statement coverage |
| 401 | Return empty array if the user does not have any transaction (authType=Admin) | getTransactionsByUser | Integration | WB/ statement coverage |
| 402 | Return all transactions authType=User | getTransactionsByUser | Integration | WB/ statement coverage |
| 403 | Return all transactions of user with amount larger or equal to 20 | getTransactionsByUser | Integration | WB/ statement coverage |
| 404 | Return all the transactions with amount smaller or equal to 20 | getTransactionsByUser | Integration | WB/ statement coverage |
| 405 | Return all transactions inside the range 20-50 (authType=User) | getTransactionsByUser | Integration | WB/ statement coverage |
| 406 | Return 400 error when the min or max is not a number | getTransactionsByUser | Integration | WB/ statement coverage |
| 407 | Return all transactions after or at the same date as 22/04/2023 (authType=User) | getTransactionsByUser | Integration | WB/ statement coverage |
| 404 | Return all the transactions with amount smaller or equal to 20 | getTransactionsByUser | Integration | WB/ statement coverage |
| 405 | Return all transactions inside the range 20-50 (authType=User) | getTransactionsByUser | Integration | WB/ statement coverage |
| 406 | Return 400 error when the min or max is not a number | getTransactionsByUser | Integration | WB/ statement coverage |
| 407 | Return all transactions after or at the same date as 22/04/2023 (authType=User) | getTransactionsByUser | Integration | WB/ statement coverage |
| 408 | Return all transactions before (or the same day) 19/05/2023 (authType=User) | getTransactionsByUser | Integration | WB/ statement coverage |
| 409 | Return all transactions between 01/06-30/06 2023 (authType=User) | getTransactionsByUser | Integration | WB/ statement coverage |
| 410 | Return all transactions of 2023-01-20 (authType=User) | getTransactionsByUser | Integration | WB/ statement coverage |
| 411 | Return error 400 when the limits are the same (authType=User) | getTransactionsByUser | Integration | WB/ statement coverage |
| 412 | Return 400 when invalid date format | getTransactionsByUser | Integration | WB/ statement coverage |
| 413 | Return empty array if user has no transactions | getTransactionsByUser | Integration | WB/ statement coverage |
| 414 | Returns a 401 error if called by an authenticated user who is not an admin (authType = Admin) if the route is `/api/transactions/users/:username/category/:category` | getTransactionsByUserByCategory | Integration | WB/ statement coverage |
| 415 | Returns a 401 error if called by an authenticated user who is not the same user as the one in the route (authType = User) | getTransactionsByUserByCategory | Integration | WB/ statement coverage |
| 416 | Returns a 400 error if the username passed as a route parameter does not represent a user in the database | getTransactionsByUserByCategory | Integration | WB/ statement coverage |
| 417 | Returns a 400 error if the category passed as a route parameter does not represent a category in the database | getTransactionsByUserByCategory | Integration | WB/ statement coverage |
| 418 | Returns all transactions filtered by Category type | getTransactionsByUserByCategory | Integration | WB/ statement coverage |
| 419 | Returns empty array if the user doesn't have transactions for the selected Category | getTransactionsByUserByCategory | Integration | WB/ statement coverage |
| 420 | Returns a 400 error if the group name passed as a route parameter does not represent a group in the database authType=Admin | getTransactionsByGroup | Integration | WB/ statement coverage |
| 421 | Returns a 400 error if the group name passed as a route parameter does not represent a group in the database authType=User | getTransactionsByGroup | Integration | WB/ statement coverage |
| 422 | Returns a 401 error if called by an authenticated user who is not an admin (authType = Admin) | getTransactionsByGroup | Integration | WB/ statement coverage |
| 423 | Returns a 401 error if called by an authenticated user who is not part of the group (authType = Group) | getTransactionsByGroup | Integration | WB/ statement coverage |
| 424 | Return all transactions by group | getTransactionsByGroup | Integration | WB/ statement coverage |
| 425 | Return empty array if the group has no transactions | getTransactionsByGroup | Integration | WB/ statement coverage |
| 426 | Returns a 400 error if the group name passed as a route parameter does not represent a group in the database authType=Admin | getTransactionsByGroupByCategory | Integration | WB/ statement coverage |
| 427 | Returns a 400 error if the group name passed as a route parameter does not represent a group in the database authType=User | getTransactionsByGroupByCategory | Integration | WB/ statement coverage |
| 428 | Returns a 401 error if called by an authenticated user who is not an admin (authType = Admin) | getTransactionsByGroupByCategory | Integration | WB/ statement coverage |
| 429 | Returns a 401 error if called by an authenticated user who is not part of the group (authType = Group) | getTransactionsByGroupByCategory | Integration | WB/ statement coverage |
| 430 | Returns a 400 error if the `_id` in the request body represents a transaction made by a different user than the one in the route | deleteTransaction | Integration | WB/ statement coverage |
| 431 | Returns a 400 error if the request body does not contain all the necessary attributes | deleteTransaction | Integration | WB/ statement coverage |
| 432 | Returns a 400 error if the `_id` in the request body is an empty string | deleteTransaction | Integration | WB/ statement coverage |
| 433 | Returns a 400 error if the username passed as a route parameter does not represent a user in the database | deleteTransaction | Integration | WB/ statement coverage |
| 434 | Returns a 400 error if the `_id` in the request body represents a transaction made by a different user than the one in the route | deleteTransaction | Integration | WB/ statement coverage |
| 435 | Successfully deleted a transaction | deleteTransaction | Integration | WB/ statement coverage |
| 436 | Returns a 401 error if called by an authenticated user who is not an admin (authType = Admin) | deleteTransactions | Integration | WB/ statement coverage |
| 437 | Returns 400 the request body does not contain the requested attributes | deleteTransactions | Integration | WB/ statement coverage |
| 438 | Returns a 400 error if the request body does not contain all the necessary attributes | deleteTransactions | Integration | WB/ statement coverage |
| 439 | Returns a 400 error if at least one of the ids in the array does not represent a transaction in the database | deleteTransactions | Integration | WB/ statement coverage |
| 440 | Return successful deleted transactions | deleteTransactions | Integration | WB/ statement coverage |


# Coverage


## Coverage of FR

<Report in the following table the coverage of  functional requirements (from official requirements) >

| Functional Requirements covered | Test(s)          | 
|---------------------------------|------------------| 
| FR11                            | 2-12, 332-341    |             
| FR12                            | 25-31,352-359    | 
| FR13                            | 32-34, 360-362   | 
| FR14                            | 13-24 , 342-351  | 
| FR15                            | 93-95, 152-154   | 
| FR16                            | 96-98, 155-157   | 
| FR17                            | 139-151, 208-222 | 
| FR21                            | 99-109, 158-168  | 
| FR22                            | 110-114, 169-171 | 
| FR23                            | 115-118, 172-175 | 
| FR24                            | 119-128, 176-196 | 
| FR26                            | 129-138, 197-207 | 
| FR28                            | 148-151, 218-222 | 
| FR31                            | 251-261, 386-392 | 
| FR32                            | 262-265, 393-395 |  
| FR33                            | 266-274, 396-413 |
| FR34                            | 275-285, 414-419 |
| FR35                            | 286-294, 420-425 | 
| FR36                            | 295-305, 426-429 |  
| FR37                            | 306-313, 430-435 |   
| FR38                            | 314-321, 436-440 | 
| FR41                            | 232-238, 363-367 | 
| FR42                            | 239-247, 368-374 | 
| FR43                            | 322-331, 376-382 | 
| FR44                            | 248-251, 383-385 | 


## Coverage white box

Report here the screenshot of coverage values obtained with jest-- coverage 



| File     | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s                                     |
|----------|---------|----------|---------|---------|-------------------------------------------------------|
| utils.js        |   97.11 |    96.87 |     100 |   97.11 | 188,198-202                 |
| auth.js  | 95      | 100      | 100     | 93.84   | 41,80,131,161                                         |
| users.js | 96.2    | 100      | 100     | 96.03   | 35,68,181,212,255,355,437,514,566  |
| controller.js | 100 | 100 | 100 | 100 |           |           




