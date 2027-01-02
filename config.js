// Written by scripts/build.py from sites/isthmia/site.json and features.json. Edit those, not this file.
window.GA_CONFIG = {
 "key": "isthmia",
 "combined": true,
 "contact": "freyjona@msu.edu",
 "siteTitle": "Isthmia Archives",
 "pageTitle": "Isthmia Archives — Excavation records in one place",
 "description": "The records of the excavations at Isthmia, Greece, in one place: inventory cards, field notebooks, photographs, color slides and drawings, with the Isthmia photographs of the Gregory Archive and the coins of the Clement catalog.",
 "brand": {
  "mark": "Ι",
  "sub": "Excavations at Isthmia · All archives"
 },
 "theme": {
  "accent": "#3d5a80",
  "accentInk": "#2c4563",
  "accentSoft": "#e1e8f0"
 },
 "searchPlaceholder": "Search every archive: areas, trenches, rulers, titles…",
 "exportName": "isthmia-archives",
 "noun": {
  "one": "record",
  "many": "records"
 },
 "cardPair": true,
 "viewer": {
  "background": "light",
  "removeBg": true,
  "bgTolerance": 32,
  "scale": {
   "field": "hasDiameter",
   "unit": "mm",
   "fill": 0.8
  },
  "scaleOn": true,
  "infoDefault": "key",
  "objectView": false
 },
 "dataUrl": "data/archive.json",
 "imageBase": "",
 "thumbsReady": false,
 "permalinkBase": "https://tregodan-msu.github.io/isthmia-site/",
 "permalinkPath": "record",
 "fields": {
  "id": "ID",
  "title": "Title",
  "titleFallback": [
   "Type"
  ],
  "caption": [
   "Type",
   "Date",
   "Date found"
  ],
  "boardCaption": [
   "Type",
   "Date",
   "Date found"
  ],
  "location": "Area",
  "geo": "",
  "images": [
   {
    "field": "View 1",
    "urlField": "View 1",
    "label": "View 1"
   },
   {
    "field": "View 2",
    "urlField": "View 2",
    "label": "View 2"
   }
  ],
  "date": {
   "field": "Date",
   "label": "Date of the object",
   "year": "Date (year)",
   "century": "Century"
  },
  "created": {
   "field": "Year",
   "label": "Excavation / photo year",
   "decade": "Decade recorded"
  }
 },
 "labels": {
  "INVENTORY NUMBER": "Inventory number",
  "CLEMENT NUMBER": "Clement number",
  "hasStatedAuthority": "Authority",
  "hasProductionDate": "Date",
  "hasObverse": "Obverse",
  "hasReverse": "Reverse",
  "hasWeight": "Weight (g)",
  "hasDiameter": "Diameter (mm)",
  "hasAxis": "Die axis",
  "hasFindContext": "Find context",
  "StratigraphicUnit": "Stratigraphic unit",
  "StratigraphicUnit Studied?": "Unit studied",
  "DepositionName": "Deposit",
  "DepositionType": "Deposit type",
  "SecondaryTreatment": "Secondary treatment",
  "ReferenceWork": "References",
  "ArchivalPhoto": "Archival photo",
  "DiscoveryDate": "Discovery date",
  "NOTEBOOK": "Notebook",
  "Notebook Page": "Notebook page",
  "NOTES": "Notes",
  "Region": "Find area",
  "Image_URL_1": "Obverse image",
  "Image_URL_2": "Reverse image",
  "Image_URL": "Full-size image",
  "Year": "Excavation / photo year",
  "Home record": "Full record in its archive",
  "View 1": "Image",
  "View 2": "Second image"
 },
 "views": [
  "gallery",
  "map",
  "boxes",
  "table",
  "charts"
 ],
 "names": {
  "table": "Data"
 },
 "research": [
  "notebooks",
  "inventory",
  "photos",
  "objectphotos",
  "drawings"
 ],
 "ask": {
  "example": "Which lamps were found with coins that could date them?",
  "fields": [
   "Type",
   "Area",
   "Trench",
   "Found at",
   "Date found",
   "DiscoveryDate",
   "Context",
   "Grid",
   "Level",
   "Basket",
   "Lot",
   "Object type",
   "Material",
   "Ruler / authority",
   "Denomination",
   "Mint",
   "Period",
   "Date",
   "Dating on the card",
   "Subject",
   "Caption",
   "Location",
   "Date of Subject",
   "Creator",
   "Season",
   "Excavation / Survey Unit",
   "Original Resource Creator 1",
   "Related objects",
   "Linked notebook pages",
   "Linked photographs",
   "Linked drawings",
   "Unsure about"
  ],
  "withoutText": [
   "Description",
   "Measurements",
   "NOTES"
  ]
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
 "group": {
  "field": "Area",
  "nav": "Areas",
  "inGallery": true,
  "tab": "Areas",
  "plural": "areas",
  "one": "area",
  "numbered": false,
  "photos": false,
  "hint": "Open an area to see everything recorded there.",
  "map": false
 },
 "galleryRows": {
  "by": [
   "Type",
   "Area"
  ]
 },
 "groupable": [
  "Type",
  "Area",
  "Map location",
  "Archive",
  "Trench",
  "Ruler / authority",
  "Century",
  "Decade recorded"
 ],
 "keyFields": [
  "Title",
  "Object type",
  "Area",
  "Trench",
  "Latitude",
  "Longitude",
  "Map location",
  "Located by",
  "Date found",
  "Description",
  "Date",
  "Ruler / authority",
  "Subject",
  "Caption",
  "Year",
  "Findings",
  "Type",
  "Archive",
  "How it was read",
  "Home record"
 ],
 "multiFields": [
  "Findings",
  "Related objects",
  "Linked notebook pages",
  "Linked photographs",
  "Linked drawings"
 ],
 "facetFields": [
  "Type",
  "Area",
  "Map location",
  "Trench",
  "Archive",
  "Ruler / authority",
  "Findings",
  "Period",
  "Mint",
  "Object type",
  "Material",
  "Denomination",
  "Subject",
  "Creator",
  "Slide Box",
  "Year",
  "Location",
  "Digitizer 1",
  "Digitizer 2",
  "Medium",
  "Format",
  "Class",
  "Device",
  "Date digitized",
  "Region",
  "hasStatedAuthority",
  "DepositionType",
  "DepositionName",
  "NOTEBOOK",
  "StratigraphicUnit Studied?",
  "Wear",
  "SecondaryTreatment",
  "Collection",
  "Series",
  "Inventory year",
  "Notebook",
  "Season",
  "Subject of Observation",
  "Original Resource Creator 1",
  "Excavation / Survey Unit",
  "Resource Type",
  "Language",
  "Film"
 ],
 "filters": {
  "dateLabel": "Object date",
  "yearLabel": "Any year",
  "years": [
   "Year excavated",
   "Year inventoried",
   "Year photographed"
  ],
  "main": {
   "": [
    "Area",
    "Trench",
    "Subject",
    "Findings",
    "__created",
    "__date"
   ],
   "Coin": [
    "Ruler / authority",
    "Period",
    "Mint",
    "Area",
    "__date"
   ],
   "Inventory card": [
    "Object type",
    "Area",
    "Trench",
    "Year excavated",
    "Year inventoried"
   ],
   "Notebook": [
    "Notebook",
    "Area",
    "Year excavated"
   ],
   "Photograph": [
    "Subject",
    "Area",
    "Creator",
    "Year photographed"
   ],
   "Color slide": [
    "Subject",
    "Area",
    "Year photographed",
    "__date"
   ],
   "Excavation photo": [
    "Film",
    "Year photographed"
   ],
   "Object photo": [
    "Series",
    "Year inventoried"
   ],
   "Drawing": [
    "Series",
    "Year inventoried"
   ]
  },
  "groups": [
   [
    "Where",
    [
     "Area",
     "Trench",
     "Location",
     "Excavation / Survey Unit"
    ]
   ],
   [
    "What",
    [
     "Object type",
     "Series",
     "Period",
     "Denomination",
     "Material",
     "Mint",
     "Subject",
     "Subject of Observation"
    ]
   ],
   [
    "When",
    [
     "__created",
     "Year excavated",
     "Year inventoried",
     "Year photographed",
     "__date"
    ]
   ],
   [
    "Who",
    [
     "Ruler / authority",
     "Creator",
     "Original Resource Creator 1"
    ]
   ],
   [
    "Source",
    [
     "Findings",
     "Notebook",
     "Film",
     "Slide Box",
     "NOTEBOOK",
     "DepositionType",
     "DepositionName"
    ]
   ],
   [
    "Digitizing",
    [
     "Digitizer 1",
     "Digitizer 2",
     "Device",
     "Date digitized"
    ]
   ]
  ],
  "hide": [
   "Archive",
   "Year",
   "Season",
   "Inventory year",
   "hasStatedAuthority",
   "Region"
  ],
  "only": {
   "Ruler / authority": [
    "Coin"
   ]
  }
 },
 "objects": {
  "types": [
   "Coin",
   "Object photo",
   "Inventory card",
   "Drawing"
  ]
 },
 "numberSame": {
  "IRP": "IPR",
  "IL": "IPL"
 },
 "linkFields": [],
 "sorts": [
  [
   "f:Type",
   "By type"
  ],
  [
   "box",
   "By archive"
  ],
  [
   "f:Area",
   "Area A–Z"
  ],
  [
   "title",
   "Title A–Z"
  ],
  [
   "subjOld",
   "Date of the object, earliest first"
  ],
  [
   "subjNew",
   "Date of the object, latest first"
  ],
  [
   "photoOld",
   "Year recorded, oldest"
  ],
  [
   "photoNew",
   "Year recorded, newest"
  ],
  [
   "f:Archive",
   "Archive"
  ]
 ],
 "table": {
  "cols": [
   "ID",
   "Type",
   "Title",
   "Area",
   "Trench",
   "Year",
   "Date",
   "Ruler / authority",
   "Findings"
  ],
  "sets": {
   "Inventory card": [
    [
     "Essentials",
     [
      "Inventory number",
      "Object type",
      "Material",
      "Trench",
      "Date found",
      "Description",
      "Dating on the card"
     ]
    ],
    [
     "Find spot",
     [
      "Inventory number",
      "Object type",
      "Area",
      "Trench",
      "Grid",
      "Level",
      "Basket",
      "Lot",
      "Context",
      "Date found"
     ]
    ],
    [
     "Description",
     [
      "Inventory number",
      "Object type",
      "Material",
      "Description",
      "Measurements",
      "Dating on the card"
     ]
    ],
    [
     "References",
     [
      "Inventory number",
      "Object type",
      "Notebook (as written)",
      "Notebook page",
      "Photo numbers",
      "Publications",
      "Related objects",
      "Storage"
     ]
    ],
    [
     "Links",
     [
      "Inventory number",
      "Object type",
      "Linked notebook pages",
      "Linked photographs",
      "Linked drawings",
      "Related objects"
     ]
    ],
    [
     "Reading",
     [
      "Inventory number",
      "Transcription",
      "Reading",
      "Unsure about",
      "Findings",
      "How it was read"
     ]
    ]
   ],
   "Coin": [
    [
     "Essentials",
     [
      "INVENTORY NUMBER",
      "Ruler / authority",
      "Mint",
      "Date",
      "Denomination",
      "Material",
      "Area",
      "Trench"
     ]
    ],
    [
     "Description",
     [
      "INVENTORY NUMBER",
      "Ruler / authority",
      "hasObverse",
      "hasReverse",
      "hasWeight",
      "hasDiameter",
      "hasAxis",
      "Wear",
      "SecondaryTreatment"
     ]
    ],
    [
     "Find spot",
     [
      "INVENTORY NUMBER",
      "Area",
      "hasFindContext",
      "Latitude",
      "Longitude",
      "StratigraphicUnit",
      "DepositionType",
      "DepositionName",
      "NOTEBOOK",
      "Notebook Page"
     ]
    ],
    [
     "References",
     [
      "INVENTORY NUMBER",
      "CLEMENT NUMBER",
      "ReferenceWork",
      "Published",
      "ArchivalPhoto"
     ]
    ],
    [
     "Links",
     [
      "INVENTORY NUMBER",
      "Linked notebook pages",
      "Linked photographs",
      "Linked drawings"
     ]
    ]
   ],
   "Notebook": [
    [
     "Essentials",
     [
      "Title",
      "Resource Subtitle",
      "Season",
      "Area",
      "Original Resource Creator 1",
      "Excavation / Survey Unit",
      "Transcription status"
     ]
    ],
    [
     "Reading",
     [
      "Title",
      "Transcription",
      "Transcription status",
      "Findings",
      "Finding notes",
      "How it was read"
     ]
    ],
    [
     "Links",
     [
      "Title",
      "Notebook",
      "Related objects"
     ]
    ],
    [
     "Catalog",
     [
      "Title",
      "Notebook",
      "Resource Type",
      "Original Resource Creator 1",
      "Original Resource Creator Role 1",
      "Original Resource Creator 2",
      "Earliest Date",
      "Latest Date",
      "Language"
     ]
    ]
   ],
   "Photograph": [
    [
     "Essentials",
     [
      "Title",
      "Subject",
      "Location",
      "Area",
      "Date Created",
      "Creator",
      "Slide Box",
      "Related objects"
     ]
    ],
    [
     "Digitizing",
     [
      "Title",
      "Digital File Name",
      "Date digitized",
      "Device",
      "Digitizer 1",
      "Digitizer 2"
     ]
    ]
   ],
   "Color slide": [
    [
     "Essentials",
     [
      "Title",
      "Subject",
      "Area",
      "Date",
      "Date Created",
      "Creator",
      "Slide Box",
      "Film_Number",
      "Index_Number",
      "Related objects"
     ]
    ],
    [
     "Digitizing",
     [
      "Title",
      "File Name",
      "Date digitized",
      "Device",
      "Digitizer 1",
      "Digitizer 2"
     ]
    ]
   ],
   "Excavation photo": [
    [
     "Essentials",
     [
      "Photo number",
      "Film",
      "Frames",
      "Year photographed",
      "Related objects",
      "File name"
     ]
    ]
   ],
   "Object photo": [
    [
     "Essentials",
     [
      "Inventory number",
      "Title",
      "Related objects",
      "Series",
      "Year inventoried",
      "File name"
     ]
    ]
   ],
   "Drawing": [
    [
     "Essentials",
     [
      "Inventory number",
      "Title",
      "Series",
      "Year inventoried",
      "Area",
      "Trench",
      "Related objects",
      "File name"
     ]
    ]
   ]
  },
  "widths": {
   "Archive": 170,
   "Type": 100,
   "Title": 260,
   "Area": 150,
   "Trench": 130,
   "Date": 120,
   "Ruler / authority": 160,
   "Year": 80,
   "Home record": 90,
   "Description": 320,
   "Transcription": 420,
   "Inventory number": 120,
   "INVENTORY NUMBER": 120,
   "Object type": 130,
   "Material": 110,
   "Date found": 110,
   "Finding notes": 360,
   "Unsure about": 300,
   "Publications": 260,
   "hasObverse": 300,
   "hasReverse": 300,
   "ReferenceWork": 280,
   "Subject": 260,
   "How it was read": 110,
   "Resource Subtitle": 200,
   "Excavation / Survey Unit": 260,
   "Notebook page": 200,
   "Photo numbers": 200,
   "Related objects": 220,
   "Linked notebook pages": 240,
   "Linked photographs": 200,
   "Linked drawings": 200,
   "View 1": 90,
   "View 2": 90
  }
 },
 "numeric": [],
 "charts": {
  "defaultX": "Area",
  "stackSeries": [
   "Type",
   "Archive"
  ],
  "skip": [
   "Related objects",
   "Linked notebook pages",
   "Linked photographs",
   "Linked drawings",
   "Findings",
   "Finding notes",
   "How it was read",
   "View 1",
   "View 2",
   "Home record",
   "Image_URL",
   "Image_URL_1",
   "Image_URL_2",
   "Digital File Name"
  ],
  "defaults": [
   0,
   1,
   2
  ],
  "suggestions": [
   {
    "title": "Records by area",
    "type": "stacked",
    "x": "Area",
    "top": 15,
    "series": "Archive",
    "note": "What each archive holds for each part of the site"
   },
   {
    "title": "Across time",
    "type": "stacked",
    "x": "Date (year)",
    "bin": 100,
    "series": "Archive",
    "note": "Century of the coin or of the thing photographed"
   },
   {
    "title": "Share by archive",
    "type": "donut",
    "x": "Archive",
    "note": "How much each archive contributes"
   },
   {
    "title": "Most documented trenches",
    "type": "bar",
    "x": "Trench",
    "top": 20,
    "note": "Coins and photographs per trench"
   },
   {
    "title": "Rulers and authorities",
    "type": "bar",
    "x": "Ruler / authority",
    "top": 20,
    "note": "On coins, and named in photographs"
   },
   {
    "title": "Records per year",
    "type": "stacked",
    "x": "Excavation / photo year",
    "bin": 1,
    "series": "Archive",
    "note": "Excavation year of coins, year photographs were taken"
   }
  ]
 },
 "pages": {
  "tab": "Info",
  "footer": "Images are shared under a Creative Commons Attribution-NonCommercial 4.0 International License (CC BY-NC 4.0).",
  "list": [
   {
    "slug": "about",
    "title": "About the archive",
    "description": "What Isthmia Archives holds, where it comes from and how it may be used."
   },
   {
    "slug": "reading-guide",
    "title": "Reading the cards and notebooks",
    "description": "How the excavation team at Isthmia numbered, dated and abbreviated things on the inventory cards and in the field notebooks."
   },
   {
    "slug": "data-dictionary",
    "title": "Data dictionary",
    "description": "What every field of the records in Isthmia Archives means, how it is written and where it comes from."
   },
   {
    "slug": "takedown-policy",
    "title": "Takedown policy",
    "description": "How to ask Isthmia Archives to review or remove an image."
   }
  ]
 },
 "sources": [
  "gregory",
  "clement",
  "inventory",
  "colorslides",
  "notebooks",
  "photos",
  "drawings",
  "objectphotos"
 ],
 "features": {
  "gallery": true,
  "boxes": true,
  "table": true,
  "charts": true,
  "map": "view",
  "sitePhoto": true,
  "background": "light",
  "cardPair": true,
  "scaleBar": true,
  "pages": true,
  "combined": true,
  "editor": true
 },
 "adminRepo": "tregodan-msu/isthmia",
 "hubSources": [
  "gregory",
  "clement",
  "inventory",
  "colorslides",
  "notebooks",
  "photos",
  "drawings",
  "objectphotos"
 ],
 "typeField": "Type",
 "links": "data/links.json",
 "worklog": "worklog/",
 "texts": "data/text.json",
 "textSources": [
  "inventory",
  "notebooks"
 ],
 "pictures": true,
 "shelves": [
  {
   "view": "notebooks",
   "type": "Notebook",
   "field": "Notebook",
   "title": "Resource Subtitle",
   "nav": "Notebooks",
   "one": "notebook",
   "plural": "notebooks",
   "items": [
    "scan",
    "scans"
   ],
   "hint": "Open a notebook to see its pages.",
   "covers": {
    "58-DP-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Pallas_DP%201956%2B1958_PMD_6448.webp",
    "67-ARC-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Isthmia%2067r.k.%20Book%20One_PMD_6452.webp",
    "67-ARC-002": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Isthmia%2067r.k.%20Book%202_PMD_6455.webp",
    "67-CDL-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Isthmia%201967%20CDL%20NE%20Gate_PMD_6469.webp",
    "67-JBO-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Isthmia%201967%20J.B.%20North%20Drain_PMD_6459.webp",
    "67-JMC-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Lambrou%20Cemetary%201967%20J.M.K.C.%202_PMD_6471.webp",
    "67-MCC-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/MCC%20Lambrou%20Cemetary%201967_PMD_6473.webp",
    "67-MMT-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Lambrou%20Cemetary%20MMT%20Aug.%201967_PMD_6475.webp",
    "67-RMM-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Isthmia%201967%20RMM%20NE%20Gate%201_PMD_6465.webp",
    "67-RMM-002": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Isthmia%201967%20RMM%20NE%20Gate%202_PMD_6467.webp",
    "67-T14-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Isthmia%201967%20R.P%20vol.1_PMD_6461.webp",
    "67-T14-002": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Isthmia%201967%20R.P%20vol.2_PMD_6463.webp",
    "68-CCB-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Isthmia%201968%20CCB_Lambrou%20Cemetary_PMD_6477.webp",
    "68-NWP-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Isthmia%201968%20J.N.%20NorthWest%20Precinct_PMD_6479.webp",
    "68-T02-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Isthmia%201968%20JN-LO_Tower%202%20vol.1_PMD_6481.webp",
    "68-T02-002": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Isthmia%201968%20JN-LO_Tower%202%20vol.2_PMD_6483.webp",
    "68-T15-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Isthmia%201968%20DH-SH_Tower%2015%20vol.1_PMD_6485.webp",
    "68-T15-002": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Isthmia%201968%20DH-SH_Tower%2015%20vol.2_PMD_6491.webp",
    "68-T15-003": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Isthmia%201968%20DH-SH_Tower%2015%20vol.3_PMD_6489.webp",
    "68-TKO-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Isthmia%201968%20TK%20vol.1%20Lambrou%20Cemetary_PMD_6493.webp",
    "68-TKO-002": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Isthmia%201968%20TK%20vol.2%20Lambrou%20Cemetary_PMD_6495.webp",
    "69-ARC-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Architecture%201969_PMD_6529.webp",
    "69-FSW-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Fortress%20Stairways%201969_PMD_6531.webp",
    "69-FSW-002": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Fortress%20Stairways%20vol.2%201969_PMD_6533.webp",
    "69-ICB-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Ionic%20Columb%20Base%20and%20Decauville%20Graves_PMD_6535.webp",
    "69-LOU-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Loukos%20vol.1%201969_PMD_6497.webp",
    "69-LOU-002": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Loukos%20vol.2%201969_PMD_6499.webp",
    "69-LOU-003": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Loukos%20vol.3%201969_PMD_6501.webp",
    "69-LOU-004": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Loukos%20vol.4%201969_PMD_6503.webp",
    "69-NEG-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/NE%20Gate%201969%20vol.1_PMD_6516.webp",
    "69-NEG-002": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/NE%20Gate%201969%20vol.2_PMD_6518.webp",
    "69-NEG-003": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/NE%20Gate%201969%20vol.3_PMD_6520.webp",
    "69-NEG-004": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/NE%20Gate%201969%20vol.4_PMD_6522.webp",
    "69-NEG-005": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/NE%20Gate%201969%20vol.5_PMD_6527.webp",
    "69-T14-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Tower%2014%201969%20Book%201_PMD_6505.webp",
    "69-T14-002": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Tower%2014%201969%20Book%202_PMD_6509.webp",
    "69-T14-003": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Tower%2014%201969%20Book%203_PMD_6511.webp",
    "69-T14-004": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Tower%2014%201969%20Book%204_PMD_7392.webp",
    "70-ARC-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Architecture%201970_PMD_6651.webp",
    "70-CBG-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/East%20Field%20CB-RG%20vol.1%201970_PMD_6538.webp",
    "70-CBG-002": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/East%20Field%20CB-RG%20vol.2%201970_PMD_6540.webp",
    "70-CBG-003": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/East%20Field%20CB-RG%20vol.3%201970_PMD_6542.webp",
    "70-FIL-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Filis%20Area%201970%20vol.1_PMD_6653.webp",
    "70-FIL-002": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Filis%20Area%201970%20vol.2_PMD_6655.webp",
    "70-GBO-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Gully%20Bastion%201970%20vol.1_PMD_6645.webp",
    "70-GBO-002": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Gully%20Bastion%201970%20vol.2_PMD_6647.webp",
    "70-GBO-003": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Gully%20Bastion%201970%20vol.3-Indices_PMD_6649.webp",
    "70-RBC-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/East%20Field-I%201970%20RB.SC%20vol.1_PMD_6544.webp",
    "70-RBC-002": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/East%20Field-I%201970%20RB.SC%20vol.2_PMD_6546.webp",
    "70-RBC-003": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/East%20Field-I%201970%20RB.SC%20vol.3_PMD_6548.webp",
    "70-RBC-004": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/East%20Field-I%201970%20RB.SC%20vol.4%20and%20Indices_PMD_6551.webp",
    "71-ABP-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Eastfield%201971%20A.B.P.%201_PMD_6675.webp",
    "71-ABP-002": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Eastfield%201971%20A.B.P.%202_PMD_6677.webp",
    "71-ARC-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Architecture%201971_PMD_6657.webp",
    "71-BAP-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Eastfield%201971%20EF-71-IX-I%20and%20EF%20Tunnel%20A_PMD_6685.webp",
    "71-JDC-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Eastfield%201971%20JDC%20vol.1_PMD_6679.webp",
    "71-JDC-002": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Eastfield%201971%20JDC%20vol.2_PMD_6681.webp",
    "71-JDC-003": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Eastfield%201971%20JDC%20vol.3%20and%20Index_PMD_6683.webp",
    "71-JMM-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Eastfield%201971%20JMM%20vol.1_PMD_6659.webp",
    "71-JMM-002": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Eastfield%201971%20JMM%20vol.2_PMD_6665.webp",
    "71-JMM-003": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Eastfield%201971%20JMM%20vol.3_PMD_6667.webp",
    "71-JMM-004": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Eastfield%201971%20JMM%20vol.4%20and%20Index_PMD_6669.webp",
    "71-JWP-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Eastfield%201971%20JWP%20vol.1_PMD_6671.webp",
    "71-JWP-002": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Eastfield%201971%20JWP%20vol.2_PMD_6673.webp",
    "72-BBO-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Roman%20Bath%201972%20BB%20vol.1_PMD_6707.webp",
    "72-BBO-002": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Roman%20Bath%201972%20BB%20vol.2_PMD_6709.webp",
    "72-BBO-003": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Roman%20Bath%201972%20BB%20vol.3_PMD_6711.webp",
    "72-BWO-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Eastfield%201972%20BW.%20(Index)_PMD_6693.webp",
    "72-EMK-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Roman%20Bath%201972%20EM-KK%20vol.1_PMD_6701.webp",
    "72-EMK-002": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Roman%20Bath%201972%20EM-KK%20vol.2_PMD_6704.webp",
    "72-FTO-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Fortress%20Towers%201972_PMD_6695.webp",
    "72-HEX-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Hexamilion%201972%20EM-KK%20vol.1_PMD_6697.webp",
    "72-HEX-002": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Hexamilion%201972%20EM-KK%20vol.2%20and%20Index_PMD_6699.webp",
    "72-MMB-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Eastfield%201972%20MM_BB%20vol.1_PMD_6687.webp",
    "72-MMB-002": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Eastfield%201972%20MM_BB%20vol.2_PMD_6689.webp",
    "72-MMB-003": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Eastfield%201972%20EM_KK%20(Index)_PMD_6691.webp",
    "72-MMO-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Roman%20Bath%201972%20MM%20vol.1_PMD_6713.webp",
    "72-MMO-002": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Roman%20Bath%201972%20MM%20vol.2_PMD_6715.webp",
    "76-ARC-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Architect%20and%20Surveying%201976_PMD_6737.webp",
    "76-DMO-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Roman%20Bath%201976%20DM%201_PMD_6717.webp",
    "76-DMO-002": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Roman%20Bath%201976%20DM%202_PMD_6719.webp",
    "76-DMO-003": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Roman%20Bath%201976%20DM%203_PMD_6721.webp",
    "76-MCO-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Roman%20Bath%201976%20JMP-MC-1_PMD_6727.webp",
    "76-MCO-002": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Roman%20Bath%201976%20JMP-MC-2_PMD_6725.webp",
    "76-MCO-003": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Roman%20Bath%201976%20JMP-MC-3_PMD_6729.webp",
    "76-MCO-004": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Roman%20Bath%201976%20JMP-MC-4%20%2B%20Index_PMD_6733.webp",
    "76-MMT-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Roman%20Bath%201976%20MMT_PMD_6741.webp",
    "76-MSO-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Roman%20Bath%201976%20M.S_PMD_6723.webp",
    "77-CSS-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Roman%20Bath%201977%20CSS%20vol.1_PMD_6743.webp",
    "77-CSS-002": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Roman%20Bath%201977%20CSS%20vol.2_PMD_6745.webp",
    "77-CSS-003": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Roman%20Bath%201977%20CSS%20vol.3%20%2B%20Index_PMD_6747.webp",
    "77-EJW-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Roman%20Bath%201977%20EJW%201_PMD_6749.webp",
    "77-EJW-002": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Roman%20Bath%201977%20EJW%202_PMD_6751.webp",
    "77-EJW-003": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Roman%20Bath%201977%20EJW%203_PMD_6753.webp",
    "77-EJW-004": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Roman%20Bath%201977%20EJW%204_PMD_6755.webp",
    "77-EJW-005": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Roman%20Bath%201977%20EJW%205%20%2B%20Index_PMD_6757.webp",
    "77-EJW-006": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Roman%20Bath%201977%20EJW%206%20%2B%20Index_PMD_6759.webp",
    "77-EWT-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Roman%20Bath%201977%20East%20Wall_PMD_6761.webp",
    "77-JMP-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Field%20Notes%201977%20JMP%2BPhotos_PMD_6763.webp",
    "77-SRS-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Roman%20Bath%201977%20SRS%201_PMD_6765.webp",
    "77-SRS-002": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Roman%20Bath%201977%20SRS%202_PMD_6767.webp",
    "77-SRS-003": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Roman%20Bath%201977%20SRS%203%20%2B%20Index_PMD_6772.webp",
    "78-BAB-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Roman%20Bath%201978%20BAB%201_PMD_6789.webp",
    "78-BAB-002": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Roman%20Bath%201978%20BAB%202_JMP_PMD_6791.webp",
    "78-CVO-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Roman%20Bath%201978%20CV%20vol.1_PMD_6777.webp",
    "78-CVO-002": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Roman%20Bath%201978%20CV%20vol.2_PMD_6780.webp",
    "78-CVO-003": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Roman%20Bath%201978%20CV%20vol.3%20%26%20Index_PMD_6783.webp",
    "78-JMP-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Field%20Notes%201978%20JMP_PMD_6785.webp",
    "78-MMT-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Roman%20Bath%201978%20MMT%20with%20Index_PMD_6787.webp",
    "78-SET-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Roman%20Bath%201978%20SET%20vol.1_PMD_6798.webp",
    "78-SNO-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Roman%20Bath%201978%20Study%20Notes%20RB-SN_PMD_6799.webp",
    "78-SPO-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Roman%20Bath%201978%20SP_PMD_6801.webp",
    "80-RBO-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Roman%20Bath%201980%201_PMD_6803.webp",
    "80-RBO-002": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Roman%20Bath%201980%202_PMD_6805.webp",
    "81-HEX-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Hexamilion_PMD_6944.webp",
    "85-SRV-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Survey%201985-1986_PMD_6966.webp",
    "88-TEG-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/TEG%20Isthmia%201988PMD_6860.webp",
    "89-MJG-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Bones-MJG%2089_PMD_6962.webp",
    "89-PNK-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Isthmia%201989%20PNKPMD_6864.webp",
    "90-MJG-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Bones-MJG%2090_PMD_6960.webp",
    "91-ARC-001": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Architecture%20Notebook%201991_1992_1993_1994_PMD_6956.webp",
    "Notebook01": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Notebook%201_%CE%91%CE%BD%CE%B1%CF%83%CE%BA%CE%B1%CF%86%CE%B5%CF%82%20%CE%99%CF%83%CE%B8%CE%BC%CE%B9%CE%B1%CF%82_1990_PMD_6811.webp",
    "Notebook02": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Notebook%202_%CE%99%CE%A3%CE%98%CE%9C%CE%99%CE%91_PMD_6814.webp",
    "Notebook03": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Notebook%203_%CE%91%CE%9D%CE%91%CE%A3%CE%9A%CE%91%CE%A6%CE%95%CE%A3%20%CE%99%CE%A3%CE%98%CE%9C%CE%99%CE%91_1990_PMD_6819.webp",
    "Notebook04": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Notebook%204_%CE%91%CE%9D%CE%91%CE%A3%CE%9A%CE%91%CE%A6%CE%95%CE%A3%20%CE%99%CE%A3%CE%98%CE%9C%CE%99%CE%91_1990_PMD_6821.webp",
    "Notebook05": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Notebook%205_%CE%91%CE%9D%CE%91%CE%A3%CE%9A%CE%91%CE%A6%CE%95%CE%A3%20%CE%99%CE%A3%CE%98%CE%9C%CE%99%CE%91_1990-1995_PMD_6831.webp",
    "Notebook06": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Notebook%206_%CE%91%CE%9D%CE%91%CE%A3%CE%9A%CE%91%CE%A6%CE%95%CE%A3%20%CE%99%CE%A3%CE%98%CE%9C%CE%99%CE%91_1990_PMD_6834.webp",
    "Notebook07": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Notebook%207_%CE%91%CE%9D%CE%91%CE%A3%CE%9A%CE%91%CE%A6%CE%95%CE%A3%20%CE%99%CE%A3%CE%98%CE%9C%CE%99%CE%91_1991_PMD_6837.webp",
    "Notebook08": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Notebook%208_%CE%91%CE%9D%CE%91%CE%A3%CE%9A%CE%91%CE%A6%CE%95%CE%A3%20%CE%99%CE%A3%CE%98%CE%9C%CE%99%CE%91_1991_PMD_6840.webp",
    "Notebook09": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Notebook%209_%CE%91%CE%9D%CE%91%CE%A3%CE%9A%CE%91%CE%A6%CE%95%CE%A3%20%CE%99%CE%A3%CE%98%CE%9C%CE%99%CE%91_1991%261992_PMD_6843.webp",
    "Notebook10": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Notebook%2010_%CE%91%CE%9D%CE%91%CE%A3%CE%9A%CE%91%CE%A6%CE%95%CE%A3%20%CE%99%CE%A3%CE%98%CE%9C%CE%99%CE%91_1991%2C%201994_PMD_6846.webp",
    "Notebook11": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Notebook%2011_%CE%91%CE%9D%CE%91%CE%A3%CE%9A%CE%91%CE%A6%CE%95%CE%A3%20%CE%99%CE%A3%CE%98%CE%9C%CE%99%CE%91_1992_PMD_6849.webp",
    "Notebook12": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Notebook%2012_%CE%91%CE%9D%CE%91%CE%A3%CE%9A%CE%91%CE%A6%CE%95%CE%A3%20%CE%99%CE%A3%CE%98%CE%9C%CE%99%CE%91_1992_PMD_6852.webp",
    "Notebook13": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Notebook%2013_Ohio%20State%20University%20Excavations%20at%20Isthmia_PMD_6856.webp",
    "Notebook14": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Notebook%2014_The%20Ohio%20State%20University%20Excavations%20at%20Isthmia_1994-1995_PMD_6857.webp",
    "Notebook15": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Notebook%2015_The%20Ohio%20State%20University%20Excavations%20at%20Isthmia_1996-1998_PMD_6926.webp",
    "Notebook16": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Notebook%2016_Isthmia_Eastern%20Korinthian_Archaeological%20Survey_2004%2C%202005%2C%202006_PMD_6929.webp",
    "Notebook17": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Notebook%2017_2007_PMD_6932.webp",
    "Notebook18": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Notebook%2018_John%20M.%20Frey_PMD_6936.webp",
    "Notebook20": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/Notebook%2020_The%20Ohio%20State%20University%20Excavations%20at%20Isthmia_PMD_7394.webp",
    "PAC Diary_III": "https://msuisthmianotebookcovers.s3.amazonaws.com/optimized/400/webp/PAC%20Diary%203-September%201978-1_PMD_6968.webp"
   }
  }
 ],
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
 },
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
 "fieldInfo": "data/fields.json",
 "fieldPage": "data-dictionary/",
 "tabs": [
  [
   "gallery",
   "Gallery"
  ],
  [
   "notebooks",
   "Notebooks"
  ],
  [
   "research",
   "Research Table"
  ],
  [
   "map",
   "Map"
  ],
  [
   "table",
   "Data"
  ],
  [
   "charts",
   "Charts"
  ]
 ],
 "root": "../",
 "idPrefix": "R",
 "formerIds": ""
};
