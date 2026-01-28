import jwt from 'jsonwebtoken'
import { Query } from 'mongoose';
import dayjs from 'dayjs';

/**
 * Handle possible date filtering options in the query parameters for getTransactionsByUser when called by a Regular user.
 * @param req the request object that can contain query parameters
 * @returns an object that can be used for filtering MongoDB queries according to the `date` parameter.
 *  The returned object must handle all possible combination of date filtering parameters, including the case where none are present.
 *  Example: {date: {$gte: "2023-04-30T00:00:00.000Z"}} returns all transactions whose `date` parameter indicates a date from 30/04/2023 (included) onwards
 * @throws an error if the query parameters include `date` together with at least one of `from` or `upTo`
 */
export const handleDateFilterParams = (req) => {
    let query={}
    if (req.query===undefined){
        return query
    }

 
    
    if(req.query.date && (req.query.from || req.query.upTo)){
        throw new Error("You can't have the parameter date with the parameter from and upto" );
    }
    const regex = /^(?:20\d{2}|19\d{2}|0\d{2}|1\d{3})-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01])$/;

   if(req.query.date ){ 
      if (!regex.test(req.query.date)){
        throw new Error("Invalid format for date");

      }
       const date=dayjs(req.query.date).format("YYYY-MM-DD");
       const dateMin=date+"T00:00:00.000Z";
       const dateMax= date+"T23:59:59.999Z";
       const queryDate = {date: { $gte:  new Date(dateMin), $lte: new Date(dateMax)}};
       return queryDate;
    }  
    if(req.query.from && req.query.upTo){
        
        if(!regex.test(req.query.from) || !regex.test(req.query.upTo)){

            throw new Error("Invalid format for date");
        }


        const from=dayjs(req.query.from).format("YYYY-MM-DD");
        const upTo=dayjs(req.query.upTo).format("YYYY-MM-DD");
        const dateFrom=from+"T00:00:00.000Z";
        const dateUpTo= upTo+"T23:59:59.999Z";
        const queryBetween = {date: { $gte:  new Date(dateFrom), $lte: new Date(dateUpTo)}};
        return queryBetween;
    }
    else if(req.query.from && !req.query.upTo){
        if(!regex.test(req.query.from) ){

            throw new Error("Invalid format for date");
        }

        const from=dayjs(req.query.from).format("YYYY-MM-DD");
        const dateFrom=from+"T00:00:00.000Z";
        const queryFrom = {date: {$gte: new Date(dateFrom)}};
        return queryFrom;
    }
    else if (req.query.upTo && !req.query.from){
        if(!regex.test(req.query.upTo) ){

            throw new Error("Invalid format for date");
        }

        const upTo=dayjs(req.query.upTo).format("YYYY-MM-DD");
        const dateUpTo= upTo+"T23:59:59.999Z";
        const queryUpto = {date: {$lte: new Date(dateUpTo)}};
        return queryUpto;
    }
    else return query;
}

/**
 * Handle possible authentication modes depending on `authType`
 * @param req the request object that contains cookie information
 * @param res the result object of the request
 * @param info an object that specifies the `authType` and that contains additional information, depending on the value of `authType`
 *      Example: {authType: "Simple"}
 *      Additional criteria:
 *          - authType === "User":
 *              - either the accessToken or the refreshToken have a `username` different from the requested one => error 401
 *              - the accessToken is expired and the refreshToken has a `username` different from the requested one => error 401
 *              - both the accessToken and the refreshToken have a `username` equal to the requested one => success
 *              - the accessToken is expired and the refreshToken has a `username` equal to the requested one => success
 *          - authType === "Admin":
 *              - either the accessToken or the refreshToken have a `role` which is not Admin => error 401
 *              - the accessToken is expired and the refreshToken has a `role` which is not Admin => error 401
 *              - both the accessToken and the refreshToken have a `role` which is equal to Admin => success
 *              - the accessToken is expired and the refreshToken has a `role` which is equal to Admin => success
 *          - authType === "Group":
 *              - either the accessToken or the refreshToken have a `email` which is not in the requested group => error 401
 *              - the accessToken is expired and the refreshToken has a `email` which is not in the requested group => error 401
 *              - both the accessToken and the refreshToken have a `email` which is in the requested group => success
 *              - the accessToken is expired and the refreshToken has a `email` which is in the requested group => success
 * @returns true if the user satisfies all the conditions of the specified `authType` and false if at least one condition is not satisfied
 *  Refreshes the accessToken if it has expired and the refreshToken is still valid
 */

export const getUserByToken = (refreshToken) => {
    const userRequesting = jwt.verify(refreshToken, process.env.ACCESS_KEY);
    return userRequesting;
};




