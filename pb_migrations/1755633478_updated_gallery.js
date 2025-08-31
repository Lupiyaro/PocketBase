/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_3598190544")

  // update field
  collection.fields.addAt(4, new Field({
    "hidden": true,
    "id": "date323898782",
    "max": "",
    "min": "",
    "name": "createdat",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "date"
  }))

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_3598190544")

  // update field
  collection.fields.addAt(4, new Field({
    "hidden": false,
    "id": "date323898782",
    "max": "",
    "min": "",
    "name": "createdat",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "date"
  }))

  return app.save(collection)
})
