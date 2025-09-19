import { Router } from "express";
import{
  findAll,
  findOne,
  add,
  update,
  remove,
}from './galaxy.controler.js'

export const galaxyRouter = Router()

galaxyRouter.get('/', findAll)
galaxyRouter.get('/:id', findOne)
galaxyRouter.post('/', add)
galaxyRouter.put('/:id', update)
galaxyRouter.delete('/:id', remove)