/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_2776461414")

  // update field
  collection.fields.addAt(9, new Field({
    "cascadeDelete": true,
    "collectionId": "pbc_634562585",
    "hidden": false,
    "id": "relation720679528",
    "maxSelect": 1,
    "minSelect": 0,
    "name": "dcc",
    "presentable": true,
    "required": false,
    "system": false,
    "type": "relation"
  }))

  // update field
  collection.fields.addAt(10, new Field({
    "cascadeDelete": true,
    "collectionId": "pbc_859047449",
    "hidden": false,
    "id": "relation258142582",
    "maxSelect": 1,
    "minSelect": 0,
    "name": "region",
    "presentable": true,
    "required": false,
    "system": false,
    "type": "relation"
  }))

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_2776461414")

  // update field
  collection.fields.addAt(9, new Field({
    "cascadeDelete": true,
    "collectionId": "pbc_634562585",
    "hidden": false,
    "id": "relation720679528",
    "maxSelect": 1,
    "minSelect": 0,
    "name": "dcc",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "relation"
  }))

  // update field
  collection.fields.addAt(10, new Field({
    "cascadeDelete": true,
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
})
