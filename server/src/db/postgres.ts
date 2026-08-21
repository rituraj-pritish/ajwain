import { Pool, type QueryResultRow} from 'pg'

const pool = new Pool()

export const insertInto = 
  async <Row extends QueryResultRow>(table: string, keyValPairs: object): 
    Promise<Row[]> => {
  const keys = Object.keys(keyValPairs)
  const values = Object.values(keyValPairs)

   const query = {
      text: `INSERT INTO ${table} (${keys.map(key => key).join(',')}) VALUES(${keys.map((_, idx) => '$' + (idx + 1)).join(',')})`,
      values: values,
    }
 
    const {rows} = await pool.query<Row>(query)

    return rows
}

export const selectFrom = 
  async <Row extends QueryResultRow>(table: string, keyValPairs: object):
    Promise<Row[]> => {
  const keys = Object.keys(keyValPairs)
  const values = Object.values(keyValPairs)

  const query = `
    select * from ${table}
    where (${keys.map(key => key).join(',')}) = (${values.map(val => "\'" + val + "\'").join(',')});
  `

  const {rows} = await pool.query<Row>(query)

  return rows
}

export default pool