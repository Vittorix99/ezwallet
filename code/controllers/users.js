import { Group, GroupSchema, User } from "../models/User.js";
import { transactions } from "../models/model.js";
import { verifyAuth, getUserByToken } from "./utils.js";
import { validEmail } from "./auth.js";
import jwt from 'jsonwebtoken'

/**
 * Return all the users
  - Request Body Content: None
  - Response `data` Content: An array of objects, each one having attributes `username`, `email` and `role`
  - Optional behavior:
    - empty array is returned if there are no users
 */

    const infoAdmin = { authType: "Admin" };
    const infoSimple = { authType: "Simple" };
    
    export const getUsers = async (req, res) => {
      try {
        const adminAuth = verifyAuth(req, res, { authType: "Admin" });
        if (adminAuth.flag) {
          const users = await User.find({}).select("username email role");
          // Mapping over the users array to create a new array of userToRetrieve objects
          const userToRetrieve = users.map(user => ({
            username: user.username,
            email: user.email,
            role: user.role
          }));
          res.status(200).json({data:userToRetrieve, refreshedTokenMessage: res.locals.message});
        }
        else {
          res.status(401).json({ message: "Unauthorized access. Only admin users can access this resource." });
        }    
      } catch (error) {
        return res.status(400).json({ message: error.message });
      }
    }
    
    

/**
 * Return information of a specific user
  - Request Body Content: None
  - Response `data` Content: An object having attributes `username`, `email` and `role`.
  - Optional behavior:
    - error 401 is returned if the user is not found in the system
 */
    export const getUser = async (req, res) => {
      try {
        const username = req.params.username;
        let user = null;
    
        const userAuth = verifyAuth(req, res, { authType: "User", username: username });
        const adminAuth = verifyAuth(req, res, { authType: "Admin" });
        
        if (userAuth.flag || adminAuth.flag) {
          user = await User.findOne({ username: username }, 'username email role');
        }else {
          res.status(401).json({ message: "Unauthorized access. The user is neither the same user as the one in the route parameter nor an admin." });
          return;
        }
    
        if (!user) return res.status(400).json({ message: "User not found" });
    
        return res.status(200).json({data: {username: user.username, email: user.email, role: user.role}, refreshedTokenMessage: res.locals.message});
    
      } catch (error) {
        res.status(400).json({ error: error.message })
      }
    }

/**
 * Create a new group
  - Request Body Content: An object having a string attribute for the `name` of the group and an array that lists all the `memberEmails`
  - Response `data` Content: An object having an attribute `group` (this object must have a string attribute for the `name`
    of the created group and an array for the `members` of the group), an array that lists the `alreadyInGroup` members
    (members whose email is already present in a group) and an array that lists the `membersNotFound` (members whose email
    +does not appear in the system)
  - Optional behavior:
    - error 401 is returned if there is already an existing group with the same name
    - error 401 is returned if all the `memberEmails` either do not exist or are already in a group
 */
    export const createGroup = async (req, res) => {
      try {
        const groupName = req.body.name;
        const members = req.body.memberEmails || [];
        var membersNotFound = [];
        let alreadyInGroup = [];
        let invalidEmails = [];
    
    
        const simpleAuth = verifyAuth(req, res, { authType: "Simple" });
    
        if (simpleAuth.flag) {
          const group = await Group.findOne({ name: groupName });
          
          // Checking for necessary attributes in request body
          if(!groupName || groupName.trim() === '' || members.length === 0) {
            return res.status(400).json("Request body doesn't contain necessary attributes");
          }

          // Group name already exists
          if (group) {
            return res.status(400).json({message:"Group with this name already exists"});
          }
    
          const mailUserRequesting = getUserByToken(req.cookies.refreshToken).email;
          const existInGroupAlready = await Group.find({ members: { $elemMatch: { email: mailUserRequesting } } });
    
          // The user creating the group is already in a group
          if (existInGroupAlready.length > 0) {
            return res.status(400).json({message:"User that creates the group is already in a group"});
          }
    
          if (!members.includes(mailUserRequesting)) {
            members.push(mailUserRequesting);
          }
    
          let membersObject = [];
    
          const emailRegex = /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/;
    
          for (let member of members) {
    
            // Member email is empty or invalid
            if(member.trim() === '' || !emailRegex.test(member)) {
              //return res.status(400).json({message: "Invalid emails found", invalidEmail: member});
              return res.status(400).json({message: "Invalid emails found"})
            }

            const groups = await Group.find({ members: { $elemMatch: { email: member }}});
            if (groups.length > 0) {
              alreadyInGroup.push(member);
              continue;
            }
            const user = await User.findOne({ email: member });
            // Member not found in the system
            if (!user) {
              membersNotFound.push(member);
              continue;
            }
    
            const userID = user._id;
            const memberObject = {
              email: member,
              user: userID
            };
            membersObject.push(memberObject);
          }
          if (membersNotFound.length + alreadyInGroup.length === members.length-1) {
            return res.status(400).json({message:"All the members are not found or they are already in other groups"});
          }
    
          const newGroup = await Group.create({ name: groupName, members: membersObject });
          const newGroupMembersOnlyEmails = newGroup.members.map(memberObject => ({email: memberObject.email}));
          const data = {
            group: {
              name: newGroup.name,
              members: newGroupMembersOnlyEmails
            },
            membersNotFound: membersNotFound,
            alreadyInGroup: alreadyInGroup
          };
          return res.status(200).json({data:data, refreshedTokenMessage: res.locals.message});
        } else {
          return res.status(401).json(simpleAuth.cause);
        }
      } catch (err) {
        return res.status(400).json(err.message);
      }
    };

