import { capitalizeFirstLetter } from "./utils.js"

export const ERROR_MESSAGE_PROPERTY = 'message'
export const ERROR_FIELD_PROPERTY = 'field'

export class ValidationError {
  [ERROR_FIELD_PROPERTY]: string
  [ERROR_MESSAGE_PROPERTY]: string

  constructor(field: string, message: string) {
    this[ERROR_FIELD_PROPERTY] = field
    this[ERROR_MESSAGE_PROPERTY] = `${capitalizeFirstLetter(field)} ${message}`
  }
}
