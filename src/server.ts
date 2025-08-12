import express from "express";
import { planetRouter } from "./Planet/planet.routes.js";
import 'reflect-metadata'
import {orm, syncSchema} from './shared/db/orm.js'
import { RequestContext } from "@mikro-orm/core";

const app = express()
app.use(express.json())

app.use((req, res, next) => {
  RequestContext.create(orm.em, next)
})

app.use('/api/planets',planetRouter)

app.use((_,res)=>{
  res.status(404).send("Resource not found :(")
})

await syncSchema()

app.listen(3000,()=>{
  console.log("server running on http://localhost:3000/")
})