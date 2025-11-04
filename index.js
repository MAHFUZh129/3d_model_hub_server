const express = require('express')
const cors = require('cors')
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const app = express()
const port = 5000
app.use(cors())
app.use(express.json())


const uri = "mongodb+srv://model_db:O1wQs6tIQuZUODII@cluster0.7gwzlnt.mongodb.net/?appName=Cluster0";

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
        const db = client.db('model_db');
        const modelColl = db.collection('models')

        //    API
        // get{find,findone}
        app.get('/models', async (req, res) => {
            const result = await modelColl.find().toArray()
            res.send(result)
        })


        app.get('/latest-models', async (req, res) => {
            const result = await modelColl.find().sort({created_at:1}).limit(6).toArray()
            res.send(result)
        })


        app.get('/models/:id', async (req, res) => {
            const { id } = req.params
            const objectId = new ObjectId(id)
            const result = await modelColl.findOne({ _id: objectId })
            res.send(result)


        })

        // post{insert,inserone}
        app.post('/models', async (req, res) => {
            const data = req.body
            console.log(data)
            const result = await modelColl.insertOne(data)
            res.send({
                success: true, result
            })
        })

        // Put{updateone,updatemany}
        app.put('/models/:id', async (req, res) => {
            const { id } = req.params
            const data = req.body
            const objectId = new ObjectId(id)
            const filter = { _id: objectId }
            const update = {
                $set: data
            }
            const result = await modelColl.updateOne(filter, update)
            res.send(result)

        })

        // delete{deleteone,deletemany}

        app.delete('/models/:id', async (req, res) => {
            const { id } = req.params
            const objectId = new ObjectId(id)
            const result = await modelColl.deleteOne({ _id: objectId })
            res.send(result)
        })

        await client.db("admin").command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } finally {

    }
}
run().catch(console.dir);



app.get('/', (req, res) => {
    res.send('Hello !')
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
