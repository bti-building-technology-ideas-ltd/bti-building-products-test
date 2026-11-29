(() => {
  const products = [
  {name:'Concrete Hollow Block', id:'concrete-hollow-block', type:'Masonry', group:'masonry', image:'./concrete-hollow-block.webp', overviewImage:'./assets/images/catalogue/hollow-overview.webp', detailImage:'./assets/images/catalogue/hollow-block-detail.webp', detail:'Machine-made hollow blocks in a range of dimensions, designed for efficient masonry construction.'},
  {name:'Concrete Solid Brick', id:'concrete-solid-brick', type:'Masonry', group:'masonry', image:'./02-concrete-solid-brick.webp', overviewImage:'./assets/images/catalogue/brick-overview.webp', detailImage:'./assets/images/catalogue/solid-brick-detail.webp', detail:'Solid concrete bricks with uniform dimensions and a consistent finish for modern building work.'},
  {name:'Unipavers', id:'unipavers', type:'Outdoor flooring', group:'paving', image:'./03-unipavers.webp', overviewImage:'./assets/images/catalogue/pavers-overview.webp', detailImage:'./assets/images/catalogue/unipavers-detail.webp', detail:'Interlocking concrete pavers in multiple colours and thicknesses for driveways, pathways and landscapes.'},
  {name:'Pavement Tiles', id:'pavement-tiles', type:'Surface solutions', group:'paving', image:'./04-pavement-tiles.webp', overviewImage:'./assets/images/catalogue/tiles-overview.webp', detailImage:'./assets/images/catalogue/pavement-tiles-detail.webp', detail:'Explore colour and pattern options for walkways, terraces and outdoor flooring.'},
  {name:'Flick (Switches & Sockets)', id:'flick', type:'Electrical solutions', group:'electrical', image:'./05-flick.webp', overviewImage:'./assets/images/catalogue/flick-studio.webp', detailImage:'./assets/images/catalogue/flick-detail.webp', detail:'Modern switches and sockets with minimal forms, thoughtful detailing and everyday functionality.'},
];

  const productURL = id => './product.html?product=' + encodeURIComponent(id);
  const technical = {
  "concrete-hollow-block": {
    "attributes": [
      "Hollow concrete masonry",
      "Two- and three-hole options"
    ],
    "headings": [
      "Size (mm)",
      "Type",
      "Weight"
    ],
    "rows": [
      [
        "390 × 190 × 190",
        "Hollow",
        "16 kg"
      ],
      [
        "390 × 190 × 110",
        "Hollow",
        "12 kg"
      ],
      [
        "390 × 190 × 100",
        "Hollow (2 holes)",
        "10 kg"
      ],
      [
        "390 × 190 × 100",
        "Hollow (3 holes)",
        "10.5 kg"
      ],
      [
        "390 × 190 × 90",
        "Hollow",
        "9 kg"
      ]
    ],
    "planning": "Confirm the wall layout, block type and quantities before ordering."
  },
  "concrete-solid-brick": {
    "attributes": [
      "Solid concrete masonry",
      "Consistent dimensions"
    ],
    "headings": [
      "Size (mm)",
      "Type",
      "Weight"
    ],
    "rows": [
      [
        "390 × 190 × 100",
        "Solid",
        "14 kg"
      ],
      [
        "390 × 190 × 70",
        "Solid",
        "9 kg"
      ],
      [
        "240 × 114 × 70",
        "Solid",
        "3 kg"
      ]
    ],
    "planning": "Match the brick dimensions and finish to the project drawings and intended application."
  },
  "unipavers": {
    "attributes": [
      "Interlocking concrete paving",
      "Colour and thickness options"
    ],
    "headings": [
      "Size (mm)",
      "Thickness"
    ],
    "rows": [
      [
        "222 × 110 × 80",
        "80 mm"
      ],
      [
        "222 × 110 × 70",
        "70 mm"
      ],
      [
        "222 × 110 × 60",
        "60 mm"
      ]
    ],
    "planning": "Share the intended use, surface area and pattern so the team can help confirm the profile and thickness."
  },
  "pavement-tiles": {
    "attributes": [
      "Outdoor paving",
      "Pattern and finish options"
    ],
    "headings": [
      "Size (in)",
      "Design"
    ],
    "rows": [
      [
        "12 × 12 × 1",
        "Ten Bit"
      ],
      [
        "12 × 12 × 1",
        "Double Brick"
      ]
    ],
    "planning": "Confirm the tile pattern, surface area and performance requirements for paths, terraces or outdoor floors."
  },
  "flick": {
    "attributes": [
      "Electrical fittings",
      "Switches and sockets"
    ],
    "headings": [
      "Product family",
      "Options to confirm"
    ],
    "rows": [
      [
        "Switches",
        "Function, module and finish"
      ],
      [
        "Sockets",
        "Outlet type, plate and finish"
      ]
    ],
    "planning": "List the required functions and fitting locations, then confirm the module and compatibility with your electrician."
  }
};
  const showcase = {
  "concrete-hollow-block": [
    [
      "showcase-hollow-infill.webp",
      "Frame infill",
      "Concrete hollow block infill between columns during a building fit-out.",
      "Residential and commercial framed buildings",
      "Share the wall schedule and openings. Confirm the specified unit thickness and whether the wall is structural or non-structural with your project engineer."
    ],
    [
      "showcase-hollow-partition.webp",
      "Interior partitions",
      "Unfinished interior partition showing block courses around a doorway.",
      "Room layouts, service areas and corridors",
      "Share the partition layout and finish. If the project calls for fire or acoustic performance, ask for supporting data for the complete wall assembly."
    ],
    [
      "hollow-block-application.webp",
      "Exterior blockwork",
      "A row of hollow concrete blocks set out on an exterior wall.",
      "Exterior enclosures and boundary walls.",
      "Share the wall length, height and exposure so the project team can confirm the suitable block and wall assembly."
    ]
  ],
  "concrete-solid-brick": [
    [
      "showcase-brick-wall.webp",
      "Boundary walls",
      "Solid gray concrete brick boundary wall laid in a running bond.",
      "Residential boundaries and courtyard enclosures",
      "Share the wall length, height and finish. Ask your designer to confirm the wall build-up and the bti team to confirm unit size and availability."
    ],
    [
      "showcase-brick-seat.webp",
      "Low courtyard walls",
      "A low concrete brick seat wall along the edge of a courtyard.",
      "Landscape edges and masonry seating surrounds",
      "Bring a drawing of the edge or seating detail and specify whether the face will be exposed or finished."
    ],
    [
      "showcase-brick-interior.webp",
      "Interior brick partitions",
      "An exposed gray concrete brick partition beside a black-framed doorway.",
      "Room partitions and exposed interior masonry.",
      "Confirm the brick face finish and any wall performance requirements with the project designer."
    ]
  ],
  "unipavers": [
    [
      "showcase-pavers-path.webp",
      "Walkways and garden paths",
      "Curving pedestrian route with a visible interlocking concrete paver pattern.",
      "Garden paths, sidewalks and pedestrian approaches",
      "Share the paving area, route width and laying pattern. Check the desired colour and edge treatment before ordering."
    ],
    [
      "showcase-pavers-drive.webp",
      "Driveways and access",
      "Interlocking concrete pavers on a residential driveway apron.",
      "Driveways and vehicle access areas",
      "Describe the expected vehicle types and frequency. Ask the team which paver profile and thickness to consider and have the pavement build-up confirmed for the site."
    ],
    [
      "showcase-pavers-commercial.webp",
      "Commercial outdoor paving",
      "A commercial forecourt paved with interlocking concrete units.",
      "Forecourts, shared access areas and factory yards.",
      "Describe the vehicle types and traffic frequency so the team can advise on suitable paver profiles and thickness options."
    ]
  ],
  "pavement-tiles": [
    [
      "showcase-tiles-entry.webp",
      "Entrances and courtyards",
      "Residential entrance courtyard finished with square patterned concrete tiles.",
      "Residential or commercial entrances and pedestrian courtyards",
      "Share the area and preferred tile pattern. Confirm available finish, joint layout and slip requirements for exposed areas."
    ],
    [
      "showcase-tiles-terrace.webp",
      "Terraces and rooftop walkways",
      "Square gray concrete pavement tiles laid across an outdoor terrace.",
      "Outdoor terraces and rooftop pedestrian zones",
      "Share the surface plan and expected use. Confirm drainage, waterproofing compatibility and suitability with the project team before specifying."
    ],
    [
      "showcase-tiles-service.webp",
      "Service access and parking",
      "Square concrete pavement tiles laid across a commercial service apron.",
      "Parking areas, driveways and service yards where the specified tile is suitable.",
      "Confirm tile selection, expected loads and the installed pavement design before ordering."
    ]
  ],
  "flick": [
    [
      "showcase-flick-entry.webp",
      "Lighting controls at entrances",
      "Matte ivory two-gang switch beside a timber doorway.",
      "Living areas, bedrooms and corridors",
      "List the lighting groups you want to control at each doorway. Ask your electrician to confirm switch functions, gang count and installation compatibility."
    ],
    [
      "showcase-flick-workspace.webp",
      "Sockets around desks and living areas",
      "A flush wall socket above the edge of a home workspace desk.",
      "Home offices, living areas and commercial workspaces",
      "Mark outlet locations on the room plan. Confirm the outlet type and rating with your electrician and ask the bti team about matching faceplate options."
    ],
    [
      "flick-overview.webp",
      "Coordinated faceplates",
      "A close-up of a white three-rocker electrical faceplate.",
      "A consistent switch and socket finish across living and work areas.",
      "Choose the finish with the room palette and have your electrician confirm the modules and compatibility."
    ]
  ]
};
  products.forEach(product => Object.assign(product, technical[product.id], { showcase: showcase[product.id] }));
  window.BTI = { products, productURL };
})();
