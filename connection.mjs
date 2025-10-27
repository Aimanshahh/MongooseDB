import 'dotenv/config'
import  { MongoClient, ServerApiVersion } from "mongodb"

const uri = process.env.DB_CONNECTION ;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri);


async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } catch(e) {
    console.log(e)
    await client.close();
  }
}
run().catch(console.dir);

export const database= client.db("firstDB");