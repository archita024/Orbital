// ORBITAL — Product Catalogue Data
// All prices are fictional concept prices for educational demonstration purposes.

export const categories = [
  "All",
  "Cosmic Collectibles",
  "Spacecraft",
  "Planetary Exploration",
  "Astronaut Essentials",
  "Astronomy Instruments",
  "Satellite Technology",
  "Communications",
  "Energy Systems",
  "Scientific Instruments",
  "Exploration Gear",
  "Space Education",
  "Space Habitats"
];

export const products = [
  {
    id: "sky-orb",
    name: "SKY ORB",
    category: "Cosmic Collectibles",
    tagline: "Hold the wonders of the cosmos in a beautifully crafted miniature universe.",
    shortDescription: "A crystal-glass sphere enclosing an illuminated three-dimensional spiral Milky Way galaxy with a discernible miniature Solar System.",
    fullDescription: "The signature masterpiece of the ORBITAL collection. The SKY ORB is a precision-cast optical crystal sphere enclosing a mathematically accurate, laser-etched miniature Milky Way galaxy illuminated by internal fiber-photonic micro-emitters. Within its glowing spiral arms sits a distinguished miniature Solar System displaying the Sun, Earth, Mars, Jupiter, and Saturn. Supported by a brushed titanium aerospace display plinth.",
    conceptPrice: "₹ 24,999",
    rawPrice: 24999,
    rating: 4.98,
    reviewsCount: 142,
    isFeatured: true,
    featuredOrder: 1,
    image: "/assets/sky-orb.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=80",
    badge: "Signature Artifact",
    materials: "K9 Optical Grade Crown Crystal, Aerospace Titanium Base, Phosphor Fiber Core",
    dimensions: "160mm diameter sphere, 55mm base height (2.1 kg total mass)",
    specs: {
      "Crystal Purity": "99.98% Bubble-Free Borosilicate Glass",
      "Galactic Resolution": "2.4 Million Volumetric Laser Micro-Etches",
      "Core Illumination": "Multi-Spectrum Cosmic Violet & Warm Stellar LED",
      "Base Construction": "CNC-Machined Brushed Grade-5 Titanium",
      "Power Reservoir": "Qi Wireless Induction Base / 48-Hour Internal Cell",
      "Scientific Scale": "1:10^21 Galactic Dimensional Model"
    },
    features: [
      "Authentic spiral galaxy structure with glowing Sagittarius A* supermassive core",
      "Clearly designated miniature Solar System positioned in the Orion Cygnus arm",
      "Interactive celestial orientation: highlights Sun, Earth, Mars, Jupiter, and Saturn",
      "Precision touch-capacitive dimming controls integrated into the titanium pedestal",
      "Anti-reflective nano-coating preserving optical clarity from any viewing angle"
    ],
    educationalData: {
      milkyWay: {
        title: "The Milky Way Galaxy",
        distance: "100,000 light-years in diameter",
        fact: "A barred spiral galaxy harboring between 100 to 400 billion stars and at least that many planets. Its gravitational core anchors a supermassive black hole named Sagittarius A*."
      },
      solarSystem: {
        title: "The Solar System",
        distance: "~26,000 light-years from galactic center",
        fact: "Occupies a gentle, stable circular orbit in the Orion Arm. Our celestial harbor, where all human history and knowledge originated."
      },
      sun: {
        title: "The Sun (Surya)",
        distance: "1 AU (149.6 million km from Earth)",
        fact: "A G2V yellow dwarf star comprising 99.86% of the entire mass of the Solar System, generating energy via nuclear fusion at 15 million kelvins."
      },
      earth: {
        title: "Earth (Prithvi)",
        distance: "1.00 AU from the Sun",
        fact: "The pale blue oasis. The only known celestial haven harboring liquid water, atmospheric shield, and conscious observers exploring the cosmos."
      },
      mars: {
        title: "Mars (Mangal)",
        distance: "1.52 AU from the Sun",
        fact: "The rust-colored world featuring Olympus Mons and ancient river channels. The prime proving ground for humanity's next interplanetary leap."
      },
      jupiter: {
        title: "Jupiter (Brihaspati)",
        distance: "5.20 AU from the Sun",
        fact: "The monarch of planets, boasting twice the mass of all other planets combined. Its massive magnetosphere shields the inner terrestrial worlds."
      },
      saturn: {
        title: "Saturn (Shani)",
        distance: "9.58 AU from the Sun",
        fact: "The jewel of the solar system, surrounded by a breathtaking system of ice, rock, and dust rings spanning 282,000 km yet only tens of meters thick."
      }
    }
  },
  {
    id: "gagan-x",
    name: "GAGAN-X Explorer",
    category: "Spacecraft",
    tagline: "An advanced conceptual spacecraft imagined for long-range interplanetary exploration.",
    shortDescription: "Streamlined interplanetary explorer featuring panoramic observation deck, modular ion thrusters, and regenerative life support.",
    fullDescription: "Inspired by the aspirations of human spaceflight, the GAGAN-X Explorer is a conceptual multi-mission cruiser designed for deep planetary transit. Its aerodynamic aerodynamic-aero-braking architecture is coupled with high-efficiency Hall-effect ion propulsion, radiation-shielded crew quarters, and dual panoramic observation domes with smart polarization.",
    conceptPrice: "₹ 18,50,000",
    rawPrice: 1850000,
    rating: 4.95,
    reviewsCount: 88,
    isFeatured: true,
    featuredOrder: 2,
    image: "/assets/gagan-x.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?auto=format&fit=crop&w=1000&q=80",
    badge: "Flagship Concept",
    materials: "Titanium-Aluminide Truss, Carbon-Carbon Thermal Tile Array, Graphene Shields",
    dimensions: "1:72 Scale Collector Model (620mm length x 310mm wingspan)",
    specs: {
      "Propulsion": "Quad Xenon Hall-Effect Ion Thrusters (Conceptual 180 kN Total)",
      "Power Core": "Stirling Radioisotope Auxiliary + Photovoltaic Retractable Wings",
      "Crew Capacity": "6 Astronauts with Centrifugal Micro-Gravity Pod",
      "Hull Material": "Multi-layer Ceramic Matrix Composite with Basalt Fiber Liner",
      "Cockpit Glass": "Synthetic Spinel / Sapphire Laminate with HUD Matrix",
      "Telemetry Link": "Deep Space Optical Communications (DSOC) Laser Array"
    },
    features: [
      "Precision engineered scale prototype with illuminated thruster nacelles",
      "Magnetic docking bay with removable autonomous science probe",
      "Integrated cockpit lighting mimicking circadian orbital rhythm cycles",
      "Brushed aluminum display pylon with etched orbital trajectory chart",
      "Aerospace certificate of conceptual design with numbered mission serial"
    ],
    telemetry: {
      thrustOutput: "4 x 45 kN Xenon Ion Matrix",
      deltaV: "18,400 m/s Interplanetary Transit Budget",
      thermalThreshold: "1,850 K Atmospheric Entry Tolerance",
      commLatency: "Deep Space Quantum Key Distribution Interface"
    }
  },
  {
    id: "rohini-satellite",
    name: "ROHINI Micro-Satellite",
    category: "Satellite Technology",
    tagline: "A compact educational satellite concept celebrating historic milestones in orbit.",
    shortDescription: "Articulated cube satellite featuring folding GaAs solar arrays, star trackers, and optical Earth observation lenses.",
    fullDescription: "Named in tribute to the pioneering Rohini satellite heritage, this educational desktop micro-satellite demonstrates modern orbital engineering. Features deployable solar array wings, optical multispectral imager mock-up, cold-gas reaction thruster nozzles, and multi-band patch antennas.",
    conceptPrice: "₹ 34,500",
    rawPrice: 34500,
    rating: 4.92,
    reviewsCount: 76,
    isFeatured: true,
    featuredOrder: 3,
    image: "/assets/rohini-satellite.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1000&q=80",
    badge: "Heritage Series",
    materials: "Anodized Aerospace 7075 Aluminum, Gold Polyimide Film, Monocrystalline Silicon",
    dimensions: "280mm x 280mm x 320mm (Deployed solar wingspan 640mm)",
    specs: {
      "Bus Standard": "Customized 6U MicroSat Form Factor",
      "Power Conversion": "Foldable Gallium Arsenide (GaAs) 3-Junction Panels",
      "Attitude Control": "3-Axis Reaction Wheels + Magnetic Torquer Rods",
      "Downlink Band": "S-Band Telemetry & X-Band High Rate Science Mockup",
      "Thermal Blanket": "Kapton Multi-Layer Insulation (MLI) Gold Foil",
      "Stand Base": "Grounded Cast-Steel Gimbal with 360-Degree Swivel"
    },
    features: [
      "Foldable solar panel wings with functional micro-hinges and magnetic clasps",
      "Working multi-color status beacon simulating orbital ground-station passes",
      "Removable payload module revealing miniature sensor and avionics motherboard",
      "Heavy weighted stainless-steel desk stand with magnetic orbital tilt angle"
    ]
  },
  {
    id: "chandra-rover",
    name: "CHANDRA Rover",
    category: "Planetary Exploration",
    tagline: "A rugged autonomous rover concept designed for scientific exploration of the lunar surface.",
    shortDescription: "Autonomous six-wheeled lunar explorer with articulated rocker-bogie suspension and robotic spectrometer arm.",
    fullDescription: "Built to conquer the challenging terrain of the lunar south pole, the CHANDRA Rover concept features a proven rocker-bogie mobility chassis, rugged titanium mesh wheels with anti-slip cleats, a 5-degree-of-freedom sampling arm, alpha-particle X-ray spectrometer, and stereoscopic navigation cameras.",
    conceptPrice: "₹ 58,000",
    rawPrice: 58000,
    rating: 4.96,
    reviewsCount: 110,
    isFeatured: true,
    featuredOrder: 4,
    image: "/assets/chandra-rover.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&w=1000&q=80",
    badge: "Lunar Edition",
    materials: "Titanium Chassis, Stainless Flexible Mesh Wheels, Gold Mylar Shielding",
    dimensions: "380mm length x 260mm width x 290mm mast height",
    specs: {
      "Suspension": "Independent Articulated Rocker-Bogie Mechanism",
      "Wheel Drive": "6 In-Hub Brushless High-Torque Planetary Stepper Motors",
      "Ground Clearance": "95mm with 35-Degree Incline Climb Capability",
      "Instrument Arm": "Laser-Induced Breakdown Spectroscope (LIBS) Head",
      "Thermal Control": "Phase-Change Wax Heat Sinks for Lunar Night Survival",
      "Vision System": "Stereoscopic Hazcam & Navcam Dual CMOS Arrays"
    },
    features: [
      "Fully articulated 6-wheel suspension conforming dynamically to uneven terrain",
      "Articulated sample-collection arm with functional joints and laser targeting light",
      "Includes a sculpted miniature regolith lunar terrain display display tile",
      "Illuminated telemetry sensors with simulated power and communication modes"
    ],
    telemetry: {
      mobilityRange: "500m Autonomous Traverse per Lunar Sol",
      regolithAnalysis: "Sub-surface Mineral & Water-Ice Spectrometry",
      nightSurvival: "Radioisotope Thermal Unit Simulation",
      slopeGradient: "Up to 32° Angle of Repose Navigation"
    }
  },
  {
    id: "jal-x-flask",
    name: "JAL-X Space Flask",
    category: "Astronaut Essentials",
    tagline: "An imagined hydration companion designed for compact, secure use during space missions.",
    shortDescription: "Brushed titanium astronaut hydration vessel with zero-g magnetic latch valve and illuminated thermal status ring.",
    fullDescription: "Hydration in microgravity demands absolute reliability. The JAL-X Space Flask is precision machined from a single billet of aerospace-grade titanium, insulated with synthetic aerogel to keep fluids chilled for 48 hours or steaming for 24 hours. Features a dual-action zero-leak vacuum seal valve, capacitive temperature ring, and an integrated reinforced utility tether loop.",
    conceptPrice: "₹ 12,999",
    rawPrice: 12999,
    rating: 4.89,
    reviewsCount: 215,
    isFeatured: true,
    featuredOrder: 5,
    image: "/assets/jal-x-flask.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80",
    badge: "Essential Gear",
    materials: "Grade-5 Aerospace Titanium, Silica Aerogel Blanket, Food-Grade Fluoropolymer",
    dimensions: "245mm height x 76mm diameter (Capacity: 750ml, Weight: 340g)",
    specs: {
      "Thermal Core": "Double-Wall Vacuum with 3mm Hydrophobic Aerogel Matrix",
      "Cap Mechanism": "Magnetic Rotary Lock with Positive Pressurized Pressure Equalizer",
      "Status Ring": "OLED Ring Displaying Internal Temp (°C/°F) and Hydration Level",
      "Tether Mount": "Rated to 2.5 kN High-Strength Carabiner Attachment Eyelet",
      "Surface Finish": "Micro-Bead Blasted Titanium with Fingerprint-Resistant Ion Coat"
    },
    features: [
      "Zero-gravity sip straw and pressure valve preventing liquid droplet escape",
      "Touch-activated illuminated ring providing real-time liquid temperature data",
      "Indestructible titanium construction resistant to extreme thermal shocks (-120°C to +150°C)",
      "Ergonomic knurled silicone grips engineered for pressurized glove handling"
    ]
  },
  {
    id: "cosmos-encyclopedia",
    name: "COSMOS Encyclopedia",
    category: "Space Education",
    tagline: "An illustrated journey through galaxies, stars, planets, and humanity’s cosmic voyage.",
    shortDescription: "Deluxe hardcover volume with silver and cyan foil typography, 450+ archival pages of deep-sky diagrams and space science.",
    fullDescription: "A landmark educational volume crafted for inquisitive minds, astronomers, and future spacefarers. Bound in deep midnight-navy woven bookcloth with silver and cyan hot-stamped foil, COSMOS covers stellar lifecycles, exoplanet cartography, black hole physics, historic launch vehicles, space telescopes, and India’s remarkable contributions to space exploration.",
    conceptPrice: "₹ 8,999",
    rawPrice: 8999,
    rating: 4.99,
    reviewsCount: 310,
    isFeatured: true,
    featuredOrder: 6,
    image: "/assets/cosmos-encyclopedia.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1532012164546-f432f2e37b73?auto=format&fit=crop&w=1000&q=80",
    badge: "Educational Standout",
    materials: "Hardcover Buckram Cloth, Foil-Stamped Silver/Cyan Inlay, 150gsm FSC Silk Art Paper",
    dimensions: "320mm x 260mm x 45mm (480 full-color pages, 3.4 kg)",
    specs: {
      "Page Count": "480 Smyth-Sewn Archival Pages with Ribbon Bookmark",
      "Printing Method": "High-Definition 7-Color Hexachrome Stochastic Printing",
      "Binding": "Reinforced Square Spine with Lay-Flat Panoramic Binding",
      "Paper Stock": "Heavyweight 150 GSM Matte Coated Acid-Free Archival Paper",
      "Cover Finish": "Midnight Navy Bookcloth with Multi-Layer Holographic Foil Debossing",
      "Includes": "Detachable 1.2m Panoramic Fold-Out Map of the Observable Universe"
    },
    features: [
      "Comprehensive breakdown of the Solar System, Oort cloud, and deep nebulae",
      "Dedicated chapter: India’s Pioneers of Space Science (Aryabhata to Gaganyaan)",
      "Spectacular high-resolution diagrams of stellar lifecycles and black hole horizons",
      "Detailed architectural schematics of deep-space launch vehicles and telescopes"
    ],
    bookPreview: {
      chapters: [
        { title: "Chapter 1: The Cradle", desc: "Origins of the Solar System, primordial nebulae, and terrestrial planetary formation." },
        { title: "Chapter 2: Stellar Alchemy", desc: "Main sequence stars, red giants, planetary nebulae, neutron stars, and supernova nucleosynthesis." },
        { title: "Chapter 3: The Abyssal Singularity", desc: "Event horizons, gravitational lensing, accretion disks, and supermassive black holes." },
        { title: "Chapter 4: The Indian Cosmic Odyssey", desc: "From fishing hamlet launches at Thumba to Chandrayaan, Mangalyaan, and Aditya-L1 solar studies." },
        { title: "Chapter 5: Great Eyes on the Void", desc: "Hubble, James Webb, AstroSat, and next-generation 30-meter ground-based observatories." }
      ],
      spreadPreviews: [
        { name: "The Solar System Scale Map", label: "Fold-out architectural planetary chart with orbital resonances" },
        { name: "Anatomy of a Black Hole", label: "Photonic sphere, relativistic jets, and spacetime curvature isometric guide" },
        { name: "Pioneers of Indian Space Tech", label: "Archival photography and blueprint reconstructions of early sounding rockets and satellite buses" }
      ]
    }
  },
  {
    id: "apollo-telescope",
    name: "APOLLO Lunar Telescope",
    category: "Astronomy Instruments",
    tagline: "A precision-inspired telescope concept for exploring the Moon and distant celestial bodies.",
    shortDescription: "Apochromatic refractor telescope with carbon-fiber tube, multi-coated ED fluorite optics, and digital HUD eyepiece.",
    fullDescription: "Drawing inspiration from the historic Apollo missions and modern optical astrophysics, the APOLLO Lunar Telescope pairs a 125mm extra-low dispersion fluorite triplet lens with a lightweight carbon-fiber optical tube assembly. An electronic smart-eyepiece projects coordinates, orbital targets, and lunar crater names directly onto your view.",
    conceptPrice: "₹ 1,15,000",
    rawPrice: 115000,
    rating: 4.94,
    reviewsCount: 64,
    isFeatured: false,
    image: "/assets/apollo-telescope.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=1000&q=80",
    badge: "Optics Masterpiece",
    materials: "T700 Carbon Fiber Tube, Anodized Billet Aluminum, ED Fluorite Triplet Glass",
    dimensions: "980mm tube length, 125mm aperture, 12.8 kg complete setup",
    specs: {
      "Optical Design": "Apochromatic Air-Spaced Triplet Refractor",
      "Aperture": "125 mm (4.9 inches) with f/7.5 Focal Ratio",
      "Focal Length": "937.5 mm with Dual-Speed 10:1 Rack & Pinion Focuser",
      "Eyepiece Display": "Micro-OLED Overlay with Celestial Coordinate Reticle",
      "Tripod": "Heavy-Duty Dual-Section Carbon Fiber with Vibration Dampening Spikes",
      "Mount": "Motorized Dual-Axis Alt-Azimuth with Star-Tracking Database"
    },
    features: [
      "Exceptional color correction virtually eliminating chromatic aberration",
      "Smart digital eyepiece with lunar surface overlay and celestial coordinates",
      "Foldable vibration-resistant carbon fiber tripod for rugged field observation",
      "Subtle electric blue ring lighting indicating tracking lock on celestial targets"
    ]
  },
  {
    id: "gemini-communicator",
    name: "GEMINI Mission Communicator",
    category: "Communications",
    tagline: "A compact conceptual communications device inspired by early crewed space exploration.",
    shortDescription: "Ruggedized telemetry communicator with high-contrast tactical display, tactile rotary dial, and emergency beacon.",
    fullDescription: "Engineered with the aesthetic and mechanical purity of early human spaceflight hardware, the GEMINI Mission Communicator combines a machined magnesium enclosure with high-tactility rotary switches, dual helical antennae, a sun-readable monochrome OLED matrix, and a satellite burst-packet transceiver mockup.",
    conceptPrice: "₹ 41,000",
    rawPrice: 41000,
    rating: 4.88,
    reviewsCount: 92,
    isFeatured: false,
    image: "/assets/gemini-communicator.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?auto=format&fit=crop&w=1000&q=80",
    badge: "Tactical Tech",
    materials: "Machined Magnesium Alloy, Gorilla Glass Victus Lens, Silicone Gaskets",
    dimensions: "155mm x 68mm x 28mm (310g with dual antenna)",
    specs: {
      "Display": "2.4-inch Transflective Monochrome HUD with Cyan Backlight",
      "Frequency Support": "UHF / VHF Satellite Uplink Simulation & Mesh Radio",
      "Ingress Protection": "IP68 Submersible and Vacuum Depressurization Proof",
      "Input Controls": "Knurled Rotary Mode Selector with Crisp Detents & PTT Switch",
      "Battery Life": "Solid-State Graphene Cell with 72-Hour Continuous Standby",
      "Audio": "Bone-Conduction Audio Transducer Interface"
    },
    features: [
      "Tactile aerospace click dials and emergency protected switch toggle",
      "High-contrast display legible in blinding direct sunlight and total darkness",
      "Integrated distress strobe with international emergency beacon sequencing",
      "Modular bay for external environmental sensor or encryption key token"
    ]
  },
  {
    id: "astra-v-suit",
    name: "ASTRA-V Exploration Suit",
    category: "Exploration Gear",
    tagline: "A futuristic exploration suit concept combining mobility, protective layers, and modular gear.",
    shortDescription: "Conceptual extravehicular activity (EVA) suit with articulated joints, gold-reflective visor, and PLSS backpack mockup.",
    fullDescription: "Envisioning the next era of lunar and planetary surface expeditions, the ASTRA-V Exploration Suit is a 1:6 scale collector display mannequin showcase. Featuring multi-layer thermal micrometeoroid shielding textures, an articulated bearing joint mobility system, polarized vapor-deposited gold visor, and a modular Portable Life Support System (PLSS).",
    conceptPrice: "₹ 1,45,000",
    rawPrice: 145000,
    rating: 4.97,
    reviewsCount: 53,
    isFeatured: false,
    image: "/assets/astra-v-suit.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1000&q=80",
    badge: "Scale Model Art",
    materials: "Vectran Composite Fiber, Cast Polyurethane, Electro-Deposited Gold Visor",
    dimensions: "420mm height on illuminated display pedestal (3.8 kg)",
    specs: {
      "Thermal Rating": "Simulated -180°C to +130°C Planetary Environment",
      "Visor Coating": "Dual-Layer 24K Gold Reflection Shield with Blue Glare Filter",
      "Life Support": "Conceptual 8-Hour Oxygen Recirculation & Sublimator PLSS",
      "Mobility Joints": "Constant-Volume Articulated Rotary Shoulder & Knee Bearings",
      "Glove System": "Heated Phase-Change Fingertips with Tactile Haptic Sensor Pads",
      "Display Pedestal": "Matte Slate Base with Integrated Ambient Up-Lighting"
    },
    features: [
      "Stunningly realistic textile weave with micrometeoroid reinforcement patches",
      "Translucent amber helmet visor reflecting realistic space station interiors",
      "Magnetic utility tool holster with miniature geological rock hammer and core drill",
      "Internal micro-LED lighting illuminating the helmet interior and chest telemetry unit"
    ]
  },
  {
    id: "tara-beacon",
    name: "TARA Signal Beacon",
    category: "Communications",
    tagline: "A conceptual navigation and signal beacon for remote planetary expedition marking.",
    shortDescription: "Ultra-durable terrain marking beacon with omnidirectional pulse strobe, magnetic anchor, and mesh repeater.",
    fullDescription: "Named after 'Tara'—the eternal guiding star—this conceptual navigational beacon is designed to mark landing zones, resource deposits, and return pathways across desolate planetary landscapes. Houses a pulsating 360-degree high-intensity cyan strobe, ground-penetrating anchor stake, and ad-hoc radio mesh transceiver.",
    conceptPrice: "₹ 19,500",
    rawPrice: 19500,
    rating: 4.87,
    reviewsCount: 78,
    isFeatured: false,
    image: "/assets/tara-beacon.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=1000&q=80",
    badge: "Wayfinder",
    materials: "Hard-Anodized T6 Aluminum, Polycarbonate Dome, Neodymium Base Ring",
    dimensions: "210mm height x 82mm diameter (850g with ground stake)",
    specs: {
      "Strobe Output": "3,200 Lumens Pulsed Xenon / High-Flux Cyan LED",
      "Signal Range": "Line-of-Sight 25 km / Mesh Relay to Orbital Fleet",
      "Anchoring": "Integrated Tungsten Screw-In Spike + Magnetic Pedestal",
      "Power Source": "Micro Betavoltaic Cell with 15-Year Continuous Pulse Life",
      "Environmental Seal": "Hermetically Sealed against Fine Regolith and Dust Storms",
      "Modes": "Hazard Strobe, Navigational Pulse, Beacon SOS, Low-Glow Marker"
    },
    features: [
      "Multi-pattern pulsed lighting with soothing rhythmic cosmic pulse mode",
      "Heavy magnetic base attaches firmly to spacecraft hulls, rovers, or metal mounts",
      "Machined aerospace fins providing efficient passive thermal dissipation",
      "Durable enough to survive harsh regolith sandstorms and vacuum conditions"
    ]
  },
  {
    id: "aditya-harvester",
    name: "ADITYA Solar Harvester",
    category: "Energy Systems",
    tagline: "A portable solar-energy collection unit imagined for off-world scientific outposts.",
    shortDescription: "Origami-inspired deployable solar array with multi-junction photovoltaic wings and graphene battery core.",
    fullDescription: "Paying conceptual homage to India’s solar observatory mission Aditya-L1, this portable energy collector represents the cutting-edge of off-world solar harvesting. Features accordion-folding monocrystalline solar wings, sun-tracking gimbal actuator, and a high-density graphene supercapacitor hub.",
    conceptPrice: "₹ 72,000",
    rawPrice: 72000,
    rating: 4.93,
    reviewsCount: 61,
    isFeatured: false,
    image: "/assets/aditya-harvester.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1000&q=80",
    badge: "Renewable Tech",
    materials: "Carbon-Reinforced Polyimide, Gallium Arsenide Cells, Titanium Hinges",
    dimensions: "Folded: 180mm x 180mm x 80mm | Unfolded: 780mm diameter array",
    specs: {
      "Cell Efficiency": "38.5% Quad-Junction Space Photovoltaic Rating",
      "Power Output": "120W Continuous at 1 AU Solar Insolation",
      "Storage Buffer": "500Wh Solid-State Graphene Electrolyte Cell",
      "Tracking System": "Autonomous Dual-Axis Photodiode Sun-Seeking Gimbal",
      "Thermal Tolerance": "-150°C to +180°C Multi-Layer Substrate",
      "Output Ports": "Magnetic Coupler Interface + Dual High-Speed DC Feeds"
    },
    features: [
      "Ingenious origami-inspired multi-panel deployment mechanism",
      "Integrated dual-axis motorized base tracks the brightest light source in the room",
      "Graphene power bank can charge external devices via fast USB-C and wireless pads",
      "Compact collapsible design perfect for display on an executive or lab desk"
    ]
  },
  {
    id: "prithvi-scanner",
    name: "PRITHVI Terrain Scanner",
    category: "Scientific Instruments",
    tagline: "A handheld planetary analysis concept designed to visualize terrain and mineral composition.",
    shortDescription: "Handheld geological scanner with holographic terrain projection HUD, lidar array, and mineral sensor.",
    fullDescription: "Named after planet Earth ('Prithvi'), this handheld instrument concept puts the power of orbital remote sensing into the palm of an explorer's hand. Incorporates multi-beam LiDAR for 3D terrain elevation mapping, Raman spectroscopy for mineral classification, and an illuminated holographic display bezel.",
    conceptPrice: "₹ 52,000",
    rawPrice: 52000,
    rating: 4.91,
    reviewsCount: 84,
    isFeatured: false,
    image: "/assets/prithvi-scanner.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1507499739999-097706ad8914?auto=format&fit=crop&w=1000&q=80",
    badge: "Survey Tool",
    materials: "Magnesium-Aluminum Shell, Sapphire Optical Window, Haptic Rubber Overmold",
    dimensions: "230mm x 115mm x 90mm (820g)",
    specs: {
      "Sensors": "Time-of-Flight LiDAR, Raman Laser Spectrometer, Infrared Thermometer",
      "Mapping Range": "0.5m to 250m Real-Time 3D Point-Cloud Generation",
      "Display": "Volumetric Reticle Interface with False-Color Mineral Density Display",
      "Processing Unit": "Neural Edge Tensor Coprocessor for In-Situ Rock Classification",
      "Enclosure": "Impact-Resistant Shockproof Armor with Thermal Dissipation Fins",
      "Data Link": "Sub-THz Wireless Mesh Relay to Expedition Base"
    },
    features: [
      "Illuminated holographic top lens simulating 3D elevation contour wireframes",
      "Working laser targeting crosshair and audible sensor feedback clicks",
      "Ergonomic pistol grip styled after high-performance field instruments",
      "Interactive display modes showcasing planetary mineral composition readings"
    ]
  },
  {
    id: "setu-habitat",
    name: "SETU Habitat Module",
    category: "Space Habitats",
    tagline: "A modular research habitat concept imagined for future expeditions on the Moon or Mars.",
    shortDescription: "Inflatable trans-hab module with radiation-shielded water mantle, observation cupola, and docking collar.",
    fullDescription: "Named 'Setu' (the bridge between worlds), this conceptual modular habitat serves as an off-world sanctuary for scientific teams. Combines an inflatable Kevlar-Nextel expandable shell with a regolith-fillable outer lattice, hydro-shielded sleeping pods, laboratory workstations, and a scenic observation cupola.",
    conceptPrice: "₹ 2,20,000",
    rawPrice: 220000,
    rating: 4.97,
    reviewsCount: 47,
    isFeatured: false,
    image: "/assets/setu-habitat.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1000&q=80",
    badge: "Architectural Concept",
    materials: "Kevlar-Nextel Fabric Shell, Aluminum 2195 Airframe, Borated Polyethylene",
    dimensions: "1:48 Scale Display Diorama (460mm diameter x 280mm height)",
    specs: {
      "Usable Volume": "Conceptual 350 m³ Pressurized Environment for 4 Crew",
      "Radiation Shield": "Dual-Wall Water Mantle + Hydrogenated Carbon Nanotube Tiles",
      "Atmosphere": "101.3 kPa Sea-Level Equivalence with Closed-Loop Sabatier Reactor",
      "Docking Interface": "International Docking System Standard (IDSS) Compatible Ring",
      "Solar Arrays": "Dual Bi-Directional Deployable Ultraflex Solar Wings",
      "Observation": "Hexagonal Fused Silica Cupola with Exterior Micrometeoroid Shutters"
    },
    features: [
      "Illuminated interior cross-section cutaway revealing 3 functional deck levels",
      "Observation cupola with internal crew figures and panoramic planetary view",
      "Modular magnetic docking latch allows linking multiple habitat units together",
      "Handcrafted alien planetary terrain base with miniature solar panel poles"
    ]
  },
  {
    id: "mission-journal",
    name: "ORBITAL Mission Journal",
    category: "Space Collectibles",
    tagline: "A premium exploration journal for recording observations, sketching celestial objects, and documenting discoveries.",
    shortDescription: "Leatherette bound observation logbook with silver foil orbital insignia, celestial maps, and technical grid paper.",
    fullDescription: "For astronomers, dreamers, engineers, and cosmic travelers. Hand-bound in midnight black water-resistant vegan leather with embossed constellation lines and silver foil ORBITAL mission insignia. Contains archival stone paper immune to moisture and ink bleed, planetary observation charts, and coordinate logs.",
    conceptPrice: "₹ 3,499",
    rawPrice: 3499,
    rating: 4.96,
    reviewsCount: 412,
    isFeatured: false,
    image: "/assets/mission-journal.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1000&q=80",
    badge: "Stationery Artifact",
    materials: "Water-Resistant Midnight Leatherette, 120gsm Calcium Carbonate Stone Paper",
    dimensions: "215mm x 145mm x 22mm (A5 Standard, 240 Pages)",
    specs: {
      "Paper Type": "Tree-Free Sustainable Stone Paper (Zero Bleed, Tear-Resistant)",
      "Binding Style": "Casebound Lay-Flat Swiss Binding with Dual Silk Page Markers",
      "Content Layout": "Isometric Dots, 5mm Technical Grids, Lunar Observation Logs",
      "Endpapers": "Constellation Chart of Northern & Southern Celestial Hemispheres",
      "Storage": "Expandable Back Gusset Pocket for Telescope Filters & Notes",
      "Closure": "Reinforced Elastic Band with Brushed Aluminum Orbit Charm"
    },
    features: [
      "Tree-free stone paper completely resistant to water, grease, and microgravity smudging",
      "Includes reference pages: Messier catalog, lunar maria map, and physical constants",
      "Lay-flat binding stays completely flat on telescope tables or laboratory desks",
      "Comes with an aerospace titanium-plated pressurized ballpoint pen that writes upside down"
    ]
  }
];
