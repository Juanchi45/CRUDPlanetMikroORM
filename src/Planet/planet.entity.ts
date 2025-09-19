import {
  Entity,
  Property,
  Cascade,
  ManyToOne,
  Rel
} from '@mikro-orm/core'
import { BaseEntity } from '../shared/db/baseEntity.entity.js'
import { Galaxy } from './galaxy.entity.js'

@Entity()
export class Planet extends BaseEntity{
  @Property({ nullable: false })
  name!:string

  @Property({ nullable: false })
  description!:string
  
  @Property({ nullable: false })
  posX!:number

  @Property({ nullable: false })
  posY!:number

  @Property({ nullable: false })
  posZ!:number

  @ManyToOne(()=>Galaxy)
  galaxy!: Rel<Galaxy>
}