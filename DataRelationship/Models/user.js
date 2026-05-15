
const mongoose = require('mongoose');
const {Schema} = mongoose;


main()
.then(() => console.log("connection successful"))
.catch(err => console.log(err));


async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/relationDemo');
}

const userSchema = new Schema({
    name: String,
    address : [
        {
            _id: false,
            location: String,
            city: String,
    },
],
});

const User =  mongoose.model("User", userSchema);

const addUsers = async() => {
    let user1 = new User({
        name: "Rakesh Sharma",
        addresses: [{
            location: "123, ABC Street",
            city: "New York",
        }],
    });
    user1.address.push({location: "456, DEF Street", city: "Los Angeles"});
    const result = await user1.save();
    console.log(result);
}

addUsers();
