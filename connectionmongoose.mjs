import mongoose, { Mongoose } from "mongoose";
const uri = process.env.DB_CONNECTION;


async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await Mongoose.connect(uri);
    // Send a ping to confirm a successful connection
    console.log("Pinged your deployment. You successfully connected to Mongoose!");
  } catch(e) {
    console.log(e)
    await client.close();
  }
}

export default run;