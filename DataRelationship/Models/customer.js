
const mongoose = require('mongoose');
const { Schema } = mongoose;


main()
    .then(() => console.log("connection successful"))
    .catch(err => console.log(err));


async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/relationDemo');
}

const orderSchema = new Schema({
    items: String,
    price: Number,
});

const customerSchema = new Schema({
    name: String,
    orders: [{ type: Schema.Types.ObjectId, ref: 'Order' }],
});

const Order = mongoose.model("Order", orderSchema);
const Customer = mongoose.model("Customer", customerSchema);


///////////////////////////////////////////////////////

// const addCustomer = async () => {
// let cust1 = new Customer(
//     {
//         name: "Rahul Kumar"
//     });
//     let order1 = await Order.findOne({items: 'Chips'});
//     let order2 = await Order.findOne({items: 'Samosa'});
//  cust1.orders.push(order1);
//  cust1.orders.push(order2);
// await cust1.save();
// addCustomer();


// const addOrders = async () => {
//     const res = await Order.insertMany([
//     {items: "Chips", price: 10 },
//     {items: "Samosa", price: 12 },
//     {items: "Chocolate", price: 5 },
//     ]);
//     console.log(res);
// };
// addOrders();

//////////////////////////////////////////////////////

//Fucntion
// const findCustomer = async () => {
//     let result = await Customer.find({}).populate("orders");
//     console.log(result[0]);
// };
// findCustomer();

// const addCust = async () => {
//     let newCust = new Customer({
//         name: "Karan Arjun"
//     });

//     let newOrder = new Order({
//         items: "Pizza",
//         price: 250,
//     })
//     newCust.orders.push(newOrder);
//     console.log(await newCust.save());
//     console.log(await newOrder.save());
// };
// addCust();

const delCust = async () => {
    let data = await Customer.findByIdAndDelete('68223acaeb9e572809de9738');
    console.log(data);
}
delCust();