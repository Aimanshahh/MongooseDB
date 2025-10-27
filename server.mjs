import express from 'express'
import 'dotenv/config'

import run from './connectionmongoose.mjs';
import postRouter from './Route/Postroute';

const app = express()
const port = 3000

app.use(express.json())

run();

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})