export const verifyAuth = (req, res, info) => {
    const cookie = req.cookies
    if (!cookie.accessToken || !cookie.refreshToken) {
        //res.status(401).json({ message: "Unauthorized" });
        return {flag: false, cause:"Unauthorized"};
    }
    try {
        const decodedAccessToken = jwt.verify(cookie.accessToken, process.env.ACCESS_KEY);
        const decodedRefreshToken = jwt.verify(cookie.refreshToken, process.env.ACCESS_KEY);
        if (!decodedAccessToken.username || !decodedAccessToken.email || !decodedAccessToken.role) {
            //res.status(401).json({ message: "Token is missing information" })
            return {flag: false, cause:"Token is missing information"};
        }
        if (!decodedRefreshToken.username || !decodedRefreshToken.email || !decodedRefreshToken.role) {
            //res.status(401).json({ message: "Token is missing information" })
            return {flag: false, cause:"Token is missing information"};

        }
        if (decodedAccessToken.username !== decodedRefreshToken.username || decodedAccessToken.email !== decodedRefreshToken.email || decodedAccessToken.role !== decodedRefreshToken.role) {
            //res.status(401).json({ message: "Mismatched users" });
            return {flag: false, cause:"Mismatched users"};

        }

        
        if(info.authType==="Admin"){
            if(decodedAccessToken.role!=="Admin"){
              //  res.status(401).json({ message: "User doesn't have Admin privileges" });
              return {flag: false, cause:"User doesn't have Admin privileges"};

            }
        }
        else if(info.authType==="Group"){
            const members = info.members;
             if(!members.includes(decodedAccessToken.email)){
               // res.status(401).json({ message: "User is not in the group" });
               return {flag: false, cause:"User is not in the group"};

            }
        }else if(info.authType==="User"){
            if(info.username!==decodedAccessToken.username){
              //res.status(401).json({ message: "User doesn't have Admin privileges" });
              return {flag: false, cause:"You can't access the info of another user"}; //FORSE RETURN DELL'ERRORE INGANNA
            }
        }

        return {flag: true};
    } catch (err) {
        if (err.name === "TokenExpiredError") {
            try {
                const refreshToken = jwt.verify(cookie.refreshToken, process.env.ACCESS_KEY)
                const newAccessToken = jwt.sign({
                    username: refreshToken.username,
                    email: refreshToken.email,
                    id: refreshToken.id,
                    role: refreshToken.role
                }, process.env.ACCESS_KEY, { expiresIn: '1h' })
                res.cookie('accessToken', newAccessToken, { httpOnly: true, path: '/api', maxAge: 60 * 60 * 1000, sameSite: 'none', secure: true })
                res.locals.message = 'Access token has been refreshed. Remember to copy the new one in the headers of subsequent calls'

                if(info.authType==="Admin"){
                    if(refreshToken.role!=="Admin"){
                      //  res.status(401).json({ message: "User doesn't have Admin privileges" });
                      return {flag: false, cause:"User doesn't have Admin privileges"};
        
                    }
                }
                else if(info.authType==="Group"){
                    const members = info.members;
                     if(!members.includes(refreshToken.email)){
                       // res.status(401).json({ message: "User is not in the group" });
                       return {flag: false, cause:"User is not in the group"};
        
                    }
                }else if(info.authType==="User"){
                    if(info.username!==refreshToken.username){
                      //res.status(401).json({ message: "User doesn't have Admin privileges" });
                      return {flag: false, cause:"You can't access the info of another user"};
        
                    }
                }
                
                return {flag: true};
            } catch (err) {
                if (err.name === "TokenExpiredError") {
                    return {flag: false, cause:"Token Expired"};
                } else {
                    return {flag: false, cause: err.name};                }
             
            }
        } else {
            return {flag: false, cause: err.name};                }

        }
    }


/**
 * Handle possible amount filtering options in the query parameters for getTransactionsByUser when called by a Regular user.
 * @param req the request object that can contain query parameters
 * @returns an object that can be used for filtering MongoDB queries according to the `amount` parameter.
 *  The returned object must handle all possible combination of amount filtering parameters, including the case where none are present.
 *  Example: {amount: {$gte: 100}} returns all transactions whose `amount` parameter is greater or equal than 100
 */
export const handleAmountFilterParams = (req) => {
    //const { min, max } = req.query;
    let amountFilter = {};
    if(req.query===undefined){
        return amountFilter;
    }
    
    // Creates MongoDB queries based on whether 'min', 'max' and 'amount' are present in the request
  
  
    if (req.query.min && req.query.max) {

        if(isNaN(new Number(req.query.min).valueOf()) || isNaN(new Number(req.query.max).valueOf())){
            throw new Error("Impossible to parse float");

        }
        amountFilter = { amount: { $gte: new Number(req.query.min).valueOf() , $lte: new Number(req.query.max).valueOf() }};
       
     
     } else if (req.query.min) {
      
        if(isNaN(new Number(req.query.min).valueOf())){
            throw new Error("Impossible to parse float");

        }
        amountFilter = { amount: { $gte:new Number(req.query.min).valueOf() }};
     
     } else if (req.query.max) {

        if(isNaN(new Number(req.query.max).valueOf())){
            throw new Error("Impossible to parse float");

        }
        amountFilter = { amount: { $lte:new Number(req.query.max).valueOf() }};
      
     }
    
        return amountFilter;
    }
