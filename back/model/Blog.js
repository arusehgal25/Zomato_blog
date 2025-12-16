import {Schema,model} from 'mongoose';
const blogSchema = new Schema({
    title:String,
    intro:String,
    desc:String,
    img:String,
    intro2:String,
    desc2:String,
    list1:String,
    list2:String,
    list3:String,
    intro3:String,
    desc3:String,
    desc4:String,
},
{
    timestamps:true
})
export default model('Blog',blogSchema);
