import crypto from 'node:crypto'

import { ValidationError } from "./errors.js";

export const capitalizeFirstLetter = (string: string) => {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

export const isEmpty = (value: string, field: string) => {
  if(!value || value.trim().length === 0) {
    throw new ValidationError(field, 'cannot be empty')
  }
}

function isValidEmail(value: string) {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/i
  if(!emailRegex.test(value)) {
    throw new ValidationError('email', 'is not valid')
  }
}

function includesSpaces(value: string, field: string) {
  if(value.includes(' ')) {
    throw new ValidationError(field, 'cannot contain space')
  }
}

function hasMinLength(value: string, length: number, field: string) {
  if(value.length < length) {
    throw new ValidationError(field, `must be minimum ${length} characters`)
  }
}

export function validateEmail(email: string) {
  isEmpty(email, 'email')
  isValidEmail(email)
}

export function validatePassword(password: string) {
  isEmpty(password, 'password') 
  includesSpaces(password, 'password')
  hasMinLength(password, 8, 'password')
}

export function getHash(data: string) {
  const HASH_ALGORITHM = 'sha-256'
  return crypto.hash(HASH_ALGORITHM, data)
}

export function compareHash(hash: crypto.BinaryLike, data: string) {
  return getHash(data) === hash;
}
