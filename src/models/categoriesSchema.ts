import mongoose,{Schema,Document} from "mongoose";

interface Icategories extends Document{
    name:string,
    description: string;
    createdAt: Date;
    updatedAt: Date;
}
const categoriesSchema = new Schema<Icategories>({
    name:{type:String,required:true},
    description:{type:String,required:true},
},
{timestamps:true}


)
export const categoriesModel = mongoose.model<Icategories>("categories",categoriesSchema);