/**
 * Return all the groups
  - Request Body Content: None
  - Response `data` Content: An array of objects, each one having a string attribute for the `name` of the group
    and an array for the `members` of the group
  - Optional behavior:
    - empty array is returned if there are no groups
 */
  export const getGroups = async (req, res) => {
    try {
      const adminAuth = verifyAuth(req, res, { authType: "Admin" });
  
      if (adminAuth.flag) {
        const groups = await Group.find({});
        let data = [];
  
        data = groups.map(item => ({
          name: item.name,
          members: item.members.map(member => ({email: member.email}))
        }));
  
        return res.status(200).json({data: data, refreshedTokenMessage: res.locals.refreshedTokenMessage});
      }
      else {
        return res.status(401).json({ message: "Unauthorized access. Only admin users can access this resource." });
      }
    } catch (err) {
      return res.status(400).json({ message: err.message });
    }
  }
/**
 * Return information of a specific group
  - Request Body Content: None
  - Response `data` Content: An object having a string attribute for the `name` of the group and an array for the 
    `members` of the group
  - Optional behavior:
    - error 401 is returned if the group does not exist
 */
    export const getGroup = async (req, res) => {
      try {
        const groupName = req.params.name;
        const group = await Group.findOne({ name: groupName });
    
        if (!group) {
          return res.status(400).json({ error: "Group does not exist in the database" });
        }
    
        const members = group.members.map(member => member.email);
        const membersToRet = group.members.map( member => ({ email: member.email }));
    
        const infoGroup = { authType: "Group", members: members };
    
        const verifyGroup = verifyAuth(req, res, infoGroup);
    
        const data = {
          name: groupName,
          members: membersToRet
        };
    
        if (verifyGroup.flag) {
          return res.status(200).json({ data: { group: data }, refreshedTokenMessage: res.locals.refreshedTokenMessage });
        } else {
          const verifyAdmin = verifyAuth(req, res, { authType: "Admin" });
          if (verifyAdmin.flag) {
            return res.status(200).json({ data: { group: data }, refreshedTokenMessage: res.locals.refreshedTokenMessage });
          } else {
            return res.status(401).json(verifyAdmin.cause);
          }
        }
      } catch (err) {
        return res.status(400).json({ error: err.message });
      }
    };

