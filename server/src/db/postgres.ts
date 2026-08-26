const POSTGRES_URL = process.env.POSTGRES_URL;
if(!POSTGRES_URL) throw new Error('postgresdb endpoint url "POSTGRES_URL" is missing')

export const insertIntoTable = async (
    table: string, 
    data: object,
    columns: object
  ) => {
  try {
    const res = await fetch(POSTGRES_URL + '/tables/' + table, {
      method: 'post',
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        data,
        columns
      })
    })
    const resData = await res.json()
    if(!res.ok) throw resData

    return resData
  } catch (error) {
    console.log('err', error)
    throw error
  }
}

export const selectFromTable = async (table: string, filter: object, columns?: object) => {
  try {
    const res = await fetch(POSTGRES_URL + '/tables/' + table, {
      method: 'post',
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        filter,
        columns
      })
    })
    const resData = await res.json()
    if(!res.ok) throw resData

    return resData
  } catch (error) {
    throw error
  }
}

// export const transaction = async () => {
//   try {
//     await client.query('BEGIN')
    
//     await client.query('COMMIT')
//   } catch (error) {
//     await client.query('ROLLBACK')
//     throw error
//   } finally {
//     client.release()
//   }
// }

// export default pool