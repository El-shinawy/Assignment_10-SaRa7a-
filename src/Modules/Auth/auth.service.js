import UserModel from "../../DB/Models/user.model.js";
import { create, findOne } from "../../DB//database.respository.js";
import { BadRequestException, ConflictException, NotFoundException } from "../../Utils/response/error.response.js";
import { successResponse } from "../../Utils/response/succeess.response.js";
import { compareHash, generateHash } from "../../Utils/security/hash.security.js";
import { HashEnum } from "../../Utils/enums/security.enum.js";
import { encrypt } from "../../Utils/security/encytpion.security.js";

export const signUp = async (req, res) => {
    const { firstName, lastName, email, password , phone} = req.body;

    if (await findOne ( {  model : UserModel , filter : { email } } ))
        throw ConflictException({ message : "User already exists" });

    const hashedPassword = await generateHash({ 
        plainText: password,
        algo : HashEnum.Argon,

    });
    const encryptedData = await encrypt( phone )

    const user = await create({ 
        model : UserModel, 
        data : [{ 
            firstName, 
            lastName, 
            email, 
            password:hashedPassword , 
            phone:encryptedData
        }
    ]
    });

    return successResponse({
        res,
        statusCode : 201,
        message : "User created successfully",
        data : { user }
    });

};

export const login = async (req, res) => {
     
    const { email , password } = req.body;
    const user = await findOne ( {  model : UserModel , filter : { email  } } )


     if ( !user )
    throw NotFoundException({ message : "User not found" });

     const ispasswordValid = await compareHash({
        plainText : password,
        cipherText: user.password,
        algo : HashEnum.Argon
    });

    if (!ispasswordValid)
        throw BadRequestException({message : "Invalid email or password "})

    return successResponse({
        res,
        statusCode : 200,
        message : "Login successful",
        data : { user },
    });


}