import { categories, transactions } from "../models/model.js";
import { Group, User } from "../models/User.js";
import mongoose from 'mongoose';
import { handleDateFilterParams, handleAmountFilterParams, verifyAuth } from "./utils.js";

//francesca e manuel
/**
 * Create a new category
 - Request Body Content: An object having attributes `type` and `color`
 - Response `data` Content: An object having attributes `type` and `color`
 */
//TODO: TEST
export const createCategory = async (req, res) => {
    try {
        const adminAuth = verifyAuth(req, res,{authType:"Admin"});
        if(adminAuth.flag){
            let { type, color } = req.body;

            //check on the presence of all necessary attributes and that they are not empty strings
            if(!type || !color) return res.status(400).json({error: "an attribute is missing"});
            type = type.trim();
            color = color.trim();
            if(type==="" || color==="") return res.status(400).json({error: "an attribute is missing"});
            const existingCategory = await categories.findOne({ type: type }).then((category)=>{
                if(category) return res.status(400).json({ error: "a category with this type already exists" });
                
                
                const new_categories = new categories({ type, color });
                new_categories.save()
                    .then(data => res.json({data:{type: data.type, color: data.color}, refreshedTokenMessage: res.locals.message}))
                    .catch(err => {
                     return   res.status(400).json({ error: err.message })
                          
                    })
            });
        }
        else{
            res.status(401).json({error: adminAuth.cause});
        }
    }
    catch (error) {
       return res.status(400).json({ error: error.message })
    }
}

/**
 * Edit a category's type or color
 - Request Body Content: An object having attributes `type` and `color` equal to the new values to assign to the category
 - Response `data` Content: An object with parameter `message` that confirms successful editing and a parameter `count` that is equal to the count of transactions whose category was changed with the new type
 - Optional behavior:
 - error 401 returned if the specified category does not exist
 - error 401 is returned if new parameters have invalid values
 */
//TODO: test
export const updateCategory = async (req, res) => {
    try {
        const adminAuth = verifyAuth(req, res,{authType:"Admin"});
        const oldType = req.params.type;
        if(adminAuth.flag){
            let { type, color } = req.body;

            if(!type || !color) return res.status(400).json({error: "an attribute is missing"});
            type = type.trim();
            color = color.trim();
            if(type==="" || color==="") return res.status(400).json({error: "an attribute is missing"});

            const existingCategory =  await categories.findOne({ type: oldType });
            if(!existingCategory) return res.status(400).json({ error: "the category to modify does not exist" });

            if (type !== oldType) {
                const newCategory =  await categories.findOne({ type: type });
                if(newCategory) return res.status(400).json({ error: "a category with the new desired type already exists" });
            }

            const cat = await categories.findOneAndUpdate(
                {type: oldType},
                {type: type, color: color},
                {new: true}
            )
            if (!cat) return res.status(400).json({ error: 'Category not found' });
            const transactionsAffected = await transactions.updateMany(
                { type: oldType},
                { $set: { type: type }}
            );
            res.status(200).json({data: {message:"Category edited successfully", count:transactionsAffected.modifiedCount}, refreshedTokenMessage: res.locals.message})

        }
        else{
            res.status(401).json({error: adminAuth.cause});
        }
    }
    catch (error) {
        res.status(400).json({ error: error.message })
    }
}


/**
 * Delete a category
 - Request Body Content: An array of strings that lists the `types` of the categories to be deleted
 - Response `data` Content: An object with parameter `message` that confirms successful deletion and a parameter `count` that is equal to the count of affected transactions (deleting a category sets all transactions with that category to have `investment` as their new category)
 - Optional behavior:
 - error 401 is returned if the specified category does not exist
 */