/**
 * Add new members to a group
  - Request Body Content: An array of strings containing the emails of the members to add to the group
  - Response `data` Content: An object having an attribute `group` (this object must have a string attribute for the `name` of the
    created group and an array for the `members` of the group, this array must include the new members as well as the old ones), 
    an array that lists the `alreadyInGroup` members (members whose email is already present in a group) and an array that lists 
    the `membersNotFound` (members whose email does not appear in the system)
  - Optional behavior:
    - error 401 is returned if the group does not exist
    - error 401 is returned if all the `memberEmails` either do not exist or are already in a group
 */
    export const addToGroup = async (req, res) => {
      try {
        const groupName = req.params.name;
        const members = req.body.emails || [];
        let membersNotFound = [];
        let alreadyInGroup = [];
        let invalidEmails = [];
        let membersObject = [];
        let allMembers = [];
        
        if (members.length === 0) {
          return res.status(400).json({message:"Request body doesn't contain necessary attributes"});
        }
        const group = await Group.findOne({ name: groupName });

        if (!group) {
          return res.status(400).json({message:"Group does not exist"});
        }
        else
          allMembers=group.members.map(member => member.email)
        
        const adminRoute = req.path.endsWith('insert') ? true : false;

        const simpleAuth = verifyAuth(req, res, { authType: "Group", groupName: groupName, members:allMembers});
        const adminAuth = verifyAuth(req, res, { authType: "Admin" });
        if (!simpleAuth.flag && !adminAuth.flag) {
          return res.status(401).json(simpleAuth.cause);
        }
        if(adminRoute && !adminAuth.flag)
          return res.status(401).json({message: "this route is reserved for Admin"});
    
       

        const emailRegex = /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/;
    
        for (const member of members) {
          if(member.trim() === '' || !emailRegex.test(member)) {
            return res.status(400).json({message: "Invalid emails found", invalidEmails: invalidEmails});
          }
    
          const groups = await Group.findOne({ 'members': { $elemMatch: { email: member } } });
    
          if (groups) {
            alreadyInGroup.push(member);
            continue;
          }
    
          const user = await User.findOne({ email: member });
    
          if (!user) {
            membersNotFound.push(member);
            continue;
          }
    
          const userID = user._id;
          const memberObject = {
            email: member,
            user: userID
          };
    
          membersObject.push(memberObject);
          
          allMembers.push(member);
        }

        if (membersNotFound.length + alreadyInGroup.length === members.length) {
          return res.status(400).json("All the provided emails are either not found or they are already in other groups");
        }
    
        group.members = [...group.members, ...membersObject];
        //await group.save();
        Group.updateOne({name:group.name},{members:allMembers})
    
        const data = {
          group: {
            name: group.name,
            members: group.members.map(memberObject => ({email: memberObject.email}))
          },
          membersNotFound: membersNotFound,
          alreadyInGroup: alreadyInGroup
        };
    
        return res.status(200).json({data:data, refreshedTokenMessage: res.locals.refreshedTokenMessage});
    
      } catch (err) {
        return res.status(400).json(err.message);
      }
    };
    
    
/**
 * Remove members from a group
  - Request Body Content: An object having an attribute `group` (this object must have a string attribute for the `name` of the
    created group and an array for the `members` of the group, this array must include only the remaining members),
    an array that lists the `notInGroup` members (members whose email is not in the group) and an array that lists 
    the `membersNotFound` (members whose email does not appear in the system)
  - Optional behavior:
    - error 401 is returned if the group does not exist
    - error 401 is returned if all the `memberEmails` either do not exist or are not in the group
 */
    export const removeFromGroup = async (req, res) => {
      try {
          const groupName = req.params.name;
          const emailsToRemove = req.body.emails;
          
          const info = req.path.endsWith('remove') ? infoSimple : infoAdmin;
          const auth = verifyAuth(req, res, info);
          if (!auth.flag) {
              return res.status(401).json(auth.cause);
          }

          if (!emailsToRemove || !emailsToRemove.length) {
            return res.status(400).json({ message: "No emails provided in the request body." });
          } 

          let group = await Group.findOne({ name: groupName });
          if (!group) {
            return res.status(400).json({ message: "Group name does not represent a group in the database." });
          }

          if(emailsToRemove.length===1)
            return res.status(400).json({ message: "Group should contain at least one member. You can't delete the last one"});
  
          const notInGroup = [];
          const membersNotFound = [];
          const invalidEmails = [];
          const emailRegex = /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/;
  
          for (let email of emailsToRemove) {
              if (!emailRegex.test(email)) {
                return res.status(400).json({ message: "Invalid emails found", invalidEmails: invalidEmails });
              }
              const memberExists = await User.findOne({email: email});
              if (!memberExists) {
                  membersNotFound.push(email);
                  continue;
              }
              const memberIndex = group.members.findIndex(member => member.email === email);
              if (memberIndex === -1) {
                  notInGroup.push(email);
                  continue;
              }
              group.members.splice(memberIndex, 1);
          }
  
          if (emailsToRemove.length === (notInGroup.length + membersNotFound.length)) {
              return res.status(400).json({ message: "None of the provided emails represent users that belong to the group or exist in the database." });
          }

  
          //await group.save();
  
          const newGroupMembersOnlyEmails = group.members.map(memberObject => ({ email: memberObject.email }));
          await Group.updateOne({group:groupName}, {members:newGroupMembersOnlyEmails})
          
          const data = {
              group: {
                  name: group.name,
                  members: newGroupMembersOnlyEmails
              },
              notInGroup: notInGroup,
              membersNotFound: membersNotFound
          };
  
          return res.status(200).json({ data: data, refreshedTokenMessage: res.locals.message });
  
      } catch (err) {
          return res.status(400).json({ error: err.message });
      }
  };
  
  
  
