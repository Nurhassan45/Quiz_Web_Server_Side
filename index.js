import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import { MongoClient, ObjectId, ServerApiVersion } from "mongodb";

dotenv.config();

const app =express();
const port =process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/',(req,res)=>{
    res.send('Server running');
})


const uri = "mongodb+srv://nurHassanRabbi:3dmvIM8y5ldncQxc@cluster0.ybtne86.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    await client.connect();
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
    //create db 
    const db =client.db('QuizProject');
    const QuizCollection=db.collection('Quizes');
    const quizResult=db.collection('QuizResult');


    // Quiz section start here 
   
    //Get all quizes 
    app.get('/quizes',async(req,res)=>{
        const result = await QuizCollection.find().toArray();
        res.send(result);
    })

    //Get Quiz By id 
    app.get('/quizes/:id', async(req,res)=>{
      const id =req.params.id;
      const result = await QuizCollection.findOne({_id: new ObjectId(id)})
      res.send(result)
    })
    // Quiz post Section
    app.post('/quizzes/add',async(req,res)=>{
      const data =req.body;
      const result =await QuizCollection.insertOne(data);
      res.send(result);
    })

    app.post('/quiz/submit',async(req,res)=>{
       const data =req.body;
      const result =await quizResult.insertOne(data);
      res.send(result);
    })

      // Quizes get by add user;
  //    app.get('/quiz/add/:email',async(req,res)=>{
  //     const email =req.params.email;
  //     const result =await QuizCollection.find
  //     email?console.log(email):console.log(`email nai `)

  // });
  } 
   


  
  catch(err) {console.log(err)}
}
run().catch(console.dir);

 
app.listen (port,()=>{
    console.log(`Server running on ${port}`);
})