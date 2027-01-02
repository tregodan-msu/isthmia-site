// Written by scripts/build.py from sites/inventory/site.json and features.json. Edit those, not this file.
window.GA_CONFIG = {
 "key": "inventory",
 "collection": true,
 "siteTitle": "Isthmia Inventory Cards",
 "pageTitle": "Isthmia Inventory Cards — Isthmia Excavations",
 "description": "Browse the inventory cards of the UCLA/OSU/MSU excavations at Isthmia.",
 "brand": {
  "mark": "Ι",
  "sub": "Isthmia Excavations · Inventory Cards"
 },
 "theme": {
  "accent": "#5a4a8a",
  "accentInk": "#43366b",
  "accentSoft": "#e6e1f1"
 },
 "contact": "freyjona@msu.edu",
 "searchPlaceholder": "Search IDs, titles…",
 "exportName": "isthmia-inventory-cards",
 "noun": {
  "one": "card",
  "many": "cards"
 },
 "dataUrl": "data/archive.json",
 "imageBase": "https://inventorycards.s3.amazonaws.com/",
 "thumbBase": "https://inventorycards.s3.amazonaws.com/optimized/400/",
 "mediumBase": "https://inventorycards.s3.amazonaws.com/optimized/1600/",
 "imageFormats": [
  "avif",
  "webp"
 ],
 "hideOriginals": true,
 "thumbsReady": true,
 "permalinkPath": "inventory",
 "uploads": {
  "signer": ""
 },
 "fields": {
  "id": "ID",
  "title": "Title",
  "titleFallback": [
   "Inventory number",
   "ID"
  ],
  "caption": [
   "ID"
  ],
  "boardCaption": [
   "ID"
  ],
  "location": "",
  "geo": "",
  "images": [
   {
    "field": "File name",
    "urlField": "Image_URL"
   }
  ],
  "date": {
   "field": "Date found"
  },
  "created": {
   "field": "Inventory year",
   "label": "Inventory year",
   "decade": "Inventory decade"
  }
 },
 "labels": {
  "Image_URL": "Full-size image"
 },
 "views": [
  "gallery",
  "table"
 ],
 "groupable": [
  "Series",
  "Inventory year",
  "Object type",
  "Area",
  "Trench"
 ],
 "keyFields": [
  "Inventory number",
  "Object type",
  "Material",
  "Found at",
  "Trench",
  "Date found",
  "Description",
  "Measurements",
  "Notebook page",
  "Storage",
  "Series",
  "Reading"
 ],
 "facetFields": [
  "Series",
  "Inventory year",
  "Object type",
  "Material",
  "Area",
  "Trench"
 ],
 "linkFields": [],
 "sorts": [
  [
   "f:ID",
   "ID"
  ],
  [
   "title",
   "Title A–Z"
  ]
 ],
 "table": {
  "cols": [
   "ID",
   "Inventory number",
   "Object type",
   "Material",
   "Area",
   "Trench",
   "Date found",
   "Description",
   "Series",
   "Inventory year",
   "URI"
  ],
  "widths": {
   "ID": 140,
   "Inventory number": 130,
   "Series": 140,
   "Inventory year": 110,
   "Title": 300,
   "Object type": 160,
   "Material": 110,
   "Area": 140,
   "Trench": 110,
   "Date found": 110,
   "Description": 360
  }
 },
 "editor": {
  "readOnly": [],
  "defaultCols": [
   "ID",
   "Inventory number",
   "Object type",
   "Material",
   "Found at",
   "Area",
   "Trench",
   "Date found",
   "Description",
   "Notebook page",
   "Storage",
   "Unsure about",
   "Reading"
  ],
  "widths": {
   "Title": 260,
   "File name": 200,
   "Image_URL": 320,
   "Description": 360,
   "Found at": 200,
   "Notebook page": 200,
   "Unsure about": 240
  },
  "categorical": [
   "Object type",
   "Material",
   "Area",
   "Trench"
  ],
  "textarea": [
   "Title",
   "Description",
   "Publications",
   "Context",
   "Unsure about"
  ],
  "issues": [
   "missing:Title",
   "no-image"
  ],
  "upload": {
   "fields": [],
   "defaults": {}
  }
 },
 "hub": {
  "years": {
   "Year excavated": "Date found",
   "Year inventoried": "Inventory year"
  },
  "type": "Inventory card",
  "area": "Area",
  "trench": "Trench",
  "people": "",
  "year": "Inventory year",
  "found": "Date found",
  "search": [
   "Title",
   "Description",
   "Object type"
  ],
  "only": "",
  "cut": false
 },
 "viewer": {
  "background": "light"
 },
 "features": {
  "gallery": true,
  "boxes": false,
  "table": true,
  "charts": false,
  "map": false,
  "sitePhoto": false,
  "background": "light",
  "cardPair": false,
  "scaleBar": false,
  "pages": true,
  "combined": true,
  "editor": true
 },
 "adminRepo": "tregodan-msu/isthmia",
 "permalinkBase": "https://tregodan-msu.github.io/isthmia-site/",
 "hubSite": {
  "key": "isthmia",
  "title": "Isthmia Archives",
  "areas": {
   "Roman Bath": [
    "R. Bath",
    "Rom. Bath",
    "Bath"
   ],
   "Greek Pool": [
    "Gr. Pool"
   ],
   "East Field": [
    "East Field Hoard",
    "E. Field"
   ],
   "Fortress": [
    "Byzantine Fortress"
   ],
   "Hexamilion": [
    "Hexamilion Outworks",
    "Hexamilion Wall"
   ],
   "Northeast Gate": [
    "North East Gate",
    "NE Gate",
    "N.E. Gate",
    "East Gate"
   ],
   "South Gate": [
    "S. Gate"
   ],
   "Tower #": [
    "Tower #",
    "T. #"
   ],
   "Theater": [
    "Theatre"
   ],
   "Temple of Poseidon": [
    "Temple"
   ],
   "North of Temple": [],
   "East Temenos": [
    "E. Temenos"
   ],
   "Temenos": [],
   "West Cemetery": [
    "W. Cemetery"
   ],
   "Northwest Area": [
    "North West Area",
    "NW Area"
   ],
   "Gully Bastion": [],
   "North Drain": [],
   "Rachi": [],
   "Stadium": [],
   "Southwest of Early Stadium": [],
   "Palaimonion": []
  },
  "map": {
   "located": true,
   "fromCard": [
    "objectphotos"
   ],
   "swipe": false,
   "areas": true,
   "field": "Area",
   "center": [
    37.91658,
    22.993225
   ],
   "zoom": 17,
   "base": {
    "type": "osm"
   },
   "photo": {
    "file": "site-photo.jpg",
    "label": "Site photo",
    "bounds": [
     [
      37.914736,
      22.991693
     ],
     [
      37.918006,
      22.996319
     ]
    ],
    "url": "img/site-photo.jpg",
    "home": "isthmia"
   }
  },
  "places": {
   "Temple of Poseidon": [
    37.915747,
    22.993001
   ],
   "Roman Bath": [
    37.917391,
    22.993698
   ],
   "Theater": [
    37.91657,
    22.994524
   ],
   "East Field": [
    37.915527,
    22.994395
   ],
   "Greek Pool": [
    37.917131,
    22.993677
   ],
   "North Drain": [
    37.917399,
    22.996112
   ],
   "Tower 14": [
    37.91695,
    22.9957
   ],
   "Northeast Gate": [
    37.917565,
    22.997645
   ],
   "Lambrou Cemetery": [
    37.91294,
    22.98429
   ],
   "Northwest Area": [
    37.91567,
    22.99225
   ],
   "Tower 15": [
    37.917524,
    22.995713
   ],
   "Tower 10": [
    37.915465,
    22.995616
   ],
   "Tower 2": [
    37.917169,
    22.998011
   ],
   "Gully Bastion": [
    37.917581,
    22.993638
   ],
   "North of Temple": [
    37.915982,
    22.993114
   ]
  }
 },
 "tabs": [
  [
   "gallery",
   "Gallery"
  ],
  [
   "table",
   "Table"
  ]
 ],
 "idPrefix": "IC",
 "formerIds": ""
};
