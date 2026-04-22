const mongoose = require("mongoose");

const dbConnect = () => {
    mongoose.set("strictQuery", true);

    mongoose.connect("mongodb://127.0.0.1:27017/login_adso")
        .then(() => console.log("Conexión exitosa"))
        .catch((err) => console.log(err.message));
};

module.exports = dbConnect;