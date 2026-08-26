const MONGO_URL = process.env.MONGO_URL;
if(!MONGO_URL) throw new Error('mongodb endpoint url "MONGO_URL" is missing')

export const addToCollection = async (
  collection: string,
  body: object
) => {
  try {
    const res = await fetch(MONGO_URL + '/collections/' + collection, {
      method: 'post',
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        data: body
      })
    })
    const data = await res.json()
    if(!res.ok) throw data

    return data
  } catch (error) {
    throw error
  }
}

export const findOneInCollection = async (
  collection: string,
  filter: object,
  options?: object
) => {
  try {
    const res = await fetch(MONGO_URL + '/collections/' + collection, {
      method: 'post',
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        filter,
        options
      })
    })
    const data = await res.json()
    if(!res.ok) throw data

    return data
  } catch (error) {
    console.log('er', error)
    throw error
  }
}

export const updateOneInCollection = async (
  collection: string,
  filter: object,
  data: object
) => {
  console.log('fil', filter, data)
  try {
    const res = await fetch(MONGO_URL + '/collections/' + collection, {
      method: 'put',
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        filter,
        data
      })
    })
    console.log('res', res)
    const resData = await res.json()
    if(!res.ok) throw resData

    return resData
  } catch (error) {
    console.log('err', error)
    throw error
  }
}

export const deleteOneInCollection = async (collection: string, filter: object) => {
  try {
    const res = await fetch(MONGO_URL + '/collections/' + collection, {
      method: 'delete',
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        filter
      })
    })
    const resData = await res.json()
    if(!res.ok) throw resData

    return resData
  } catch (error) {
    throw error
  }
}