/**
 * Delete a user
  - Request Parameters: None
  - Request Body Content: A string equal to the `email` of the user to be deleted
  - Response `data` Content: An object having an attribute that lists the number of `deletedTransactions` and a boolean attribute that
    specifies whether the user was also `deletedFromGroup` or not.
  - Optional behavior:
    - error 401 is returned if the user does not exist 
 */
    export const deleteUser = async (req, res) => {
      try {
          // Verify admin authorization
          const adminAuth = verifyAuth(req, res, { authType: "Admin" });
  
          if (!adminAuth.flag) {
              return res.status(401).json(adminAuth.cause);
          }
  
          // Validate and extract user email from request body
          const userEmail = req.body.email;
  
          // Validation
          if (!userEmail || userEmail.trim() === "") {
              return res.status(400).json({ message: "Email cannot be empty." });
          }
  
          const emailRegex = /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/;
          if (!emailRegex.test(userEmail)) {
              return res.status(400).json({ message: "Email format is invalid." });
          }
  
          // Find the user
          const user = await User.findOne({ email: userEmail });
  
          if (!user) {
              return res.status(400).json({ message: "User does not exist." });
          }
          if (user.role === 'Admin') {
            return res.status(400).json({ message: "Admins cannot be deleted." });
          }
  
          // Remove user from the group they're part of, if any
          let deletedFromGroup = false;
          const group = await Group.findOne({ 'members.email': userEmail });
          if (group) {
              group.members = group.members.filter(member => member.email !== userEmail);
              
              // If user is the last user in a group, delete the group
              if (group.members.length === 0) {
                  await Group.deleteOne({ _id: group._id });
              } else {
                  await Group.updateOne({name:group.name}, {members:group.members});
              }
  
              deletedFromGroup = true;
          }
  
          // Delete user transactions
          const deletedTransactions = await transactions.deleteMany({ user: user._id });
  
          // Delete the user
          await User.deleteOne({ _id: user._id });
  
          // Prepare response data
          const data = {
            deletedTransactions: deletedTransactions.deletedCount,
            deletedFromGroup: deletedFromGroup
          };
  
          return res.status(200).json({ data: data, refreshedTokenMessage: res.locals.refreshedTokenMessage });
      } catch (err) {
          return res.status(400).json({ error: err.message });
      }
  };
  
  

/**
 * Delete a group
  - Request Body Content: A string equal to the `name` of the group to be deleted
  - Response `data` Content: A message confirming successful deletion
  - Optional behavior:
    - error 401 is returned if the group does not exist
 */
    export const deleteGroup = async (req, res) => {
      try {
        // Verify admin authorization
        const adminAuth = verifyAuth(req, res, { authType: "Admin" });
    
        if (!adminAuth.flag) {
          return res.status(401).json(adminAuth.cause);
        }
    
        // Check if request body contains the necessary attributes
        if (!req.body || req.body.name===undefined) {
          return res.status(400).json({ message: "Request body must contain a name attribute." });
        }
    
        // Extract group name from request body
        let groupName = req.body.name;
    
        // Check if name is a string and not an empty string
        if (typeof groupName !== 'string' || groupName.trim() === '') {
          return res.status(400).json({ message: "Invalid request format. Name must be a string and not empty." });
        }
    
        // Find the group
        const group = await Group.findOne({ name: groupName });
    
        if (!group) {
          return res.status(400).json({ message: "Group does not exist." });
        }
    
        // Delete the group
        await Group.deleteOne({ _id: group._id });
    
        // Prepare response data
        const data = {
          message: "Group deleted successfully"
        };
    
        return res.status(200).json({ data: data, refreshedTokenMessage: res.locals.refreshedTokenMessage });
      } catch (err) {
        res.status(400).json({ message: err.message });
      }
    }