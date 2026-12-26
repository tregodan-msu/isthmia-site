// Written by scripts/build.py from sites/notebooks/site.json and features.json. Edit those, not this file.
window.GA_CONFIG = {
 "key": "notebooks",
 "collection": true,
 "siteTitle": "Isthmia Notebooks",
 "pageTitle": "Isthmia Notebooks — Isthmia Excavations",
 "description": "The field notebooks of the excavations at Isthmia, page by page.",
 "brand": {
  "mark": "I",
  "sub": "Isthmia Excavations · Notebooks"
 },
 "theme": {
  "accent": "#7a5a2f",
  "accentInk": "#5e4523",
  "accentSoft": "#f1e9dc"
 },
 "contact": "freyjona@msu.edu",
 "searchPlaceholder": "Search notebook, creator, trench, area…",
 "exportName": "isthmia-notebooks",
 "noun": {
  "one": "page",
  "many": "pages"
 },
 "dataUrl": "data/archive.json",
 "imageBase": "https://msuisthmianotebooks.s3.amazonaws.com/",
 "thumbBase": "https://msuisthmianotebooks.s3.amazonaws.com/optimized/400/",
 "mediumBase": "https://msuisthmianotebooks.s3.amazonaws.com/optimized/1600/",
 "imageFormats": [
  "avif",
  "webp"
 ],
 "hideOriginals": true,
 "thumbsReady": true,
 "permalinkPath": "notebooks",
 "uploads": {
  "signer": ""
 },
 "fields": {
  "id": "ID",
  "title": "Resource Title",
  "titleFallback": [
   "ID"
  ],
  "caption": [
   "Resource Subtitle"
  ],
  "boardCaption": [
   "Resource Subtitle",
   "Season"
  ],
  "location": "",
  "geo": "",
  "images": [
   {
    "field": "Digital File Name",
    "urlField": "Image_URL"
   }
  ],
  "date": null,
  "created": {
   "field": "Season",
   "label": "Excavation year",
   "decade": "Decade excavated"
  }
 },
 "labels": {
  "Image_URL": "Full-size image"
 },
 "views": [
  "gallery",
  "boxes",
  "table",
  "charts"
 ],
 "groupable": [
  "Notebook",
  "Season",
  "Subject of Observation",
  "Original Resource Creator 1",
  "Resource Type",
  "Language"
 ],
 "keyFields": [
  "Resource Title",
  "Notebook",
  "Resource Subtitle",
  "Season",
  "Subject of Observation",
  "Excavation / Survey Unit",
  "Original Resource Creator 1",
  "Original Resource Creator 2"
 ],
 "facetFields": [
  "Notebook",
  "Season",
  "Subject of Observation",
  "Original Resource Creator 1",
  "Excavation / Survey Unit",
  "Resource Type",
  "Language"
 ],
 "linkFields": [
  "Notebook"
 ],
 "sorts": [
  [
   "box",
   "Notebook order"
  ],
  [
   "f:ID",
   "ID order"
  ],
  [
   "photoOld",
   "Season, oldest"
  ],
  [
   "photoNew",
   "Season, newest"
  ]
 ],
 "table": {
  "cols": [
   "ID",
   "Notebook",
   "Resource Subtitle",
   "Season",
   "Subject of Observation",
   "Excavation / Survey Unit",
   "Original Resource Creator 1",
   "Original Resource Creator 2",
   "Earliest Date",
   "Latest Date",
   "URI"
  ],
  "widths": {
   "Notebook": 110,
   "Resource Subtitle": 118,
   "Season": 110,
   "Subject of Observation": 110,
   "Excavation / Survey Unit": 207,
   "Original Resource Creator 1": 110,
   "Original Resource Creator 2": 110,
   "Earliest Date": 110,
   "Latest Date": 110,
   "ID": 190
  }
 },
 "editor": {
  "readOnly": [],
  "defaultCols": [
   "Notebook",
   "Resource Title",
   "Resource Subtitle",
   "Resource Type",
   "Original Resource Creator 1",
   "Original Resource Creator Role 1",
   "Original Resource Creator 2",
   "Original Resource Creator Role 2",
   "Original Resource Creator 3",
   "Original Resource Creator Role 3",
   "Original Resource Creator 4",
   "Original Resource Creator Role 4",
   "Original Resource Creator 5",
   "Original Resource Creator Role 5",
   "Earliest Date",
   "Latest Date",
   "Season",
   "Language",
   "Subject of Observation",
   "Transcription",
   "Number of Pages",
   "Condition",
   "Copyright",
   "Permission",
   "Repository",
   "Excavation / Survey Unit",
   "Digital File Name",
   "Digital file format",
   "Scan resolution",
   "Digitization equipment",
   "Scan Date",
   "Digitizer 1",
   "Digitizer 2",
   "Digitizer 3",
   "Image_URL"
  ],
  "widths": {
   "Notebook": 90,
   "Resource Title": 151,
   "Resource Subtitle": 118,
   "Resource Type": 90,
   "Original Resource Creator 1": 105,
   "Original Resource Creator Role 1": 112,
   "Original Resource Creator 2": 97,
   "Original Resource Creator Role 2": 114,
   "Original Resource Creator 3": 112,
   "Original Resource Creator Role 3": 114,
   "Original Resource Creator 4": 105,
   "Original Resource Creator Role 4": 113,
   "Original Resource Creator 5": 90,
   "Original Resource Creator Role 5": 90,
   "Earliest Date": 90,
   "Latest Date": 90,
   "Season": 90,
   "Language": 90,
   "Subject of Observation": 90,
   "Number of Pages": 90,
   "Condition": 90,
   "Copyright": 300,
   "Permission": 90,
   "Repository": 300,
   "Excavation / Survey Unit": 207,
   "Digital File Name": 179,
   "Digital file format": 90,
   "Scan resolution": 90,
   "Digitization equipment": 97,
   "Scan Date": 90,
   "Digitizer 1": 90,
   "Digitizer 2": 90,
   "Digitizer 3": 126,
   "Image_URL": 260,
   "Transcription": 300
  },
  "categorical": [
   "Notebook",
   "Resource Subtitle",
   "Resource Type",
   "Original Resource Creator 1",
   "Original Resource Creator Role 1",
   "Original Resource Creator 2",
   "Original Resource Creator Role 2",
   "Original Resource Creator 3",
   "Original Resource Creator Role 3",
   "Original Resource Creator 4",
   "Original Resource Creator Role 4",
   "Latest Date",
   "Season",
   "Language",
   "Subject of Observation",
   "Number of Pages",
   "Condition",
   "Scan resolution",
   "Digitization equipment",
   "Scan Date",
   "Digitizer 1",
   "Digitizer 2",
   "Earliest Date"
  ],
  "textarea": [
   "Transcription"
  ],
  "issues": [
   "missing:Season",
   "missing:Earliest Date",
   "missing:Subject of Observation",
   "dup-file",
   "no-image"
  ],
  "upload": {
   "fields": [
    "Notebook",
    "Resource Subtitle",
    "Season",
    "Subject of Observation",
    "Original Resource Creator 1",
    "Original Resource Creator 2"
   ],
   "defaults": {
    "Copyright": "Creative Commons Attribution-NonCommercial 4.0 International",
    "Permission": "Public",
    "Repository": "Michigan State University Excavations at Isthmia",
    "Digital file format": "JPEG"
   }
  }
 },
 "hub": {
  "years": {
   "Year excavated": "Season"
  },
  "type": "Notebook",
  "area": "",
  "trench": "",
  "people": "",
  "year": "Season",
  "search": [
   "Subject of Observation",
   "Resource Subtitle",
   "Excavation / Survey Unit"
  ],
  "only": "",
  "cut": false
 },
 "group": {
  "field": "Notebook",
  "nav": "Notebooks",
  "tab": "Notebooks",
  "plural": "notebooks",
  "one": "notebook",
  "items": [
   "scan",
   "scans"
  ],
  "numbered": false,
  "photos": false,
  "hint": "Open a notebook to see its pages.",
  "shelf": true,
  "title": "Resource Subtitle",
  "coverBase": "https://msuisthmianotebookcovers.s3.amazonaws.com/",
  "map": false
 },
 "charts": {
  "defaultX": "Season",
  "stackSeries": [
   "Subject of Observation",
   "Resource Type"
  ],
  "defaults": [
   0,
   1,
   2
  ],
  "suggestions": [
   {
    "title": "Pages per year",
    "type": "column",
    "x": "Excavation year",
    "bin": 1,
    "note": "By season"
   },
   {
    "title": "Pages by area",
    "type": "bar",
    "x": "Subject of Observation",
    "top": 15,
    "note": "What the notebook covers"
   },
   {
    "title": "Notebooks by size",
    "type": "bar",
    "x": "Notebook",
    "top": 20,
    "sort": "value",
    "note": "Largest first"
   }
  ]
 },
 "viewer": {
  "background": "light"
 },
 "features": {
  "gallery": true,
  "boxes": true,
  "table": true,
  "charts": true,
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
   "boxes",
   "Notebooks"
  ],
  [
   "table",
   "Table"
  ],
  [
   "charts",
   "Charts"
  ]
 ],
 "idPrefix": "NB",
 "formerIds": ""
};
