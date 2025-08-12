import {Request, Response, NextFunction} from 'express'
import { Planet } from './planet.entity.js'
import {orm} from '../shared/db/orm.js'

const em = orm.em

function sanitizePlanetInput(
  req: Request,
  res: Response,
  next: NextFunction
){
    req.body.sanitizedInput = {
    name: req.body.name,
    description: req.body.description,
    posX: req.body.posX,
    posY: req.body.posY,
    posZ: req.body.posZ,
}
Object.keys(req.body.sanitizedInput).forEach((key) => {
    if (req.body.sanitizedInput[key] === undefined) {
      delete req.body.sanitizedInput[key]
    }
  })
  next()
}

async function findAll(req:Request,res:Response){
  try{
    const planets = await em.find(Planet,{})
    res.status(200).json({message:'found all planets',data: planets})
  }catch(error:any){
    res.status(500).json({message: error.message})
  }
}

async function findOne(req: Request, res: Response){
  try{
    const id = Number.parseInt(req.params.id)
    const planet = await em.findOneOrFail(Planet, {id})
    res.status(200).json({message: 'planet founded!',data:planet})
  }catch(error: any){
    res.status(500).json({message: error.message})
  }
}

async function add(req: Request, res: Response){
  try{
    const planetNew = em.create(Planet,req.body)
    await em.flush() //ejecuta un commit a la base de datos
    res.status(201).json({message: 'planet created succesfully!',data:planetNew})
  }catch(error: any){
    res.status(500).json({message: error.message})
  }
}

async function update(req: Request, res: Response){
  try{
	  const id = Number.parseInt(req.params.id)
	  const planet = await em.getReference(Planet, id) //Se pasa la entidad y la clave 	primaria de la entidad
	  em.assign(planet, req.body)
	  await em.flush()
	  res.status(200).json({message: 'planet updated!'})
  }catch(error:any){
	  res.status(500).json({message: error.message})
  }
}

async function remove(req: Request, res: Response){
  try{
    const id = Number.parseInt(req.params.id)
	  const planet = em.getReference(Planet, id)
	  await em.removeAndFlush(planet)
	  res.status(200).json({message: 'planet deleted!'})

  }catch(error: any){
    res.status(500).json({message: error.message})
  }
}

export { sanitizePlanetInput, findAll, findOne, add, update, remove }