//TODO: TEST
export const deleteCategory = async (req, res) => {
    try {
        const adminAuth = verifyAuth(req, res,{authType:"Admin"});
        if(adminAuth.flag){
            const {types}= req.body
            if(!types) return res.status(400).json({error: "an attribute is missing"});
            const totalCats = (await categories.find({}).exec()).length
            if(totalCats === 1)
                return res.status(400).json({error: "the only remaining category cannot be deleted"});
            for(let itype of types){
                if(!itype) return res.status(400).json({error: "a type is empty"});
                itype = itype.trim();
                if (itype==="") return res.status(400).json({error: "a type is empty"});
                const c = await categories.findOne({type: itype});
                if(!c) return res.status(400).json({error: "one type does not represent an existing category"});
            }
            // new change: correctly calculate N
            const N = (await categories.find({}).exec()).length
            const T = types.length;
            const updatedTypesToDelete = types;
            let transactionsAffected;
            if(N>T){
                const sortedSurvivingCategories = await categories.find({ type: { $nin: types } }).sort({ createdAt: -1 });
                const oldestSurvivingCategory = sortedSurvivingCategories[0];

                transactionsAffected = await transactions.updateMany(
                    { type: { $in: updatedTypesToDelete }},
                    { $set: { type: oldestSurvivingCategory.type }}
                );
            }else{ 
                const sortedCategoriesToDelete = await categories.find({ type: { $in: types } }).sort({ createdAt: -1 });
                const oldestCategoryToDelete = sortedCategoriesToDelete[0];
                const updatedTypesToDelete = types.filter((type) => type !== oldestCategoryToDelete.type);

                transactionsAffected = await transactions.updateMany(
                    { type: { $in: updatedTypesToDelete }},
                    { $set: { type: oldestCategoryToDelete.type }}
                );
            }

            const categoriesDeleted = await categories.deleteMany(
                { type: { $in: updatedTypesToDelete }}
            );

            if (categoriesDeleted.deletedCount === 0) {
                throw new Error("The specified category does not exist");
            }
            res.status(200).json({data: {message:"Categories deleted", count:transactionsAffected.modifiedCount}, refreshedTokenMessage: res.locals.message})
        }
        else{
            res.status(401).json({error: adminAuth.cause});
        }
    }
    catch(error) {
        res.status(400).json({ error: error.message })
    }
}


/**
 * Return all the categories
 - Request Body Content: None
 - Response `data` Content: An array of objects, each one having attributes `type` and `color`
 - Optional behavior:
 - empty array is returned if there are no categories
 */
