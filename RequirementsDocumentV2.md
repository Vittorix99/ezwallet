# Requirements Document - future EZWallet

Date: 27-04-2023

Version: V2 - description of EZWallet in FUTURE form (as proposed by the team)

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
    +  [Non functional requirements](#non-functional-requirements)
- [Use case diagram and use cases](#use-case-diagram-and-use-cases)
    + [Use case diagram](#use-case-diagram)
    + [Use cases](#use-cases)
        + [Relevant scenarios](#relevant-scenarios)
- [Glossary](#glossary)
- [System design](#system-design)
- [Deployment diagram](#deployment-diagram)

# Informal description

EZWallet (read EaSy Wallet) is a software application designed to help individuals and families keep track of their expenses. Users can enter and categorize their expenses, allowing them to quickly see where their money is going. EZWallet is a powerful tool for those looking to take control of their finances and make informed decisions about their spending. 
The project (available on git as an open source code) was taken over by a startup that wants to improve it and profit out of it. 
The major source of income is the usage of advertisements that are displayed on the app. Users can take out a subscription to remove the ads.

# Stakeholders

| Stakeholder name |                                Description                                |
|------------------|:-------------------------------------------------------------------------:|
| Development Team |     A group of people who work together to develop a software product     |
| CEO              |                         Highest-ranking executive                         |
| CTO              |    The executive responsible of the technological needs of the company    |
| User             |                Person that uses or operates on the system                 |
| Admin            | The admin manages the users' permissions and the configuration of the app |
| Google Ads       |                            Advertising service                            |
| Google Maps      |                                Map Service                                |
| Bank             |    Organization where people and businesses can invest or borrow money    |
| PayPal           |                             Payment platform                              |

# Context Diagram and interfaces

## Context Diagram

![Context Diagram](images_diagrams/Context_v2.png)
## Interfaces

| Actor       |            Logical Interface            |  Physical Interface |
|-------------|:---------------------------------------:|--------------------:|
| User        |                   GUI                   |       Mobile Device |
| Admin       | GUI, command line interface, admin area |    Screen, Keyboard |
| Google Ads  |                   API                   | Internet connection |
| Google Maps |                   API                   | Internet connection |
| Bank        |                   API                   | Internet connection |
| PayPal      |                   API                   | Internet connection |

# Stories and personas

| Persona        | Story                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|----------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Federico       | Federico is a college student that wants to keep track of his expenses. He has downloaded EZWallet and has created the following categories:<br>\- University<br>\- Home<br>\- Friends<br>\- Hobbies<br>He regularly inserts transactions in his account and associates a location and a picture of the receipt to them. He has also connected his own bank account to the app.                                                                                                                                                                                                                                                                                   |
| Anna           | Anna is the owner of a small business that wants to keep track of the monthly expenses and incomes of her shop. In her EZWallet app, she has created the following categories:<br>\- Bills<br>\- Rent<br>\- Office supplies<br>\- Advertising<br>She regularly inserts her transactions manually in the account (she does not want to connect her bank account to the app).<br>It happened once that she had inserted the wrong email in her account. She easily managed to change that information in the "manage account" section of the app.<br>EZWallet helps her keep track of the expenses of her business and make conscious decisions about her finances. |
| Bianchi Family | The parents of the Bianchi family want to keep track of the expenses of their household. They regularly use EZWallet and have created the following categories:<br>\- Groceries<br>\- Stationery<br>\- Bills<br>\- Hobbies<br>They regularly insert the transactions in the app, which helps them make better decisions about their spending.<br>Moreover, they regularly observe the statistics about their spending in order to understand where to improve the management of their finances.                                                                                                                                                                   |
| Giovanna       | Giovanna is a single mom who wants to save up for a car. She has downloaded EZWallet in order to keep track of her expenses and understand where she can improve her spending habits.<br>She has created only one category in her app, called "General".<br>She regularly looks at the statistics about her monthly savings.                                                                                                                                                                                                                                                                                                                                      |
| Claudio        | Claudio is a 30 year-old man who has recently come back from a trip. He has found an unusual expense in his EZWallet account and therefore has used the location tag to remember where it took place.                                                                                                                                                                                                                                                                                                                                                                                                                                                             |

# Functional and non functional requirements

## Functional Requirements

| ID     |                                  Description                                   |
|--------|:------------------------------------------------------------------------------:|
| FR1    |                             Manage authentication                              |
| FR1.1  |                                    Register                                    |
| FR1.2  |                                     Login                                      |
| FR1.3  |                                     Logout                                     |
| FR1.4  |                              Manage access rights                              |
| FR2    |                              Manage transactions                               |
| FR2.1  |                              Create transactions                               |
| FR2.2  |                                Get transactions                                |
| FR2.3  |                            Get labeled transactions                            |
| FR2.4  |                              Delete transactions                               |
| FR2.5  |                               Modify transaction                               |
| FR2.6  |                              Filter transactions                               |
| FR3    |                               Manage categories                                |
| FR3.1  |                               Create categories                                |
| FR3.2  |                                  Get category                                  |
| FR3.3  |                                Modify category                                 |
| FR4    |                                  Manage users                                  |
| FR4.1  |                                   Get users                                    |
| FR4.2  |                              Get User by username                              |
| FR5    |                               Manage statistics                                |
| FR5.1  |                 For each month, calculate cumulative expenses                  |
| FR5.2  |           For each month and category, calculate cumulative expenses           |
| FR5.3  | Calculate monthly average of previous "n" months, with "n" that is a parameter |
| FR5.4  |                          Calculate savings per month                           |
| FR5.5  |                Calculate cumulative expenses for each location                 |
| FR5.6  |              Calculate cumulative expenses for each payment type               |
| FR6    |                                   Manage ads                                   |
| FR6.1  |                                  Receive ads                                   |
| FR6.2  |                                    Show ads                                    |
| FR6.3  |                                   Remove ads                                   |
| FR7    |                                Manage location                                 |
| FR7.1  |                          Get location of transaction                           |
| FR7.2  |                         Insert location of transaction                         |
| FR8    |                                 Manage account                                 |
| FR8.1  |                          Insert threshold of expenses                          |
| FR8.2  |                          Insert personal information                           |
| FR8.3  |                                  Modify mail                                   |
| FR8.4  |                                Modify password                                 |
| FR8.5  |                                 Delete account                                 |
| FR8.6  |                                 Search account                                 |
| FR9    |                       Manage external financial services                       |
| FR9.1  |          Connect to some financial accounts (bank account, paypal...)          |
| FR9.2  |               Get transactions done by those financial accounts                |
| FR9.3  |                         Insert retrieved transactions                          |
| FR10   |                                 Manage images                                  |
| FR10.1 |                           Insert picture of receipt                            |

## Non Functional Requirements

| ID   | Type (efficiency, reliability, ..) |                                                                                                                         Description                                                                                                                          |        Refers to |
|------|:----------------------------------:|:------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------:|-----------------:|
| NFR1 |             Usability              |                                                                                                Untrained users have to learn how to use the app in 20 minutes                                                                                                |             User |
| NFR2 |            Portability             |                                                                                                    \- IOS from version 10<br>\- Android from version 8\.0                                                                                                    | Hardware support |
| NFR3 |              Security              | The Access tokens expire in 1 hour. The Refresh Tokens expire in 7 days. The app must ensure the security of the user's sensitive and banking information and prevent unauthorized access and sharing of data. The location of the user has to be protected. |             User |
| NFR4 |            Availability            |                                                                                                              Maximum server downtime: 10h/year                                                                                                               |           Server |
| NFR5 |             Efficiency             |                                                                                                        All functions must be completed in 0.5 seconds                                                                                                        |           Server |

# Use case diagram and use cases

## Use case diagram

![use case diagram](images_diagrams/Use_case_diagram_v2.jpg)
## Use cases
### Use case 1, UC1, REGISTER

| Actors Involved  |                                                           |
|------------------|:---------------------------------------------------------:|
| Precondition     |                    User has no account                    |
| Post condition   |                    User has an account                    |
| Nominal Scenario |                       Scenario 1.1                        |
| Variants         |                             -                             |
| Exceptions       | Scenario 1.2<br>(Email already used for an existing user) |
### Relevant Scenarios
##### Scenario 1.1 (NOMINAL)

| Scenario 1.1   |                     User                     |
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

| Actors Involved  |                           User                           |
|------------------|:--------------------------------------------------------:|
| Precondition     |                   User has an account                    |
| Post condition   |           User is authorized and authenticated           |
| Nominal Scenario |                       Scenario 2.1                       |
| Variants         |                            -                             |
| Exceptions       | - User already logged in<br>\- The credentials are wrong |

##### Scenario 2.1 (NOMINAL)

|  Scenario 2.1  |                                                               |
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

|  Scenario 2.2  |                                     |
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

|  Scenario 2.3  |                                                                     |
|----------------|---------------------------------------------------------------------|
| Precondition   | User has an account                                                 |
| Post condition | User is authorized ad authenticated                                 |
| Step#          | Description                                                         |
| 1              | User asks to login                                                  |
| 2              | System asks for email and password                                  |
| 3              | User enters email and password                                      |
| 4              | System checks correctness                                           |
| 5              | credentials are wrong (either unregistered email or wrong password) |

### Use case 3, UC3, LOGOUT

|  Actors Involved |          User          |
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

|  Scenario 3.2  |                                                       |
|----------------|-------------------------------------------------------|
| Precondition   | The user is logged in                                 |
| Post condition | The user is logged out                                |
| Step#          | Description                                           |
| 1              | The authentication tokens (Access and Refresh) expire |
| 2              | The system logs the user out                          |

##### Scenario 3.3 (EXCEPTION)

| Scenario 3.3    |                                                                       |
|-----------------|-----------------------------------------------------------------------|
| Precondition    | The user is already logged out                                        |
| Post condition  | The user is logged out                                                |
| Step#           | Description                                                           |
| 1               | The user asks to logout                                               |
| 2               | The system verifies if the user is logged in. The user is logged out. |
| 3               | "you are already logged out" message is displayed                     |

### Use case 4, UC4, CREATE TRANSACTION

| Actors Involved  |                   User                   |
|------------------|:----------------------------------------:|
|  Precondition    | The user is authenticated and authorized |
| Post condition   |      The new transaction is created      |
| Nominal Scenario |               Scenario 4.1               |
| Variants         |                    -                     |
| Exceptions       |               Scenario 4.2               |

##### Scenario 4.1 (NOMINAL)

| Scenario 4.1   |                                                                                                                                           |
|----------------|-------------------------------------------------------------------------------------------------------------------------------------------|
| Precondition   | The user is authenticated and authorized                                                                                                  |
| Post condition | The new transaction is created                                                                                                            |
| Step#          | Description                                                                                                                               |
| 1              | The user asks to insert a transaction                                                                                                     |
| 2              | The system verifies if the user is authorized. The user is authorized                                                                     |
| 3              | The system asks for<br>\- name of the transaction<br>\- amount<br>\- type<br>\- payment method<br>\- picture of the receipt \(optional\)  |
| 4              | The user inserts<br>\- name of the transaction<br>\- amount<br>\- type<br>\- payment method<br>\- picture of the receipt \(optional\)     |
| 5              | The system saves the new transaction                                                                                                      |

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
| Exceptions       |              Scenario 5.2<br>Scenario 5.3               |

##### Scenario 5.1 (NOMINAL)

| Scenario 5.1   |                                                                       |
|----------------|-----------------------------------------------------------------------|
| Precondition   | The user is authenticated and authorized                              |
| Post condition | All transactions are returned by the system to the user               |
| Step#          | Description                                                           |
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

##### Scenario 5.3 (EXCEPTION)

| Scenario 5.3   |                                                                                         |
|----------------|-----------------------------------------------------------------------------------------|
| Precondition   | The user is authenticated and authorized but they haven't inserted any transaction yet. |
| Post condition | No transaction is returned to the user by the system.                                   |
| Step#          |                                                                                         |
| 1              | The user asks to retrieve all transactions                                              |
| 2              | The system verifies if the user is authorized. The user is authorized                   |
| 3              | The system tries to retrieve all transactions but it doesn't find any transaction.      |
| 4              | "No transaction" message displayed                                                      |
|                |                                                                                         |

### Use case 6, UC6, GET LABELED TRANSACTIONS

| Actors Involved  |                              User                               |
|------------------|:---------------------------------------------------------------:|
| Precondition     |            The user is authenticated and authorized             |
| Post condition   | All labeled transactions are returned by the system to the user |
| Nominal Scenario |                          Scenario 6.1                           |
| Variants         |                                -                                |
| Exceptions       |                  Scenario 6.2<br>Scenario 6.3                   |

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

##### Scenario 6.3

| Scenario 6.3   |                                                                                         |
|----------------|-----------------------------------------------------------------------------------------|
| Precondition   | The user is authenticated and authorized but they haven't inserted any transaction yet. |
| Post condition | No transaction is returned to the user by the system.                                   |
| Step#          | Description                                                                             |
| 1              | The user asks to retrieve all transactions joined with the respective category          |
| 2              | The system asks if the user is authorized. The user is authorized                       |
| 3              | The system tries to retrieve all transactions but it doesn't find any transaction.      |
| 4              | "No transaction" message displayed                                                      |

### Use case 7, UC7, DELETE TRANSACTION

| Actors Involved  |             User             |
|------------------|:----------------------------:|
| Precondition     |    The user is authorized    |
| Post condition   |  The transaction is deleted  |
| Nominal Scenario |         Scenario 7.1         |
| Variants         |              -               |
| Exceptions       | Scenario 7.2<br>Scenario 7.3 |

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

| Scenario 7.2   |                                                                            |
|----------------|----------------------------------------------------------------------------|
| Precondition   | The user is not authorized                                                 |
| Post condition | The transaction is not deleted                                             |
| Step#          | Description                                                                |
| 1              | The user asks to delete a given transaction identified by an ID            |
| 2              | The system verifies if the user is authorized. The user is not authorized. |
| 3              | "Unauthorized" message displayed                                           |

##### Scenario 7.3 (EXCEPTION)

| Scenario 7.3   |                                                                                                   |
|----------------|---------------------------------------------------------------------------------------------------|
| Precondition   | The user is authenticated and authorized but the given ID does not correspond to any transaction. |
| Post condition | The transaction is not deleted                                                                    |
| Step#          | Description                                                                                       |
| 1              | The user asks to delete a given transaction identified by an ID.                                  |
| 2              | The system verifies if the user is authorized. The user is authorized.                            |
| 3              | The system does not find any transaction having the given ID.                                     |
| 4              | "Transaction not found" message displayed                                                         |

### Use case 8, UC8, CREATE CATEGORY

| Actors Involved  |                   User                   |
|------------------|:----------------------------------------:|
| Precondition     | The user is authenticated and authorized |
| Post condition   |       The new category is created        |
| Nominal Scenario |               Scenario 8.1               |
| Variants         |                    -                     |
| Exceptions       |       Scenario 8.2<br>Scenario 8.3       |

##### Scenario 8.1 (NOMINAL)

| Scenario 8.1   |                                                                        |
|----------------|------------------------------------------------------------------------|
| Precondition   | The user is authenticated and authorized                               |
| Post condition | The new category is created                                            |
| Step#          | Description                                                            |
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

##### Scenario 8.3 (EXCEPTION)

| Scenario 8.3   |                                                                        |
|----------------|------------------------------------------------------------------------|
| Precondition   | The user is authenticated and authorized                               |
| Post condition | No category is created                                                 |
| Step#          | Description                                                            |
| 1              | The user asks to insert a category                                     |
| 2              | The system verifies if the user is authorized. The user is authorized. |
| 3              | The system asks for type and color.                                    |
| 4              | The user does not provide all the requested fields.                    |
| 5              | "Insufficient fields" message displayed.                               |

### Use case 9, UC9, GET CATEGORIES

| Actors Involved  |                           User                            |
|------------------|:---------------------------------------------------------:|
| Precondition     |         The user is authenticated and authorized          |
| Post condition   | All the categories are returned to the user by the system |
| Nominal Scenario |                       Scenario 9.1                        |
| Variants         |                             -                             |
| Exceptions       |               Scenario 9.2<br>Scenario 9.3                |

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

##### Scenario 9.3 (EXCEPTION)

| Scenario 9.3   |                                                                                         |
|----------------|-----------------------------------------------------------------------------------------|
| Precondition   | The user is authenticated and authorized but they haven't inserted any transaction yet. |
| Post condition | No transaction is returned to the user by the system.                                   |
| Step#          | Description                                                                             |
| 1              | The user asks to retrieve all transactions                                              |
| 2              | The system verifies if the user is authorized. The user is authorized                   |
| 3              | The system tries to retrieve all categories but it doesn't find any category.           |
| 4              | "No category" message displayed                                                         |

### Use case 10, UC10, VIEW ACCOUNT INFORMATION

| Actors Involved  |                            User, Admin                            |
|------------------|:-----------------------------------------------------------------:|
| Precondition     | The user has an account and has been authenticated and authorized |
| Post condition   |         The account information is displayed to the user          |
| Nominal Scenario |                           Scenario 10.1                           |
| Variants         |                  Scenario 10.2<br>Scenario 10.6                   |
| Exceptions       |          Scenario 10.3<br>Scenario 10.4<br>Scenario 10.5          |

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
| 3              | "You are not logged in" message displayed.                                                           |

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
| 5              | "Error. Try later" message is displayed.                                      |

##### Scenario 10.6 (VARIANT)

| Scenario 10.2  |                                                                                    |
|----------------|------------------------------------------------------------------------------------|
| Precondition   | The user has an account and is authenticated, authorized and has Admin privileges. |
| Post condition | The account information is returned to the Admin                                   |
| Step#          | Description                                                                        |
| 1              | The admin searches for an account providing the username                           |
| 2              | The system verifies if the admin is authorized. The admin is authorized.           |
| 3              | The system searches for an account with the given username. The account is found.  |
| 4              | The system returns the requested account                                           |

### Use case 11, UC11, FILTER TRANSACTIONS

| Actors Involved  |                                          User                                          |
|------------------|:--------------------------------------------------------------------------------------:|
| Precondition     |           The user has an account and has been authenticated and authorized            |
| Post condition   | The transaction matching the provided parameters is returned to the user by the system |
| Nominal Scenario |                                     Scenario 11.1                                      |
| Variants         |                                           -                                            |
| Exceptions       |                             Scenario 11.2<br>Scenario 11.3                             |

##### Scenario 11.1 (NOMINAL)

| Scenario 11.1  |                                                                                                       |
|----------------|-------------------------------------------------------------------------------------------------------|
| Precondition   | The user has an account and is authenticated and authorized                                           |
| Post condition | The transaction that matches the search criteria is returned to the user by the system.               |
| Step#          | Description                                                                                           |
| 1              | The user asks to retrieve a subset of the transactions                                                |
| 2              | The system asks for one or more of the following fields: name, amount, type, payment method, location |
| 3              | The user provides one or more of the requested fields                                                 |
| 4              | The user confirms the request ("SEARCH" button)                                                       |
| 5              | The system returns the transactions that match the search criteria.                                   |

##### Scenario 11.2 (EXCEPTION)

| Scenario 11.2  |                                                                                                       |
|----------------|-------------------------------------------------------------------------------------------------------|
| Precondition   | The user has an account and is authenticated and authorized                                           |
| Post condition | No transaction is returned to the user by the system                                                  |
| Step#          | Description                                                                                           |
| 1              | The user asks to retrieve a subset of the transactions                                                |
| 2              | The system asks for one or more of the following fields: name, amount, type, payment method, location |
| 3              | The user does not provide any requested field                                                         |
| 4              | The user confirms the request ("SEARCH" button)                                                       |
| 5              | "Insufficient fields" message displayed                                                               |

##### Scenario 11.3 (EXCEPTION)

| Scenario 11.3  |                                                                                                                                                         |
|----------------|---------------------------------------------------------------------------------------------------------------------------------------------------------|
| Precondition   | The user has an account and is authenticated and authorized, but either no transaction was inserted or no transaction having the desired fields exists. |
| Post condition | No transaction is returned to the user by the system                                                                                                    |
| Step#          | Description                                                                                                                                             |
| 1              | The user asks to retrieve a subset of the transactions                                                                                                  |
| 2              | The system asks for one or more of the following fields: name, amount, type, payment method                                                             |
| 3              | The user provides one or more of the requested fields                                                                                                   |
| 4              | The user confirms the request ("SEARCH" button)                                                                                                         |
| 5              | The system does not find any transaction that that matches the search criteria.                                                                         |
| 6              | "No transaction matching your criteria" message displayed.                                                                                              |

### Use case 12, UC12, MANAGE STATISTICS

| Actors Involved  |                                       User                                        |
|------------------|:---------------------------------------------------------------------------------:|
| Precondition     |         The user has an account and has been authenticated and authorized         |
| Post condition   |                 The required statistics are provided to the user                  |
| Nominal Scenario |                                   Scenario 12.1                                   |
| Variants         | Scenario 12.2<br>Scenario 12.3<br>Scenario 12.4<br>Scenario 12.5<br>Scenario 12.6 |
| Exceptions       |                                   Scenario 12.7                                   |

##### Scenario 12.1 (NOMINAL)

| Scenario 12.1  |                                                                        |
|----------------|------------------------------------------------------------------------|
| Precondition   | The user has an account and has been authenticated and authorized      |
| Post condition | Cumulative expenses for a given month are provided to the user         |
| Step#          | Description                                                            |
| 1              | The user asks for the cumulative expenses for a given month            |
| 2              | The system verifies if the user is authorized. The user is authorized. |
| 3              | The system returns the statistics.                                     |

##### Scenario 12.2 (VARIANT)

| Scenario 12.2  |                                                                             |
|----------------|-----------------------------------------------------------------------------|
| Precondition   | The user has an account and has been authenticated and authorized           |
| Post condition | Cumulative expenses for a given month and category are provided to the user |
| Step#          | Description                                                                 |
| 1              | The user asks for the cumulative expenses for a given month and category.   |
| 2              | The system verifies if the user is authorized. The user is authorized.      |
| 3              | The system returns the statistics.                                          |

##### Scenario 12.3 (VARIANT)

| Scenario 12.3  |                                                                                                                    |
|----------------|--------------------------------------------------------------------------------------------------------------------|
| Precondition   | The user has an account and has been authenticated and authorized                                                  |
| Post condition | The monthly average of expenses of the previous "n" months, with "n" given as a parameter, is provided to the user |
| Step#          | Description                                                                                                        |
| 1              | The user asks for the monthly average of expenses of the previous n months, with n given as a parameter            |
| 2              | The system verifies if the user is authorized. The user is authorized.                                             |
| 3              | The system returns the statistics.                                                                                 |

##### Scenario 12.4 (VARIANT)

| Scenario 12.4  |                                                                        |
|----------------|------------------------------------------------------------------------|
| Precondition   | The user has an account and has been authenticated and authorized      |
| Post condition | The amount of savings for a given month is provided to the user        |
| Step#          | Description                                                            |
| 1              | The user asks for the amount of savings for a given month.             |
| 2              | The system verifies if the user is authorized. The user is authorized. |
| 3              | The system returns the statistics.                                     |

##### Scenario 12.5 (VARIANT)

| Scenario 12.5  |                                                                        |
|----------------|------------------------------------------------------------------------|
| Precondition   | The user has an account and has been authenticated and authorized      |
| Post condition | The cumulative expenses for a given location are provided to the user  |
| Step#          | Description                                                            |
| 1              | The user asks for the cumulative expenses for a given location         |
| 2              | The system verifies if the user is authorized. The user is authorized. |
| 3              | The system returns the statistics.                                     |

##### Scenario 12.6 (VARIANT)

| Scenario 12.6  |                                                                           |
|----------------|---------------------------------------------------------------------------|
| Precondition   | The user has an account and has been authenticated and authorized         |
| Post condition | The cumulative expenses for a given payment type are provided to the user |
| Step#          | Description                                                               |
| 1              | The user asks for the cumulative expenses for a given payment type        |
| 2              | The system verifies if the user is authorized. The user is authorized.    |
| 3              | The system returns the statistics.                                        |

##### Scenario 12.7 (EXCEPTION)

| Scenario 12.7  |                                                                            |
|----------------|----------------------------------------------------------------------------|
| Precondition   | The user has an account and has been authenticated and authorized          |
| Post condition | No statistic is returned to the user by the system                         |
| Step#          | Description                                                                |
| 1              | The user asks for one of the available statistics                          |
| 2              | The system is unable to calculate the statistics due to insufficient data. |
| 3              | "Not enough data to calculate the statistics" message displayed            |

### Use case 13, UC13, GET USERS

| Actors Involved  |                                  Admin                                  |
|------------------|:-----------------------------------------------------------------------:|
| Precondition     | The user has Admin privileges and has been authenticated and authorized |
| Post condition   |     A list of all the users is returned to the admin by the system      |
| Nominal Scenario |                              Scenario 13.1                              |
| Variants         |                                    -                                    |
| Exceptions       |                              Scenario 13.2                              |

##### Scenario 13.1 (NOMINAL)

| Scenario 13.1  |                                                                          |
|----------------|--------------------------------------------------------------------------|
| Precondition   | The user has Admin privileges and has been authenticated and authorized  |
| Post condition | A list of all the users is returned to the admin by the system           |
| Step#          | Description                                                              |
| 1              | The admin asks for a list of all the users                               |
| 2              | The system verifies if the admin is authorized. The admin is authorized. |
| 3              | The system returns a list of all the users                               |

##### Scenario 13.2 (EXCEPTION)

| Scenario 13.2  |                                                                                 |
|----------------|---------------------------------------------------------------------------------|
| Precondition   | The user has Admin privileges and has been authenticated and authorized         |
| Post condition | A list of all the users is returned to the admin by the system                  |
| Step#          | Description                                                                     |
| 1              | The admin asks for a list of all the users                                      |
| 2              | The system verifies if the admin is authorized. The admin is authorized.        |
| 3              | The system tries to create a list of the users but there is no user to retrieve |
| 4              | "There is no existing user account" message displayed                           |

### Use case 14, UC14, UPDATE ACCOUNT

| Actors Involved  |                       User, Admin                        |
|------------------|:--------------------------------------------------------:|
| Precondition     |                    The account exists                    |
| Post condition   | The modifications to the account are saved by the system |
| Nominal Scenario |                      Scenario 14.1                       |
| Variants         |                      Scenario 14.2                       |
| Exceptions       |                      Scenario 14.3                       |

##### Scenario 14.1 (NOMINAL)

| Scenario 14.1  |                                                                          |
|----------------|--------------------------------------------------------------------------|
| Precondition   | The account exists and the user has Admin privileges                     |
| Post condition | The modifications to the account are saved by the system                 |
| Step#          | Description                                                              |
| 1              | The admin asks to modify a given account identified by the username      |
| 2              | The system verifies if the admin is authorized. The admin is authorized. |
| 3              | The system saves the modifications to the account.                       |

##### Scenario 14.2 (VARIANT)

| Scenario 14.2  |                                                                                              |
|----------------|----------------------------------------------------------------------------------------------|
| Precondition   | The account exists                                                                           |
| Post condition | The modifications to the account are saved by the system                                     |
| Step#          | Description                                                                                  |
| 1              | The user asks to modify their own account                                                    |
| 2              | The system verifies if the user is authorized to modify the account. The user is authorized. |
| 3              | The system saves the modifications to the account.                                           |

##### Scenario 14.3 (EXCEPTION)

| Scenario 14.3  |                                                                            |
|----------------|----------------------------------------------------------------------------|
| Precondition   | The account exists                                                         |
| Post condition | The modifications to the account are not saved by the system               |
| Step#          | Description                                                                |
| 1              | The user asks to modify a given account identified by the username         |
| 2              | The system verifies if the user is authorized. The user is not authorized. |
| 3              | "Unauthorized" message displayed.                                          |

### Use case 15, UC15, DELETE ACCOUNT

| Actors Involved  |      User, Admin       |
|------------------|:----------------------:|
| Precondition     |   The account exists   |
| Post condition   | The account is deleted |
| Nominal Scenario |     Scenario 15.1      |
| Variants         |     Scenario 15.2      |
| Exceptions       |     Scenario 15.3      |

##### Scenario 15.1 (NOMINAL)

| Scenario 15.1  |                                                                          |
|----------------|--------------------------------------------------------------------------|
| Precondition   | The account exists and the user has Admin privileges                     |
| Post condition | The account is deleted.                                                  |
| Step#          | Description                                                              |
| 1              | The admin asks to delete a given account identified by the username      |
| 2              | The system verifies if the admin is authorized. The admin is authorized. |
| 3              | The system deletes the account.                                          |

##### Scenario 15.2

| Scenario 15.2  |                                                                                              |
|----------------|----------------------------------------------------------------------------------------------|
| Precondition   | The account exists                                                                           |
| Post condition | The account is deleted.                                                                      |
| Step#          | Description                                                                                  |
| 1              | The user asks to delete their own account                                                    |
| 2              | The system verifies if the user is authorized to delete the account. The user is authorized. |
| 3              | The system deletes the account.                                                              |

##### Scenario 15.3 (EXCEPTION)

| Scenario 15.3  |                                                                            |
|----------------|----------------------------------------------------------------------------|
| Precondition   | The account exists                                                         |
| Post condition | The account is not deleted.                                                |
| Step#          | Description                                                                |
| 1              | The user asks to delete a give account identified by the username          |
| 2              | The system verifies if the user is authorized. The user is not authorized. |
| 3              | "Unauthorized" message displayed.                                          |

### Use case 16, UC16, MANAGE LOCATION

| Actors Involved  |               Google Maps, User               |
|------------------|:---------------------------------------------:|
| Precondition     |   There is an existing API with Google Maps   |
| Post condition   | The location is associated to the transaction |
| Nominal Scenario |                 Scenario 16.1                 |
| Variants         |                 Scenario 16.2                 |
| Exceptions       |        Scenario 16.3<br/>Scenario 16.4        |

##### Scenario 16.1 (NOMINAL)

| Scenario 16.1  |                                                                                    |
|----------------|------------------------------------------------------------------------------------|
| Precondition   | There is an existing API with Google Maps. There is Internet connection.           |
| Post condition | The location is associated to the transaction                                      |
| Step#          | Description                                                                        |
| 1              | The user asks to associate a location to the transaction.                          |
| 2              | The system asks for the current location and map of the area to Google Maps.       |
| 3              | Google Maps returns the current location and map of the area to the system.        |
| 4              | The user selects the correct location tag on the map among different alternatives. |
| 5              | The system associates the selected location to the transaction                     |
##### Scenario 16.2 (VARIANT)

| Scenario 16.2  |                                                                                                                                                                      |
|----------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Precondition   | There is an existing API with Google Maps. There is Internet connection. The transaction belonging to an external financial account has a location associated to it. |
| Post condition | The location is associated to the transaction                                                                                                                        |
| Step#          | Description                                                                                                                                                          |
| 1              | The transaction is retrieved from an external financial account associated to the EZWallet account.                                                                  |
| 2              | The transaction retrieved has a position associated to it                                                                                                            |
| 3              | The position is associated to the transaction.                                                                                                                       |
##### Scenario 16.3 (EXCEPTION)

| Scenario 16.3  |                                                                                      |
|----------------|--------------------------------------------------------------------------------------|
| Precondition   | There is an existing API with Google Maps. There is Internet connection.             |
| Post condition | No location is associated to the transaction                                         |
| Step#          | Description                                                                          |
| 1              | The user asks to associate a location to the transaction.                            |
| 2              | The system tries to ask for the current location and map of the area to Google Maps. |
| 3              | No Internet connection.                                                              |
| 4              | "No Internet connection" message displayed.                                          |
##### Scenario 16.4 (EXCEPTION)

| Scenario 16.4  |                                                                                                                                                                       |
|----------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Precondition   | There is an existing API with Google Maps. There is Internet connection. The transaction belonging to an external financial account has no location associated to it. |
| Post condition | No location is associated to the transaction                                                                                                                          |
| Step#          | Description                                                                                                                                                           |
| 1              | The transaction is retrieved from an external financial account associated to the EZWallet account.                                                                   |
| 2              | The transaction retrieved has no position associated to it                                                                                                            |
| 3              | No position is associated to the transaction.                                                                                                                         |

### Use case 17, UC17, MANAGE ADS

| Actors Involved  |                Google Ads                 |
|------------------|:-----------------------------------------:|
| Precondition     | There is an existing API with Google Ads. |
| Post condition   |      The advertisement is displayed.      |
| Nominal Scenario |               Scenario 18.1               |
| Variants         |                     -                     |
| Exceptions       |               Scenario 18.2               |

##### Scenario 17.1 (NOMINAL)

| Scenario 17.1  |                                                                            |
|----------------|----------------------------------------------------------------------------|
| Precondition   | There is an existing API with Google Ads and there is Internet connection. |
| Post condition | The advertisement is displayed.                                            |
| Step#          | Description                                                                |
| 1              | The system asks for an advertisement to Google Ads.                        |
| 2              | Google Ads returns the advertisement to the system.                        |
| 3              | The system displays the advertisement.                                     |

##### Scenario 17.2 (EXCEPTION)

| Scenario 17.2  |                                                                               |
|----------------|-------------------------------------------------------------------------------|
| Precondition   | There is an existing API with Google Ads but there is no Internet connection. |
| Post condition | The advertisement is not displayed.                                           |
| Step#          | Description                                                                   |
| 1              | The system tries to ask for an advertisement to Google Ads.                   |
| 2              | No internet connection.                                                       |
| 3              | "!" symbol is displayed in the place of the ad                                |

### Use case 18, UC18, CONNECT TO SOME FINANCIAL ACCOUNT

| Actors Involved  |                                                 Bank system, Paypal System, User                                                  |
|------------------|:---------------------------------------------------------------------------------------------------------------------------------:|
| Precondition     | The user has a financial account (either a bank account or a PayPal account) and there is an agreement with the Bank and PayPal T |
| Post condition   |      The list of transactions that involve the user’s financial account is periodically inserted in their EZWallet account.       |
| Nominal Scenario |                                                           Scenario 18.1                                                           |
| Variants         |                                                           Scenario 18.2                                                           |
| Exceptions       |                                                  Scenario 18.3<br>Scenario 18.4                                                   |

##### Scenario 18.1 (NOMINAL)

| Scenario 18.1  |                                                                                                                      |
|----------------|----------------------------------------------------------------------------------------------------------------------|
| Precondition   | The user has a bank account and there is an agreement with the Bank                                                  |
| Post condition | The list of transactions that involve the user’s bank account are periodically inserted into their EZWallet account. |
| Step#          | Description                                                                                                          |
| 1              | The user asks to connect their EZWallet account to their bank account.                                               |
| 2              | The user authenticates with the bank system by means of the EZWallet app.                                            |
| 3              | The EZWallet system asks the bank system for the permission to connect the two accounts.                             |
| 4              | The bank grants the permission.                                                                                      |
| 5              | The two accounts are connected                                                                                       |

##### Scenario 18.2 (VARIANT)

| Scenario 18.2  |                                                                                                                        |
|----------------|------------------------------------------------------------------------------------------------------------------------|
| Precondition   | The user has a PayPal account and there is an agreement with PayPal.                                                   |
| Post condition | the list of transactions that involve the user’s PayPal account are periodically inserted into their EZWallet account. |
| Step#          | Description                                                                                                            |
| 1              | The user asks to connect their EZWallet account to their PayPal account.                                               |
| 2              | The user authenticates with the PayPal system by means of the EZWallet app.                                            |
| 3              | The EZWallet system asks the PayPal system for the permission to connect the two accounts.                             |
| 4              | PayPal grants the permission.                                                                                          |
| 5              | The two accounts are connected                                                                                         |

##### Scenario 18.3 (EXCEPTION)

| Scenario 18.3  |                                                                                                      |
|----------------|------------------------------------------------------------------------------------------------------|
| Precondition   | The user has a financial account.                                                                    |
| Post condition | The financial account is not connected to the EZWallet account.                                      |
| Step#          | Description                                                                                          |
| 1              | The user asks to connect their EZWallet account to their financial account.                          |
| 2              | The user authenticates with the financial system by means of the EZWallet app. Authentication fails. |
| 3              | "Unauthorized" message is displayed.                                                                 |

##### Scenario 18.4 (EXCEPTION)

| Scenario 18.4  |                                                                                               |
|----------------|-----------------------------------------------------------------------------------------------|
| Precondition   | The user has a financial account.                                                             |
| Post condition | The financial account is not connected to the EZWallet account.                               |
| Step#          | Description                                                                                   |
| 1              | The user asks to connect their EZWallet account to their financial account.                   |
| 2              | The user authenticates with the financial system by means of the EZWallet app.                |
| 3              | The EZWallet system asks the financial system for the permission to connect the two accounts. |
| 4              | PayPal does not grant the permission.                                                         |
| 5              | "Unauthorized" message displayed.                                                             |

### Use case 19, UC19, RESET PASSWORD

| Actors Involved  |                          User                          |
|------------------|:------------------------------------------------------:|
| Precondition     | The user has an account. There is Internet connection. |
| Post condition   |        The user is able to reset their password        |
| Nominal Scenario |                     Scenario 19.1                      |
| Variants         |                           -                            |
| Exceptions       |             Scenario 19.2<br>Scenario 19.3             |
##### Scenario 19.1 (NOMINAL)

| Scenario 19.1  |                                                                                                                 |
|----------------|-----------------------------------------------------------------------------------------------------------------|
| Precondition   | The user has an account. There is Internet connection.                                                          |
| Post condition | The user is able to reset their password                                                                        |
| Step#          | Description                                                                                                     |
| 1              | The user clicks on the link "reset password"                                                                    |
| 2              | The system asks for the email of the user                                                                       |
| 3              | The user inserts their email                                                                                    |
| 4              | The system verifies if the email is associated to an existing account. The account with the given email exists. |
| 5              | The system sends to the email address a link to reset the password                                              |
| 6              | The user clicks on the link and resets the password                                                             |
##### Scenario 19.2 (EXCEPTION)

| Scenario 19.2  |                                                                                                                           |
|----------------|---------------------------------------------------------------------------------------------------------------------------|
| Precondition   | The user does not have an account. There is Internet connection.                                                          |
| Post condition | The user is not able to reset their password                                                                              |
| Step#          | Description                                                                                                               |
| 1              | The user clicks on the link "reset password"                                                                              |
| 2              | The system asks for the email of the user                                                                                 |
| 3              | The user inserts their email                                                                                              |
| 4              | The system verifies if the email is associated to an existing account. There is no account associated to the given email. |
| 5              | "There is no account associated to this email" message displayed                                                          |

##### Scenario 19.3 (EXCEPTION)

| Scenario 19.3  |                                                                                                                 |
|----------------|-----------------------------------------------------------------------------------------------------------------|
| Precondition   | The user has an account. There is Internet connection.                                                          |
| Post condition | The user is not able to reset their password                                                                    |
| Step#          |                                                                                                                 |
| 1              | The user clicks on the link "reset password"                                                                    |
| 2              | The system asks for the email of the user                                                                       |
| 3              | The user inserts their email                                                                                    |
| 4              | The system verifies if the email is associated to an existing account. The account with the given email exists. |
| 5              | The system sends to the email address a link to reset the password                                              |
| 6              | The user clicks on the link but there is no internet connection.                                                |
| 7              | "No internet connection" message displayed.                                                                     |

# Glossary

![Glossary](/images_diagrams/Glossary_v2.png)
# System Design

![System design](/images_diagrams/SystemDesign_v2.png)
# Deployment Diagram

![Deployment diagram](/images_diagrams/Deployment_v2.png)