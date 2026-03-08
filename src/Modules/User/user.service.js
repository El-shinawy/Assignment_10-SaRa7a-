import * as dbService from "../../DB/database.respository.js";
import UserModel from "../../DB/Models/user.model.js";
import { successResponse } from "../../Utils/response/succeess.response.js";
import { decrypt } from "../../Utils/security/encytpion.security.js";


export const getprofile = async ( req , res )=>{
    const { id } = req.params ;

    const user = await dbService.findByID( {
        model : UserModel ,
        id : id
    } );
    if( user ){
        user.phone = await decrypt( user.phone );
    }
    return successResponse({
        res,
        message :"Done" ,
        statusCode : 200,
        data :{ user },
    });

};