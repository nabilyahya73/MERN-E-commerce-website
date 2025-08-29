import mongoose,{Schema,Document} from "mongoose";

export interface Iuser extends Document {
    fullName:string,
    email:string,
    password:string,
}
const userSchema = new Schema<Iuser>({
    fullName:{type:String,required:true},
    email:{type:String,required:true},
    password:{type:String,required:true},
})
export const userModel = mongoose.model<Iuser>('users',userSchema) 