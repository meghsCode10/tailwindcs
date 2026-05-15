const mongoose = require('mongoose');
const { Schema } = mongoose;


main()
    .then(() => console.log("connection successful"))
    .catch(err => console.log(err));


async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/relationDemo');
}


const userSchema = new Schema({
    userName: String,
    email: String,
});

const postSchema = new Schema({
    content: String,
    likes: Number,
    user: {
        type: Schema.Types.ObjectId,
        ref: 'User'
    }
});


const User = mongoose.model("User", userSchema);
const Post = mongoose.model("post", postSchema);

// const addData = async() => {
//     let user = await User.findOne({userName:"Rahul Mishra"});

//     let post2 = new Post({
//         content : "byee",
//         likes : 3,
        
//     })

//     post2.user = user;
//     // await user1.save();
//     await post2.save();

// }

// addData();

const getData = async() => {
  const res =  await Post.findOne({}).populate('user');
    console.log(res);
}

getData();