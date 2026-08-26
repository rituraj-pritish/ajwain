import express from 'express'
import { Collection, MongoClient, ObjectId } from 'mongodb';

const PORT = process.env.PORT
const MONGODB_URI = process.env.MONGODB_URI;
const MONGODB_DATABASE = process.env.MONGODB_DATABASE;

if(!MONGODB_URI) throw new Error('mongo connection uri "MONGODB_URI" is missing')

const client = new MongoClient(MONGODB_URI)
const db = client.db(MONGODB_DATABASE)

const app = express()
app.use(express.json())

const collectionRouter = express.Router()

const formatFilter = filter => {
    const formattedFilter = {...filter}
    if(formattedFilter._id) {
        formattedFilter._id = new ObjectId(formattedFilter._id)
    }
    return formattedFilter
}

const insertOne = async (req, res) => {
    const {name} = req.params
    const {data} = req.body
    try {
        const collection = db.collection(name)
        const resp = await collection.insertOne(data)
        res.send(resp)
    } catch (error) {
        res.statusCode = 400
        res.send(error)
    }
}

const findOne = async (req, res) => {
    const {name} = req.params
    const {filter, options} = req.body
    try {
        const collection = db.collection(name)

        const formattedFilter = formatFilter(filter)

        const resp = await collection.findOne(formattedFilter, options)
        res.send(resp || {})
    } catch (error) {
        res.statusCode = 400
        res.send(error)
    }
}

const updateOne = async (req, res) => {
    const {name} = req.params
    const {filter, data} = req.body
    try {
        const collection = db.collection(name)

        const formattedFilter = formatFilter(filter)

        const resp = await collection.updateOne(formattedFilter, {$set: data})
        res.send(resp)
    } catch (error) {
        res.statusCode = 400
        res.send(error)
    }
}

const deleteOne = async (req, res) => {
    const {name} = req.params
    const {filter} = req.body
    try {
        const collection = db.collection(name)

        const formattedFilter = formatFilter(filter)

        await collection.deleteOne(formattedFilter)
        res.sendStatus(200)
    } catch (error) {
        res.statusCode = 400
        res.send(error)
    }
}

collectionRouter.route('/:name')
    .post((req, res) => {
       const {filter} = req.body

       if(filter) {
            findOne(req, res)
       } else {
            insertOne(req, res)
       }
    })

    .put(updateOne)

    .delete(deleteOne)

app.use('/collections', collectionRouter)

app.listen(
    PORT,
    () => console.log(`mongodb listening on ${PORT}`)
)