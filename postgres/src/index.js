import express from 'express'
import { Pool } from 'pg'

const PORT = process.env.PORT


const pool = new Pool()

const app = express()
app.use(express.json())

const tablesRouter = express.Router()

const insert = async (req, res) => {
    const {name} = req.params
    const {data, columns = {}} = req.body
    try {
        const keys = Object.keys(data)
        const values = Object.values(data)

        const query = {
            text: `INSERT INTO ${name} (${keys.map(key => key).join(',')}) VALUES(${keys.map((_, idx) => '$' + (idx + 1)).join(',')})` + (Object.keys(columns).length > 0 ? ` returning ${Object.keys(columns).map(column => column).join(',')}` : ''),
            values: values,
        }
        
        const {rows} = await pool.query(query)

        if(Object.keys(columns).length > 0) {
            res.send(rows[0])
        } else {
            res.statusCode = 200
            res.send({})
        }
    } catch (error) {
        res.statusCode = 400
        res.send(error)
    }
}

const select = async (req, res) => {
    const {name} = req.params
    const {filter, columns = {}} = req.body
    try {
        const keys = Object.keys(filter)
        const values = Object.values(filter)

        const query = `
            select ${Object.keys(columns).length > 0 ? Object.keys(columns).map(col => col).join(',') : '*'} from ${name}
            where (${keys.map(key => key).join(',')}) = (${values.map(val => "\'" + val + "\'").join(',')});
        `

        const {rows} = await pool.query(query)

        res.send(rows)
    } catch (error) {
        res.statusCode = 400
        res.send(error)
    }
    
}

tablesRouter.route('/:name')
    .post((req, res) => {
        const {filter} = req.body

        if(filter) {
            select(req, res)
        } else {
            insert(req, res)
        }
    })

app.use('/tables', tablesRouter)

app.listen(
    PORT,
    () => console.log(`postgres listening on ${PORT}`)
)