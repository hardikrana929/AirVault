const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const connection = await mongoose.connect(process.env.MONGO_URI);
        console.log(`Mongodb Connected : ${connection.connection.host}`);

    } catch (err) {
        console.log(`Database Error : ${err.message}`)
        process.exit(1);
    }
}

module.exports = connectDB;