export const getCategories = async (req, res) => {
    try {
        const simpleAuth = verifyAuth(req, res, {authType:"Simple"});
        if(simpleAuth.flag){
            let data = await categories.find({})
            let filter = data.map(v => Object.assign({}, { type: v.type, color: v.color }))
            return res.status(200).json({data: filter, refreshedTokenMessage: res.locals.message})
        }
        else{
            res.status(401).json({error: simpleAuth.cause});
        }
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}

/**
 * Create a new transaction made by a specific user
 - Request Body Content: An object having attributes `username`, `type` and `amount`
 - Response `data` Content: An object having attributes `username`, `type`, `amount` and `date`
 - Optional behavior:
 - error 401 is returned if the username or the type of category does not exist
 */
 export const createTransaction = async (req, res) => {
    try {
        const username_param = req.params.username;

        // Verify if the user with the provided username exists in the database.
        const existingUserParam = await User.find({username: username_param});
        if(!existingUserParam || existingUserParam.length == 0) return res.status(400).json({error: "the desired username does not identify an existing user"});

        const userAuth = verifyAuth(req, res, {authType:"User", username:username_param});
        if(userAuth.flag){
            let { username, amount, type } = req.body;

            if(!username || !amount || !type) return res.status(400).json({error: "an attribute is missing"});
            type = type.trim();
            username = username.trim();
            if(username==="" || amount==="" || type==="") return res.status(400).json({error: "an attribute is empty"});
            const existingCategory = await categories.find({type: type});
            if(!existingCategory[0]) return res.status(400).json({error: "the desired type does not identify an existing category"});
            const existingUser = await User.find({username: username});
            if(!existingUser || existingUser.length === 0) return res.status(400).json({error: "the desired username does not identify an existing user"});
            if(!parseFloat(amount)) return res.status(400).json({error: "the amount is not parsable as a floating value number"});
            if(username===username_param){
                const new_transactions = new transactions({ username, amount, type });
              await new_transactions.save()
                    .then(new_data => res.status(200).json({data:{username:new_data.username, amount:new_data.amount, type:new_data.type, date:new_data.date}, refreshedTokenMessage: res.locals.message}))
                    .catch(err => {
                        return res.status(400).json({ error: err.message });               
                       })           
            }
            else
              return  res.status(400).json({error: "Could not create a transaction for another user"});
        }
        else
          return  res.status(401).json({error: userAuth.cause});
    }
    catch (error) {
       return res.status(400).json({ error: error.message })
    }
}

/**
 * Return all transactions made by all users
 - Request Body Content: None
 - Response `data` Content: An array of objects, each one having attributes `username`, `type`, `amount`, `date` and `color`
 - Optional behavior:
 - empty array must be returned if there are no transactions
 */
export const getAllTransactions = async (req, res) => {
    try {
        const adminAuth = verifyAuth(req, res,{authType:"Admin"});
        if(adminAuth.flag){
            /**
             * MongoDB equivalent to the query "SELECT * FROM transactions, categories WHERE transactions.type = categories.type"
             */
          await transactions.aggregate([
                {
                    $lookup: {
                        from: "categories",
                        localField: "type",
                        foreignField: "type",
                        as: "categories_info"
                    }
                },
                { $unwind: "$categories_info" }
            ]).then((result) => {
                let data = result.map(v => Object.assign({}, { username: v.username, type: v.type, amount: v.amount, date: v.date, color: v.categories_info.color}))
                res.status(200).json({data:data, refreshedTokenMessage: res.locals.message})
            }).catch(error => { 
                return res.status(400).json({ error: error.message });
            })
        }
        else
            res.status(401).json({error: adminAuth.cause});
    }
    catch (error) {
        res.status(400).json({ error: error.message })
    }
}




/**
 * Return all transactions made by a specific user
 - Request Body Content: None
 - Response `data` Content: An array of objects, each one having attributes `username`, `type`, `amount`, `date` and `color`
 - Optional behavior:
 - error 401 is returned if the user does not exist
 - empty array is returned if there are no transactions made by the user
 - if there are query parameters and the function has been called by a Regular user then the returned transactions must be filtered according to the query parameters
 */
//TODO: test
export const getTransactionsByUser = async (req, res) => {
    try {
        const username = req.params.username;
        const existingUser = await User.findOne({ username: username});

        if (req.url.indexOf("/transactions/users/") >= 0) {
            //admin
            const adminAuth = verifyAuth(req, res,{authType:"Admin"});
            if(adminAuth.flag){
                if (!existingUser) return res.status(400).json({ error: "The user does not exist" });
               await transactions.aggregate([
                    {
                        $match: { 
                            username: username
                        }
                    },
                    {
                        $lookup: {
                            from: "categories",
                            localField: "type",
                            foreignField: "type",
                            as: "categories_info"
                        }
                    },
                    { $unwind: "$categories_info" }
                ]).then((result) => {
                    let data = result.map(v => Object.assign({}, { username: v.username,  type: v.type, amount: v.amount,  date: v.date, color: v.categories_info.color}))
                    res.status(200).json({data:data, refreshedTokenMessage: res.locals.message});
                }).catch(error => { return  res.status(400).json({ error: error.message }) })
          
            }
            else{
                res.status(401).json({error: adminAuth.cause});
            }
        } else {      
            const userAuth = verifyAuth(req, res, {authType:"User", username:username});
            if(userAuth.flag){
                if (!existingUser) return res.status(400).json({ error: "The user does not exist" });
              await  transactions.aggregate([
                    {
                        $match: { 
                            $and: [ 
                                {username: username}, 
                                handleAmountFilterParams(req), 
                                handleDateFilterParams(req) 
                            ] 
                        }
                    },
                    {
                        $lookup: {
                            from: "categories",
                            localField: "type",
                            foreignField: "type",
                            as: "categories_info"
                        }
                    },
                    { $unwind: "$categories_info" }
                ]).then((result) => {
                    let data = result.map(v => Object.assign({}, { username: v.username,  type: v.type, amount: v.amount,  date: v.date, color: v.categories_info.color}))
                    res.status(200).json({data:data, refreshedTokenMessage: res.locals.message});
                }).catch(error => { 
                    return res.status(400).json({ error: error.message }) 
                })
            }
            else{
                res.status(401).json({error: userAuth.cause});
            }
        }
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}

/**
 * Return all transactions made by a specific user filtered by a specific category
 - Request Body Content: None
 - Response `data` Content: An array of objects, each one having attributes `username`, `type`, `amount`, `date` and `color`, filtered so that `type` is the same for all objects
 - Optional behavior:
 - empty array is returned if there are no transactions made by the user with the specified category
 - error 401 is returned if the user or the category does not exist
 */


    //previous version commented below
    //---
    //  let filteredTransactions =  await transactions.find({username:existingUser.username, type:existingCategory.type})
    //let data = filteredTransactions.map(f => Object.assign({}, { username: f.username,  type: f.type, amount: f.amount, date: f.date, color: f.color}))
    //res.status(200).json(data)
//TODO: test
export const getTransactionsByUserByCategory = async (req, res) => {
        try {
            const username = req.params.username;

            const type = req.params.category;
            const existingUser = await User.findOne({ username: username });
            const existingCategory= await categories.findOne({ type: type });

            if (req.url.indexOf("/transactions/users/") >= 0) {
                const adminAuth = verifyAuth(req, res,{authType:"Admin"});
                if(adminAuth.flag){
                    if(!existingUser) return res.status(400).json({ error: "The user does not exist" });
                    if (!existingCategory) return res.status(400).json({ error: "The category does not exist" });

                  await  transactions.aggregate([
                        {$match:{username:username, type:type}},
                        {
                            $lookup: {
                                from: "categories",
                                localField: "type",
                                foreignField: "type",
                                as: "categories_info"
                            }
                        },
                        { $unwind: "$categories_info" }
                    ]).then((result) => {
                        let data = result.map(v => Object.assign({}, { username: v.username,  type: v.type, amount: v.amount,  date: v.date, color: v.categories_info.color}))
                        res.status(200).json({data:data, refreshedTokenMessage: res.locals.message});
                    }).catch(error => { return   res.status(400).json({ error: error.message }) })
                }
                else{
                    res.status(401).json({error: adminAuth.cause});
                }
            }
            else{
                const userAuth = verifyAuth(req, res, {authType:"User", username:username});
                if(userAuth.flag){
                    if(!existingUser) return res.status(400).json({ error: "The user does not exist" });
                    if (!existingCategory) return res.status(400).json({ error: "The category does not exist" });
                   await transactions.aggregate([
                        {$match:{username:username, type:type}},
                        {
                            $lookup: {
                                from: "categories",
                                localField: "type",
                                foreignField: "type",
                                as: "categories_info"
                            }
                        },
                        { $unwind: "$categories_info" }
                    ]).then((result) => {
                        let data = result.map(v => Object.assign({}, { username: v.username,  type: v.type, amount: v.amount,  date: v.date, color: v.categories_info.color}))
                        res.status(200).json({data:data, refreshedTokenMessage: res.locals.message});
                    }).catch(error => { return   res.status(400).json({ error: error.message }) })
                }
                else{
                    res.status(401).json({error: userAuth.cause});
                }

            }
        } catch (error) {
            res.status(400).json({ error: error.message })
        }
    }

/**
 * Return all transactions made by members of a specific group
 - Request Body Content: None
 - Response `data` Content: An array of objects, each one having attributes `username`, `type`, `amount`, `date` and `color`
 - Optional behavior:
 - error 401 is returned if the group does not exist
 - empty array must be returned if there are no transactions made by the group
 */


//TODO: test
export const getTransactionsByGroup = async (req, res) => {
    try {
        const groupName=req.params.name;
        const group = await Group.findOne({name:groupName})
        
        if (!group) return res.status(400).json({ error: "The group does not exist" });

        let emails = [];
        group.members.map((m) => emails.push(m.email));
        let users = (await User.find({email: {$in: emails}}).exec()).map((u) => u.username);

        if (req.url.indexOf("/transactions/groups/") >= 0) {
            const adminAuth = verifyAuth(req, res,{authType:"Admin"});
            if(adminAuth.flag){

                await transactions.aggregate([
                    {$match:{username:{$in:users}}},
                    {
                        $lookup: {
                            from: "categories",
                            localField: "type",
                            foreignField: "type",
                            as: "categories_info"
                        }
                    },
                    { $unwind: "$categories_info" }
                ]).then((result) => {
                    let data = result.map(v => Object.assign({}, { username: v.username,  type: v.type, amount: v.amount,  date: v.date, color: v.categories_info.color}))
                    res.status(200).json({data:data, refreshedTokenMessage: res.locals.message});
                }).catch(error => { return   res.status(400).json({ error: error.message }) })

            }
            else{
                res.status(401).json({error: adminAuth.cause});
            }
        }
        else{
            const userAuth = verifyAuth(req, res,{authType:"Group", members:group.members.map(m=>m.email)});
            if(userAuth.flag){

              await  transactions.aggregate([
                    {$match:{username:{$in:users}}},
                    {
                        $lookup: {
                            from: "categories",
                            localField: "type",
                            foreignField: "type",
                            as: "categories_info"
                        }
                    },
                    { $unwind: "$categories_info" }
                ]).then((result) => {
                    let data = result.map(v => Object.assign({}, { username: v.username,  type: v.type, amount: v.amount,  date: v.date, color: v.categories_info.color}))
                    res.status(200).json({data:data, refreshedTokenMessage: res.locals.message});
                }).catch(error => { return   res.status(400).json({ error: error.message }) })

            }
            else{
                res.status(401).json({error: userAuth.cause});
            }
        }
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}


/**
 * Return all transactions made by members of a specific group filtered by a specific category
 - Request Body Content: None
 - Response `data` Content: An array of objects, each one having attributes `username`, `type`, `amount`, `date` and `color`, filtered so that `type` is the same for all objects.
 - Optional behavior:
 - error 401 is returned if the group or the category does not exist
 - empty array must be returned if there are no transactions made by the group with the specified category
 */

/*let users=await Group.aggregate([
       {$match:{name:groupName}},
       {$lookup:{
               from:"users",
               localField:"members.user", //forse la mail
               foreignField:"_id",         //forse la mail
               as:"members"
           }},
       {$unwind:"$members"},
   ])*/
//let filteredTransactions=  await transactions.find({username:{$in:users}}).find({type:type})
//TODO: test
export const getTransactionsByGroupByCategory = async (req, res) => {
    try {
        const groupName=req.params.name, type=req.params.category;
        const group = await Group.findOne({name:groupName})
        const category = await categories.findOne({type:type})

        // Verify existence of the group and category before authentication.
        if (!group)
            return res.status(400).json({ error: "The group does not exist" });
        if (!category)
            return res.status(400).json({ error: "The category does not exist" });

        if (req.url.indexOf("/transactions/groups/") >= 0) {
            const adminAuth = verifyAuth(req, res,{authType:"Admin"});
            if(adminAuth.flag){
                let emails = []
                group.members.map((m) => emails.push(m.email))
                let users = (await User.find({email: {$in: emails}}).exec()).map((u) => u.username)
               await transactions.aggregate([
                    {$match:{username:{$in:users}, type:type}},
                    {
                        $lookup: {
                            from: "categories",
                            localField: "type",
                            foreignField: "type",
                            as: "categories_info"
                        }
                    },
                    { $unwind: "$categories_info" }
                ]).then((result) => {
                    let data = result.map(v => Object.assign({}, { username: v.username,  type: v.type, amount: v.amount,  date: v.date, color: v.categories_info.color}))
                    res.status(200).json({data:data, refreshedTokenMessage: res.locals.message});
                }).catch(error => { return res.status(400).json({ error: error.message }) })
            }
            else{
                res.status(401).json({error: adminAuth.cause});
            }
        }
        else{
            const userAuth = verifyAuth(req, res,{authType:"Group", members:group.members.map(m=>m.email)});
            if(userAuth.flag){
                let emails = []
                group.members.map((m) => emails.push(m.email))
                let users = (await User.find({email: {$in: emails}}).exec()).map((u) => u.username)
               await transactions.aggregate([
                    {$match:{username:{$in:users}, type:type}},
                    {
                        $lookup: {
                            from: "categories",
                            localField: "type",
                            foreignField: "type",
                            as: "categories_info"
                        }
                    },
                    { $unwind: "$categories_info" }
                ]).then((result) => {
                    let data = result.map(v => Object.assign({}, { username: v.username,  type: v.type, amount: v.amount,  date: v.date, color: v.categories_info.color}))
                    res.status(200).json({data:data, refreshedTokenMessage: res.locals.message});
                }).catch(error => { return   res.status(400).json({ error: error.message }) })

            }
            else{
                res.status(401).json({error: userAuth.cause});
            }
        }
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}


/**
 * Delete a transaction made by a specific user
 - Request Body Content: The `_id` of the transaction to be deleted
 - Response `data` Content: A string indicating successful deletion of the transaction
 - Optional behavior:
 - error 401 is returned if the user or the transaction does not exist
 */
//TODO: test
export const deleteTransaction = async (req, res) => {
    const username = req.params.username;
    const id = req.body._id;

    const userAuth = verifyAuth(req, res, { authType: "User", username: username });
    if (!userAuth.flag) return res.status(401).json({ error: userAuth.cause });

    try {
        if (!id) return res.status(400).json({ error: "An attribute is missing" });
        if (id.trim() === "") return res.status(400).json({ error: "An attribute is missing" });

        const user = await User.findOne({ username: username });
        if (!user) return res.status(400).json({ error: "The user does not exist" });

        const transaction = await transactions.findById({ _id: id });
        if (!transaction) return res.status(400).json({ error: "The transaction does not exist" });
        if (transaction.username !== username) return res.status(400).json({ error: "The transaction does not belong to the user" });

        await transactions.deleteOne({ _id: id });
        res.status(200).json({ data: { message: "Transaction deleted" }, refreshedTokenMessage: res.locals.message });
    } catch (error) {
        // Returns a generic 400 status in case of any other errors
        res.status(400).json({ error: error.message });
    }
};



/**
 * Delete multiple transactions identified by their ids
 - Request Body Content: An array of strings that lists the `_ids` of the transactions to be deleted
 - Response `data` Content: A message confirming successful deletion
 - Optional behavior:
 - error 401 is returned if at least one of the `_ids` does not have a corresponding transaction. Transactions that have an id are not deleted in this case
 */
//TODO: test
export const deleteTransactions = async (req, res) => {
    try {
        const adminAuth = verifyAuth(req, res, {authType: "Admin"});
        if(adminAuth.flag){
            const {_ids}=req.body;
            if(!_ids)
                return res.status(400).json({ error: "An attribute is missing" });
            
            if(_ids.length === 0)
                return res.status(400).json({ error: "Ids array cannot be empty" });

            const checkTransactions = _ids.map(async (id) => {
                if(!id) return res.status(400).json({ error: "An id is empty" });
                id=id.trim();
                if(id==="") return res.status(400).json({ error: "An id is empty" });
                if(!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ error: "at least one id is not valid" });
                const found = await transactions.findById(id);
                if (!found) throw new Error("at least one of ids does not have a corresponding transaction");
            });

            await Promise.all(checkTransactions);

            await transactions.deleteMany({ _id: {$in: _ids}});
            res.status(200).json({data: {message: "Transactions deleted"}, refreshedTokenMessage: res.locals.message});
        }
        else{
            res.status(401).json({error: adminAuth.cause});
        }
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}
