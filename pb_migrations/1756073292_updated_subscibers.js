/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_3830114542")

  // update collection data
  unmarshal({
    "name": "subscribers"
  }, collection)

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_3830114542")

  // update collection data
  unmarshal({
    "name": "subscibers"
  }, collection)

  return app.save(collection)
})
