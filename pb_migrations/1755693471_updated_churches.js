/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_2776461414")

  // add field
  collection.fields.addAt(9, new Field({
    "cascadeDelete": true,
    "collectionId": "pbc_634562585",
    "hidden": false,
    "id": "relation720679528",
    "maxSelect": 1,
    "minSelect": 0,
    "name": "dcc",
    "presentable": true,
    "required": true,
    "system": false,
    "type": "relation"
  }))

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_2776461414")

  // remove field
  collection.fields.removeById("relation720679528")

  return app.save(collection)
})
