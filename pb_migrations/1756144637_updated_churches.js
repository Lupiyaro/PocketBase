/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_2776461414")

  // add field
  collection.fields.addAt(10, new Field({
    "cascadeDelete": false,
    "collectionId": "pbc_859047449",
    "hidden": false,
    "id": "relation258142582",
    "maxSelect": 1,
    "minSelect": 0,
    "name": "region",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "relation"
  }))

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_2776461414")

  // remove field
  collection.fields.removeById("relation258142582")

  return app.save(collection)
})
