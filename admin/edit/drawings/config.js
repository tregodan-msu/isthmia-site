// Written by scripts/build.py from sites/drawings/site.json and features.json. Edit those, not this file.
window.GA_CONFIG = {
 "key": "drawings",
 "collection": true,
 "siteTitle": "Isthmia Drawings",
 "pageTitle": "Isthmia Drawings — Isthmia Excavations",
 "description": "Browse the drawings of the excavations at Isthmia: objects, trench sections, plans and sketches.",
 "brand": {
  "mark": "I",
  "sub": "Isthmia Excavations · Drawings"
 },
 "theme": {
  "accent": "#8a4b5c",
  "accentInk": "#8a4b5c",
  "accentSoft": "#f2e3e7"
 },
 "contact": "freyjona@msu.edu",
 "searchPlaceholder": "Search inventory number, trench, title…",
 "exportName": "isthmia-drawings",
 "noun": {
  "one": "drawing",
  "many": "drawings"
 },
 "dataUrl": "data/archive.json",
 "imageBase": "https://msuisthmialinedrawings.s3.us-east-2.amazonaws.com/",
 "thumbBase": "https://msuisthmialinedrawings.s3.us-east-2.amazonaws.com/optimized/400/",
 "mediumBase": "https://msuisthmialinedrawings.s3.us-east-2.amazonaws.com/optimized/1600/",
 "imageFormats": [
  "avif",
  "webp"
 ],
 "hideOriginals": true,
 "thumbsReady": true,
 "permalinkPath": "drawings",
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
  "date": null,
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
  "Area",
  "Trench",
  "Creator"
 ],
 "keyFields": [
  "Inventory number",
  "Title",
  "Description",
  "Related objects",
  "Area",
  "Trench",
  "Series",
  "Creator",
  "Date Created"
 ],
 "facetFields": [
  "Series",
  "Inventory year",
  "Area",
  "Trench",
  "Creator"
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
   "Title",
   "Inventory number",
   "Related objects",
   "Series",
   "Inventory year",
   "Description",
   "Area",
   "Trench",
   "Creator",
   "Date Created",
   "URI"
  ],
  "widths": {
   "ID": 170,
   "Title": 260,
   "Photo number": 170,
   "Film": 110,
   "Frames": 100,
   "Date Created": 110,
   "Description": 320,
   "Related objects": 180,
   "Area": 140,
   "Trench": 120,
   "Creator": 150,
   "Inventory number": 140,
   "Series": 180,
   "Inventory year": 110,
   "File name": 200,
   "Image_URL": 320
  }
 },
 "editor": {
  "readOnly": [],
  "defaultCols": [
   "ID",
   "Inventory number",
   "Title",
   "Description",
   "Related objects",
   "Area",
   "Trench",
   "Series",
   "Creator",
   "Date Created"
  ],
  "widths": {
   "ID": 170,
   "Title": 260,
   "Photo number": 170,
   "Film": 110,
   "Frames": 100,
   "Date Created": 110,
   "Description": 320,
   "Related objects": 180,
   "Area": 140,
   "Trench": 120,
   "Creator": 150,
   "Inventory number": 140,
   "Series": 180,
   "Inventory year": 110,
   "File name": 200,
   "Image_URL": 320
  },
  "categorical": [
   "Series",
   "Inventory year",
   "Area",
   "Trench",
   "Creator"
  ],
  "textarea": [
   "Title",
   "Description"
  ],
  "issues": [
   "missing:Inventory number",
   "dup-file",
   "no-image"
  ],
  "upload": {
   "fields": [],
   "defaults": {}
  }
 },
 "hub": {
  "years": {
   "Year inventoried": "Inventory year"
  },
  "type": "Drawing",
  "area": "Area",
  "trench": "Trench",
  "people": "",
  "year": "Inventory year",
  "search": [
   "Title",
   "Description"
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
 "idPrefix": "DR",
 "formerIds": ""
};
