import { Router } from 'express'
import { sanitizePlanetInput, findAll, findOne, add, update, remove } from './planet.controler.js'

export const planetRouter = Router()

planetRouter.get('/', findAll)
planetRouter.get('/:id', findOne)
planetRouter.post('/', sanitizePlanetInput, add)
planetRouter.put('/:id', sanitizePlanetInput, update)
planetRouter.patch('/:id', sanitizePlanetInput, update)
planetRouter.delete('/:id', remove)