import{
  Entity,
  OneToMany,
  Property,
  Cascade,
  Collection,
}from '@mikro-orm/core'
import { BaseEntity } from '../shared/db/baseEntity.entity.js'
import { Planet } from './planet.entity.js'

@Entity()
export class Galaxy extends BaseEntity{
  @Property()
  name!: string

  @Property()
  description!: string

  @OneToMany(()=> Planet,(planet)=> planet.galaxy,{
    cascade: [Cascade.ALL],
  })
  planets = new Collection<Planet>(this)
}