import jwt from 'jsonwebtoken';
const secret="Ayush$12345"
//const sessionIdToUserMap=new Map()
function setUser(user){

   // sessionIdToUserMap.set(id,user);
   return jwt.sign({

    _id:user._id,
    email:user.email,
    role:user.role,
   },secret)

}
// function setUser(id,user){
//     sessionIdToUserMap.set(id,user);
// }
// function getUser(id){
//     return sessionIdToUserMap.get(id);
// }
function getUser(token){
    if(!token) return null;
    try{
    return jwt.verify(token,secret);}
    catch(error){
        return null;
    }
}
export {setUser,getUser};