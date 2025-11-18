// import mongoose from "mongoose";
// import { Doctor } from "./models/doctorModel.js"; // adjust path if needed

// const MONGO_URI = "mongodb://127.0.0.1:27017/dabs"; // or your Atlas URI

// const run = async () => {
//   try {
//     await mongoose.connect(MONGO_URI);
//     await Doctor.updateMany({}, { isAvailable: true }); 
//     console.log("Doctors updated successfully ✅");
//   } catch (err) {
//     console.error("Error:", err);
//   } finally {
//     mongoose.connection.close();
//   }
// };

// run();
