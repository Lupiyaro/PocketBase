/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_4287850865")

  // update field
  collection.fields.addAt(7, new Field({
    "hidden": false,
    "id": "date3772055009",
    "max": "",
    "min": "",
    "name": "published_at",
    "presentable": true,
    "required": true,
    "system": false,
    "type": "date"
  }))

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_4287850865")

  // update field
  collection.fields.addAt(7, new Field({
    "hidden": false,
    "id": "date3772055009",
    "max": "",
    "min": "",
    "name": "published_at",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "date"
  }))

  return app.save(collection)
})
