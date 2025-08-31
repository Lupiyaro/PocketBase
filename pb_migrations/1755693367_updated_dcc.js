/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_634562585")

  // add field
  collection.fields.addAt(3, new Field({
    "cascadeDelete": true,
    "collectionId": "pbc_859047449",
    "hidden": false,
    "id": "relation258142582",
    "maxSelect": 1,
    "minSelect": 0,
    "name": "region",
    "presentable": true,
    "required": true,
    "system": false,
    "type": "relation"
  }))

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_634562585")

  // remove field
  collection.fields.removeById("relation258142582")

  return app.save(collection)
})
