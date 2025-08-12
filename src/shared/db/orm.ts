import {MikroORM} from '@mikro-orm/core'
import {SqlHighlighter} from '@mikro-orm/sql-highlighter'
import{MySqlDriver} from '@mikro-orm/mysql'

export const orm = await MikroORM.init({
  entities: ['dist/**/*.entity.js'],
  entitiesTs: ['dist/**/*.entity.ts'],
  dbName: 'planets',
  driver: MySqlDriver,
  clientUrl: 'mysql://root:root@localhost:3306/planets',
  highlighter: new SqlHighlighter(),
  debug: true,
  schemaGenerator: {
    //never in production
    disableForeignKeys: true,
    createForeignKeyConstraints: true,
    ignoreSchema: [],
  },
})

export const syncSchema = async () => {
  const generator = orm.getSchemaGenerator()
  await generator.updateSchema()
}