# Requirements Document - current EZWallet

Date: 27-04-2023

Version: V1 - description of EZWallet in CURRENT form (as received by teachers)

 
| Version number | Change       |
|----------------|:-------------|
| 1.0            | First upload | 


# Contents

- [Informal description](#informal-description)
- [Stakeholders](#stakeholders)
- [Context Diagram and interfaces](#context-diagram-and-interfaces)
	+ [Context Diagram](#context-diagram)
	+ [Interfaces](#interfaces) 
	
- [Stories and personas](#stories-and-personas)
- [Functional and non functional requirements](#functional-and-non-functional-requirements)
	+ [Functional Requirements](#functional-requirements)
	+ [Non functional requirements](#non-functional-requirements)
- [Use case diagram and use cases](#use-case-diagram-and-use-cases)
	+ [Use case diagram](#use-case-diagram)
	+ [Use cases](#use-cases)
    	+ [Relevant scenarios](#relevant-scenarios)
- [Glossary](#glossary)
- [System design](#system-design)
- [Deployment diagram](#deployment-diagram)
- [Table of defects](#table-of-defects)
# Informal description
EZWallet (read EaSy Wallet) is a software application designed to help individuals and families keep track of their expenses. Users can enter and categorize their expenses, allowing them to quickly see where their money is going. EZWallet is a powerful tool for those looking to take control of their finances and make informed decisions about their spending. The software is available freely on git as an open source project.



# Stakeholders


| Stakeholder name |                                          Description                                          | 
|------------------|:---------------------------------------------------------------------------------------------:|
| Development Team |               A group of people who work together to develop a software product               | 
| CEO              |                                   Highest-ranking executive                                   |
| CTO              |              The executive responsible of the technological needs of the company              |
| User             |                          Person that uses or operates on the system                           |
| Admin            | The admin manages the users' permissions and the configuration of the app (to be implemented) |


# Context Diagram and interfaces

## Context Diagram

![Context diagram](images_diagrams/Context_v1.png)
## Interfaces

| Actor |            Logical Interface            | Physical Interface |
|-------|:---------------------------------------:|-------------------:|
| User  |                   GUI                   |      Mobile Device |


# Stories and personas

| Persona        | Story                                                                                                                                                                                                                                                                                                                                                                                                                            |
|----------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Federico       | Federico is a college student that wants to keep track of his expenses. He has downloaded EZWallet and has created the following categories: <br/>- University<br/>- Home<br/>- Friends<br/>- Hobbies<br/>He regularly inserts transactions in his account.                                                                                                                                                                      | 
| Anna           | Anna is the owner of a small business that wants to keep track of the monthly expenses and incomes of her shop. In her EZWallet app, she has created the following categories:<br/>- Bills<br/>- Rent<br/>- Office supplies<br/>- Advertising<br/>She regularly inserts her transactions manually in the account. EZWallet helps her keep track of the expenses of her business and make conscious decisions about her finances. | 
| Bianchi Family | The parents of the Bianchi family want to keep track of the expenses of their household. They regularly use EZWallet and have created the following categories:<br/>- Groceries<br/>- Stationery<br/>- Bills<br/>- Hobbies<br/>They regularly insert the transactions in the app, which helps them make better decisions about their spending.                                                                                   | 
| Giovanna       | Giovanna is a single mom who wants to save up for a car. She has downloaded EZWallet in order to keep track of her expenses and understand where she can improve her spending habits.<br/>She has created only one category in her app, called "General".                                                                                                                                                                        | 




# Functional and non functional requirements

## Functional Requirements

| ID    |                                 Description                                 |
|-------|:---------------------------------------------------------------------------:| 
| FR1   |                            Manage authentication                            |
| FR1.1 |                                  Register                                   |
| FR1.2 |                                    Login                                    |
| FR1.3 |                                   Logout                                    |
| FR1.4 |                            Manage access rights                             |
| FR2   |                             Manage transactions                             |
| FR2.1 |                             Create transactions                             |
| FR2.2 |                              Get transactions                               |
| FR2.3 |                          Get labeled transactions                           |
| FR2.4 |                             Delete transactions                             |
| FR3   |                              Manage categories                              |
| FR3.1 |                              Create categories                              |
| FR3.2 |                                Get category                                 |
| FR4   |                                Manage users                                 |
| FR4.1 | Get users (to be implemented: performed only by user with admin privileges) |
| FR4.2 |                            Get User by username                             |

## Non Functional Requirements

| ID   | Type (efficiency, reliability, ..) |                                                                                            Description                                                                                             |        Refers to |
|------|:----------------------------------:|:--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------:|-----------------:|
| NFR1 |             Usability              |                                                                   Untrained users have to learn how to use the app in 20 minutes                                                                   |             User |
| NFR2 |            Portability             |                                                                       - IOS from version 10<br/> - Android from version 8.0                                                                        | Hardware support |
| NFR3 |              Security              | The Access tokens expire in 1 hour. The Refresh Tokens expire in 7 days. The app must ensure the security of the user's sensitive information and prevent unauthorized access and sharing of data. |             User |
| NFR4 |            Availability            |                                                                                 Maximum server downtime: 10h/year                                                                                  |           Server | 
| NFR5 |             Efficiency             |                                                                           All functions must be completed in 0.5 seconds                                                                           |           Server |



# Use case diagram and use cases


## Use case diagram

![Use case diagram](images_diagrams/Use_case_diagram_v1.jpg)
## Use cases
### Use case 1, UC1, REGISTER
| Actors Involved  |                            User                             |
|------------------|:-----------------------------------------------------------:| 
| Precondition     |                     User has no account                     |
| Post condition   |                     User has an account                     |
| Nominal Scenario |                        Scenario 1.1                         |
| Variants         |                              -                              |
| Exceptions       | Scenario 1.2 <br/>(Email already used for an existing user) |
### Relevant Scenarios
##### Scenario 1.1 (NOMINAL)

| Scenario 1.1   |                                              |
|----------------|:--------------------------------------------:| 
| Precondition   |             User has no account              |
| Post condition |             User has an account              |
| Step#          |                 Description                  |
| 1              |            User asks to register             |  
| 2              | System asks for username, email and password |
| 3              |  User inserts username, email and password   |
| 4              |          System creates new account          |

##### Scenario 1.2 (EXCEPTION)
| Scenario 1.2   |                                              |
|----------------|----------------------------------------------|
| Precondition   | User has no account                          |
| Post condition | User has no account                          |
| Step#          | Description                                  |
| 1              | User asks to register                        |  
| 2              | System asks for username, email and password |
| 3              | User inserts username, email and password    |
| 4              | Email already used for an existing account   |

### Use case 2, UC2, LOGIN

| Actors Involved  |                              User                              |
|------------------|:--------------------------------------------------------------:|
| Precondition     |                      User has an account                       |
| Post condition   |              User is authorized and authenticated              |
| Nominal Scenario |                          Scenario 2.1                          |
| Variants         |                               -                                |
| Exceptions       | - User already logged in<br/>- The credentials are wrong<br/>- |
##### Scenario 2.1 (NOMINAL)
| Scenario 2.1   |                                                               |
|----------------|---------------------------------------------------------------|
| Precondition   | User has an account                                           |
| Post condition | User is authorized ad authenticated                           |
| Step#          | Description                                                   |
| 1              | User asks to login                                            |  
| 2              | System asks for email and password                            |
| 3              | User enters email and password                                |
| 4              | System checks correctness                                     |
| 5              | Credentials are correct, user is authorized and authenticated |

##### Scenario 2.2 (EXCEPTION)
| Scenario 2.2   |                                     |
|----------------|-------------------------------------|
| Precondition   | User has an account                 |
| Post condition | User is authorized ad authenticated |
| Step#          | Description                         |
| 1              | User asks to login                  |  
| 2              | System asks for email and password  |
| 3              | User enters email and password      |
| 4              | System checks correctness           |
| 5              | User is already logged in           |

##### Scenario 2.3 (EXCEPTION)
| Scenario 2.3   |                                                                     |
|----------------|---------------------------------------------------------------------|
| Precondition   | User has an account                                                 |
| Post condition | User is authorized ad authenticated                                 |
| Step#          | Description                                                         |
| 1              | User asks to login                                                  |  
| 2              | System asks for email and password                                  |
| 3              | User enters email and password                                      |
| 4              | System checks correctness                                           |
| 5              | Credentials are wrong (either unregistered email or wrong password) |
### Use case 3, UC3, LOGOUT
| Actors Involved  |          User          |
|------------------|:----------------------:|
| Precondition     | The user is logged in  |
| Post condition   | The user is logged out |
| Nominal Scenario |      Scenario 3.1      |
| Variants         |      Scenario 3.2      |
| Exceptions       |      Scenario 3.3      |

##### Scenario 3.1 (NOMINAL)
| Scenario 3.1   |                                                                      |
|----------------|----------------------------------------------------------------------|
| Precondition   | The user is logged in                                                |
| Post condition | The user is logged out                                               |
| Step#          | Description                                                          |
| 1              | The user asks to logout                                              |  
| 2              | The system verifies if the user is logged in. The user is logged in. |
| 3              | The system logs the user out                                         |

##### Scenario 3.2 (VARIANT)
| Scenario 3.2   |                                                       |
|----------------|-------------------------------------------------------|
| Precondition   | The user is logged in                                 |
| Post condition | The user is logged out                                |
| Step#          | Description                                           |
| 1              | The authentication tokens (Access and Refresh) expire |  
| 2              | The system logs the user out                          |

##### Scenario 3.3 (EXCEPTION)
| Scenario 3.3   |                                                                       |
|----------------|-----------------------------------------------------------------------|
| Precondition   | The user is already logged out                                        |
| Post condition | The user is logged out                                                |
| Step#          | Description                                                           |
| 1              | The user asks to logout                                               |  
| 2              | The system verifies if the user is logged in. The user is logged out. |
| 3              | "you are already logged out"  message is displayed                    |
### Use case 4, UC4, CREATE TRANSACTION
| Actors Involved  |                   User                   |
|------------------|:----------------------------------------:|
| Precondition     | The user is authenticated and authorized |
| Post condition   |      The new transaction is created      |
| Nominal Scenario |               Scenario 4.1               |
| Variants         |                    -                     |
| Exceptions       |               Scenario 4.2               |
##### Scenario 4.1 (NOMINAL)
| Scenario 4.1   |                                                                            |
|----------------|----------------------------------------------------------------------------|
| Precondition   | The user is authenticated and authorized                                   |
| Post condition | The new transaction is created                                             |
| Step#          | Description                                                                |
| 1              | The user asks to insert a transaction                                      |
| 2              | The system verifies if the user is authorized. The user is authorized      |  
| 3              | The system asks for <br/>- name of the transaction<br/>- amount<br/>- type |
| 4              | The user inserts <br/>- name of the transaction<br/>- amount<br/>- type    |
| 5              | The system saves the new transaction                                       |
##### Scenario 4.2 (EXCEPTION)
| Scenario 4.2   |                                                                           |
|----------------|---------------------------------------------------------------------------|
| Precondition   | The user is not authorized                                                |
| Post condition | The new transaction is not saved by the system                            |
| Step#          | Description                                                               |
| 1              | The system verifies if the user is authorized. The user is not authorized |  
| 2              | "Unauthorized" message displayed                                          |

### Use case 5, UC5, GET TRANSACTIONS
| Actors Involved  |                          User                           |
|------------------|:-------------------------------------------------------:|
| Precondition     |        The user is authenticated and authorized         |
| Post condition   | All transactions are returned by the system to the user |
| Nominal Scenario |                      Scenario 5.1                       |
| Variants         |                            -                            |
| Exceptions       |                      Scenario 5.2                       |
##### Scenario 5.1 (NOMINAL)
| Scenario 5.1   |                                                                       |
|----------------|-----------------------------------------------------------------------|
| Precondition   | The user is authenticated and authorized                              |
| Post condition | All transactions are returned by the system to the user               |
| Step#          |                                                                       |
| 1              | The user asks to retrieve all transactions                            |  
| 2              | The system verifies if the user is authorized. The user is authorized |
| 3              | The system returns all transactions                                   |

##### Scenario 5.2 (EXCEPTION)
| Scenario 5.2   |                                                                           |
|----------------|---------------------------------------------------------------------------|
| Precondition   | The user is not authorized                                                |
| Post condition | No transaction is returned to the user by the system                      |
| Step#          | Description                                                               |
| 1              | The user asks to retrieve all transactions                                |  
| 2              | The system verifies if the user is authorized. The user is not authorized |
| 3              | "Unauthorized" message is displayed                                       |


### Use case 6, UC6, GET LABELED TRANSACTIONS
| Actors Involved  |                              User                               |
|------------------|:---------------------------------------------------------------:|
| Precondition     |            The user is authenticated and authorized             |
| Post condition   | All labeled transactions are returned by the system to the user |
| Nominal Scenario |                          Scenario 6.1                           |
| Variants         |                                -                                |
| Exceptions       |                          Scenario 6.2                           |
##### Scenario 6.1
| Scenario 6.1   |                                                                                |
|----------------|--------------------------------------------------------------------------------|
| Precondition   | The user is authenticated and authorized                                       |
| Post condition | All labeled transactions are returned by the system to the user                |
| Step#          | Description                                                                    |
| 1              | The user asks to retrieve all transactions joined with the respective category |  
| 2              | The system verifies if the user is authorized. The user is authorized          |
| 3              | The system returns all transactions joined with the corresponding category     |

##### Scenario 6.2
| Scenario 6.2   |                                                                                |
|----------------|--------------------------------------------------------------------------------|
| Precondition   | The user is not authorized                                                     |
| Post condition | No transaction is returned to the user by the system                           |
| Step#          | Description                                                                    |
| 1              | The user asks to retrieve all transactions joined with the respective category |  
| 2              | The system asks if the user is authorized. The user is not authorized          |
| 3              | "Unauthorized" message is displayed                                            |

### Use case 7, UC7, DELETE TRANSACTION
| Actors Involved  |            User            |
|------------------|:--------------------------:|
| Precondition     |   The user is authorized   |
| Post condition   | The transaction is deleted |
| Nominal Scenario |        Scenario 7.1        |
| Variants         |             -              |
| Exceptions       |        Scenario 7.2        |
##### Scenario 7.1 (NOMINAL)
| Scenario 7.1   |                                                                        |
|----------------|------------------------------------------------------------------------|
| Precondition   | The user is authenticated and authorized                               |
| Post condition | The selected transaction is deleted                                    |
| Step#          | Description                                                            |
| 1              | The user asks to delete a given transaction identified by an ID        |  
| 2              | The system verifies if the user is authorized. The user is authorized. |
| 3              | The system deletes the transaction.                                    |

##### Scenario 7.2 (EXCEPTION)
| Scenario 7.2     |                                                                            |
|------------------|----------------------------------------------------------------------------|
| Precondition     | The user is not authorized                                                 |
| Post condition   | The transaction is not deleted                                             |
| Step#            | Description                                                                |
| 1                | The user asks to delete a given transaction identified by an ID            |  
| 2                | The system verifies if the user is authorized. The user is not authorized. |
| 3                | "Unauthorized" message displayed                                           |

### Use case 8, UC8, CREATE CATEGORY
| Actors Involved  |                   User                   |
|------------------|:----------------------------------------:|
| Precondition     | The user is authenticated and authorized |
| Post condition   |       The new category is created        |
| Nominal Scenario |               Scenario 8.1               |
| Variants         |                    -                     |
| Exceptions       |      Scenario 8.2<br/>Scenario 8.3       |
##### Scenario 8.1 (NOMINAL)
| Scenario 8.1   |                                                                        |
|----------------|------------------------------------------------------------------------|
| Precondition   | The user is authenticated and authorized                               |
| Post condition | The new category is created                                            |
| Step#          |                                                                        |
| 1              | The user asks to insert a category                                     |  
| 2              | The system verifies if the user is authorized. The user is authorized. |
| 3              | The system asks for type and color.                                    |
| 4              | The user inserts type and color.                                       |
| 5              | The system saves the category.                                         |
##### Scenario 8.2 (EXCEPTION)
| Scenario 8.2   |                                                                        |
|----------------|------------------------------------------------------------------------|
| Precondition   | The user is not authorized                                             |
| Post condition | No category is created                                                 |
| Step#          | Description                                                            |
| 1              | The user asks to insert a category                                     |  
| 2              | The system verifies if the user is authorized. The user is authorized. |
| 3              | "Unauthorized" message displayed.                                      |

### Use case 9, UC9, GET CATEGORIES
| Actors Involved  |                           User                            |
|------------------|:---------------------------------------------------------:|
| Precondition     |         The user is authenticated and authorized          |
| Post condition   | All the categories are returned to the user by the system |
| Nominal Scenario |                       Scenario 9.1                        |
| Variants         |                             -                             |
| Exceptions       |                       Scenario 9.2                        |
##### Scenario 9.1 (NOMINAL)
| Scenario 9.1   |                                                                       |
|----------------|-----------------------------------------------------------------------|
| Precondition   | The user is authenticated and authorized                              |
| Post condition | All categories are returned by the system to the user                 |
| Step#          | Description                                                           |
| 1              | The user asks to retrieve all categories                              |  
| 2              | The system verifies if the user is authorized. The user is authorized |
| 3              | The system returns all categories                                     |

##### Scenario 9.2 (EXCEPTION)
| Scenario 9.2   |                                                                           |
|----------------|---------------------------------------------------------------------------|
| Precondition   | The user is not authorized                                                |
| Post condition | No transaction is returned to the user by the system                      |
| Step#          | Description                                                               |
| 1              | The user asks to retrieve all categories                                  |  
| 2              | The system verifies if the user is authorized. The user is not authorized |
| 3              | "Unauthorized" message is displayed                                       |

### Use case 10, UC10, VIEW ACCOUNT INFORMATION
| Actors Involved  |                               User                                |
|------------------|:-----------------------------------------------------------------:|
| Precondition     | The user has an account and has been authenticated and authorized |
| Post condition   |         The account information is displayed to the user          |
| Nominal Scenario |                           Scenario 10.1                           |
| Variants         |                  Scenario 10.2<br/>Scenario 10.6                  |
| Exceptions       |         Scenario 10.3<br/>Scenario 10.4<br/>Scenario 10.5         |
##### Scenario 10.1 (NOMINAL)
| Scenario 10.1  |                                                             |
|----------------|-------------------------------------------------------------|
| Precondition   | The user has an account and is authenticated and authorized |
| Post condition | The account information is returned to the user             |
| Step#          | Description                                                 |
| 1              | The user logs in                                            |  
| 2              | The system retrieves the account by username                |
| 3              | The system displays the account information to the user     |

##### Scenario 10.2 (VARIANT)
| Scenario 10.2  |                                                                        |
|----------------|------------------------------------------------------------------------|
| Precondition   | The user has an account and is authenticated, authorized and logged in |
| Post condition | The account information is returned to the user                        |
| Step#          | Description                                                            |
| 1              | The user clicks on the icon to see the information on their account    |  
| 2              | The system retrieves the account by username                           |
| 3              | The system displays the account information to the user                |

##### Scenario 10.3 (EXCEPTION)
| Scenario 10.3  |                                                                                                      |
|----------------|------------------------------------------------------------------------------------------------------|
| Precondition   | The user has an account and is authenticated and authorized, but has already been logged out         |
| Post condition | No account information is returned to the user                                                       |
| Step#          | Description                                                                                          |
| 1              | The user clicks on the icon to see the information on their account                                  |  
| 2              | The system checks if the user is authenticated, authorized and logged in. The user is not logged in. |
| 3              | "Unauthorized" message displayed.                                                                    |

##### Scenario 10.4 (EXCEPTION)
| Scenario 10.4  |                                                                                                                           |
|----------------|---------------------------------------------------------------------------------------------------------------------------|
| Precondition   | The user has an account and is authenticated, authorized and logged in                                                    |
| Post condition | No account information is returned to the user                                                                            |
| Step#          | Description                                                                                                               |
| 1              | The user clicks on the icon to see the information on their account                                                       |  
| 2              | The system checks if the username of the required account matches that of the logged in user. The usernames do not match. |
| 3              | "Unauthorized" message displayed.                                                                                         |

##### Scenario 10.5 (EXCEPTION)
| Scenario 10.5  |                                                                               |
|----------------|-------------------------------------------------------------------------------|
| Precondition   | User has an account and is authenticated, authorized and logged in            |
| Post condition | No account information is returned to the user                                |
| Step#          | Description                                                                   |
| 1              | The user clicks on the icon to see the information on their account           |  
| 2              | The system verifies that the user is authenticated, authorized and logged in. |
| 3              | The system tries to retrieve the account given the username.                  |
| 4              | No account with the given username is found.                                  |
| 5              | "User not found" message is displayed.                                        |


# Glossary

![Glossary](images_diagrams/Glossary_v1.png)
# System Design

![System design](images_diagrams/SystemDesign_v1.png)

# Deployment Diagram

![Deployment diagram](images_diagrams/Deployment_v1.png)

# Table of Defects
| ID | Description                                                                                                                                                                                  |
|----|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| 1  | In the functions involving the categories and the transactions, only the presence of an access token is checked: an additional control about its validity should be inserted.                |
| 2  | There is no implementation of an Admin figure, even though the getUsers method is meant to be used only by users that have admin privileges.                                                 |
| 3  | The get_Labels method does not select only the transactions inserted by the user, but instead it retrieves all the transactions stored in the database. This leads to a scalability problem. | 
| 4  | The get_Categories method does not select only the categories inserted by the user, but instead it retrieves all the categories stored in the database. This leads to a scalability problem. |
| 5  | The get_Labels method does not implement the join correctly. As a consequence of that, no information about the color is retrieved.                                                          |
| 6  | The getUserByUsername does not allow an admin to retrieve the account of a different user.                                                                                                   |