import connectDB from "./DB/connection.js";
import { authRouter , userRouter } from "./Modules/index.js";
import { globalErrorHandler , NotFoundException } from "./Utils/response/error.response.js";
import { successResponse } from "./Utils/response/succeess.response.js";


const bootstrap = async ( app , express ) => {

    app.use(express.json());

    await connectDB()

    app.get("/" , (req, res) => {
        return successResponse({res,  statusCode: 200 ,message: " welcome to Sara7a App"});
    });



    app.use("/api/auth", authRouter);
    app.use("/api/user", userRouter);



    app.all("/*dummy", (req, res) => {
        throw NotFoundException({ message: " Not Found this route  check the route" });
        
    });

    app.use(globalErrorHandler);
 
}

export default bootstrap;