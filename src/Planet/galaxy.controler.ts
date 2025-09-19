import { Request,Response } from "express";
import { orm } from "../shared/db/orm.js";
import { Galaxy } from "./galaxy.entity.js";
import {t} from '@mikro-orm/core'

const em = orm.em

async function findAll(req: Request, res: Response) {
  try {
    const galaxies = await em.find(Galaxy, {})
    res
      .status(200)
      .json({ message: 'found all galaxies', data: galaxies})
  } catch (error: any) {
    res.status(500).json({ message: error.message })
  }
}

async function findOne(req: Request, res: Response) {
  try {
    const id = Number.parseInt(req.params.id)
    const galaxy = await em.findOneOrFail(Galaxy, { id })
    res
      .status(200)
      .json({ message: 'found galaxy', data: galaxy })
  } catch (error: any) {
    res.status(500).json({ message: error.message })
  }
}

async function add(req: Request, res: Response) {
  try {
    const galaxy = em.create(Galaxy, req.body)
    await em.flush()
    res
      .status(201)
      .json({ message: 'character galaxy', data: galaxy })
  } catch (error: any) {
    res.status(500).json({ message: error.message })
  }
}

async function update(req: Request, res: Response) {
  try {
    const id = Number.parseInt(req.params.id)
    const galaxy = em.getReference(Galaxy, id)
    em.assign(galaxy, req.body)
    await em.flush()
    res.status(200).json({ message: 'galaxy updated' })
  } catch (error: any) {
    res.status(500).json({ message: error.message })
  }
}

async function remove(req: Request, res: Response) {
  try {
    const id = Number.parseInt(req.params.id)
    const galaxy = em.getReference(Galaxy, id)
    await em.removeAndFlush(galaxy)
    res.status(200).send({ message: 'galaxy deleted' })
  } catch (error: any) {
    res.status(500).json({ message: error.message })
  }
}

export { findAll, findOne, add, update, remove }