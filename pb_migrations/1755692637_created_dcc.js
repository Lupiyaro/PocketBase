/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = new Collection({
    "createRule": null,
    "deleteRule": null,
    "fields": [
      {
        "autogeneratePattern": "[a-z0-9]{15}",
        "hidden": false,
        "id": "text3208210256",
        "max": 15,
        "min": 15,
        "name": "id",
        "pattern": "^[a-z0-9]+$",
        "presentable": false,
        "primaryKey": true,
        "required": true,
        "system": true,
        "type": "text"
      },
      {
        "hidden": false,
        "id": "select1579384326",
        "maxSelect": 1,
        "name": "name",
        "presentable": false,
        "required": false,
        "system": false,
        "type": "select",
        "values": [
          "Chingolabombwe",
          "Copperbelt Central",
          "Luando",
          "Kalufwa",
          "Lumwana",
          "Chingola West",
          "Mukinge",
          "Lufupa",
          "Shinene",
          "Kamakechechi",
          "Mufwashi",
          "Ndongwe",
          "Manyinga",
          "Matushi",
          "Kizela",
          "Kalonga",
          "Kayefula Sub",
          "Luena",
          "Munkuye",
          "Mangango",
          "Lwambuwa",
          "Kaaba Hill",
          "Central",
          "Midlands",
          "Lwenge",
          "Kalwamyembe",
          "Southern",
          "Malundu",
          "Kimasala",
          "Kisalala",
          "Meheba",
          "Mutanda",
          "Muyashi",
          "Mushindamo",
          "Lunga",
          "Musangezhi",
          "Kabwima",
          "Kabombo",
          "Kipupushi",
          "Malela",
          "Kyafukuma",
          "Mumbezhi",
          "Kisaasa",
          "Chila",
          "Muchinga",
          "Lwatembo",
          "Lwambai",
          "Lwanginga",
          "Sikongo",
          "Lukona",
          "Lueti",
          "Beliya",
          "Sioma",
          "Shangombo"
        ]
      },
      {
        "hidden": false,
        "id": "select2063623452",
        "maxSelect": 1,
        "name": "status",
        "presentable": false,
        "required": false,
        "system": false,
        "type": "select",
        "values": [
          "active",
          "inactive"
        ]
      },
      {
        "hidden": false,
        "id": "autodate2990389176",
        "name": "created",
        "onCreate": true,
        "onUpdate": false,
        "presentable": false,
        "system": false,
        "type": "autodate"
      },
      {
        "hidden": false,
        "id": "autodate3332085495",
        "name": "updated",
        "onCreate": true,
        "onUpdate": true,
        "presentable": false,
        "system": false,
        "type": "autodate"
      }
    ],
    "id": "pbc_634562585",
    "indexes": [],
    "listRule": null,
    "name": "dcc",
    "system": false,
    "type": "base",
    "updateRule": null,
    "viewRule": null
  });

  return app.save(collection);
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_634562585");

  return app.delete(collection);
})
