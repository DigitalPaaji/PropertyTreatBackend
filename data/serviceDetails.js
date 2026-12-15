// Generate product objects with remote Unsplash photography.
const makeProducts = (titles, images) =>
  titles.map((title, index) => ({
    title,
    image: images[index % images.length],
  }));

// Unsplash image URL helper
const unsplash = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=85`;

export const serviceDetails = [
  // 01. SMART SECURITY & ACCESS
  {
    slug: "smart-security-access",
    number: "01",
    title: "Smart Security & Access",
    category: "SECURITY & AUTOMATION",
    shortDescription:
      "Smarter security. Greater control. Complete peace of mind.",
    description:
      "Protect your property with intelligent security and access solutions. From CCTV cameras and video doorbells to smart locks and integrated alarm systems, we help you monitor, manage and secure your space.",
    image: unsplash("photo-1558002038-1055907df827"),
    services: makeProducts(
      [
        "CCTV Camera Installation",
        "Video Doorbell Installation",
        "Smart Lock Installation",
        "Keypad / Fingerprint Lock Installation",
        "Door & Window Sensors",
        "Motion Sensors",
        "Smart Garage Door Controllers",
        "Alarm System Setup",
        "Security Device Setup & Integration",
      ],
      [
        unsplash("photo-1558002038-1055907df827"),
        unsplash("photo-1558618666-fcd25c85cd64"),
        unsplash("photo-1558008258-3256797b43f3"),
      ]
    ),
  },

  // 02. WINDOW FILMS & GLASS PROTECTION
  {
    slug: "window-films",
    number: "02",
    title: "Window Films & Glass Protection",
    category: "GLASS PROTECTION",
    shortDescription:
      "Enhance privacy, improve comfort and protect your glass.",
    description:
      "Transform your windows with professionally installed films designed for privacy, safety, UV protection and solar control. Ideal for homes, offices, storefronts and commercial spaces.",
    image: unsplash("photo-1600607687939-ce8a6c25118c"),
    services: makeProducts(
      [
        "Security Window Film",
        "Safety Window Film",
        "Privacy / Black Window Tint",
        "Frosted Window Film",
        "Decorative Window Film",
        "Solar / Heat-Rejection Window Film",
        "UV Protection Film",
        "Anti-Glare Film",
        "Anti-Graffiti Film",
        "Storefront Glass Film",
        "Office Partition Privacy Film",
        "Balcony Glass Privacy Film",
        "Mirror Safety / Protection Film",
      ],
      [
        unsplash("photo-1600607687939-ce8a6c25118c"),
        unsplash("photo-1600607687920-4e2a09cf159d"),
        unsplash("photo-1600566753086-00f18fb6b3ea"),
      ]
    ),
  },

  // 03. SURFACE PROTECTION / PPF
  {
    slug: "surface-protection",
    number: "03",
    title: "Surface Protection / PPF",
    category: "SURFACE PROTECTION",
    shortDescription:
      "Keep everyday surfaces looking newer for longer.",
    description:
      "Protect valuable surfaces from scratches, stains, spills and everyday wear with professionally applied protective films. Our solutions help preserve the appearance of residential and commercial interiors.",
    image: unsplash("photo-1600585154340-be6161a56a0c"),
    services: makeProducts(
      [
        "Countertop PPF",
        "Kitchen Counter Protection Film",
        "Quartz / Marble Protection Film",
        "Dining Table Protection Film",
        "Desk Protection Film",
        "Vanity Protection Film",
        "Fridge PPF",
        "Appliance Protection Film",
        "Cabinet Surface Protection",
        "Commercial Counter Protection",
        "Reception Desk Protection Film",
        "High-Touch Surface Protection Film",
      ],
      [
        unsplash("photo-1600585154340-be6161a56a0c"),
        unsplash("photo-1600607687939-ce8a6c25118c"),
        unsplash("photo-1600566753190-17f0baa2a6c3"),
      ]
    ),
  },

  // 04. WRAPS & SURFACE CUSTOMIZATION
  {
    slug: "wraps-customization",
    number: "04",
    title: "Wraps & Surface Customization",
    category: "INTERIOR TRANSFORMATION",
    shortDescription:
      "Give existing surfaces a fresh look without replacing them.",
    description:
      "Refresh kitchens, furniture and commercial interiors with stylish vinyl wraps and surface customization. Give existing spaces a completely different appearance with less disruption than traditional renovation.",
    image: unsplash("photo-1600210492486-724fe5c67fb0"),
    services: makeProducts(
      [
        "Kitchen Cabinet Wraps",
        "Countertop Wraps",
        "Fridge Wraps",
        "Dishwasher Wraps",
        "Appliance Wraps",
        "Office Furniture Wraps",
        "Reception Desk Wraps",
        "Door Wraps",
        "Wall Wraps",
        "Feature Wall Vinyl",
        "Elevator Wraps",
        "Commercial Interior Wraps",
        "Retail Display Wraps",
      ],
      [
        unsplash("photo-1600210492486-724fe5c67fb0"),
        unsplash("photo-1600607687920-4e2a09cf159d"),
        unsplash("photo-1600566753086-00f18fb6b3ea"),
      ]
    ),
  },

  // 05. SIGNS, STICKERS & DECALS
  {
    slug: "signs-graphics",
    number: "05",
    title: "Signs, Stickers & Decals",
    category: "SIGNAGE & BRANDING",
    shortDescription:
      "Make your space recognizable with custom visual branding.",
    description:
      "Bring your brand to life with custom signs, vinyl lettering, window graphics and decals. From storefronts and offices to residential spaces, we create visual solutions that make an impression.",
    image: unsplash("photo-1497366754035-f200968a6e72"),
    services: makeProducts(
      [
        "Business Signs",
        "Storefront Signs",
        "Window Graphics",
        "Window Decals",
        "Wall Decals",
        "Floor Decals",
        "Door Decals",
        "Business Hours Stickers",
        "Promotional Stickers",
        "Custom Stickers",
        "Custom Cut-Vinyl Lettering",
        "Office Name Signs",
        "Room Name Signs",
        "Directional Signs",
        "Safety Signs",
        "Unit Number Signs",
        "House Number Signs",
        "Reception Logos",
        "Frosted Logo Films",
        "Custom Branding Graphics",
      ],
      [
        unsplash("photo-1497366754035-f200968a6e72"),
        unsplash("photo-1497366811353-6870744d04b2"),
        unsplash("photo-1497366216548-37526070297c"),
      ]
    ),
  },

  // 06. BLINDS & WINDOW COVERINGS
  {
    slug: "blinds-window-coverings",
    number: "06",
    title: "Blinds & Window Coverings",
    category: "WINDOW SOLUTIONS",
    shortDescription:
      "Control light, privacy and comfort with tailored window coverings.",
    description:
      "Complete your interiors with functional and stylish blinds and window coverings. Choose from modern manual and motorized options for residential and commercial environments.",
    image: unsplash("photo-1616486338812-3dadae4b4ace"),
    services: makeProducts(
      [
        "Roller Blinds",
        "Zebra Blinds",
        "Blackout Blinds",
        "Privacy Blinds",
        "Motorized Blinds",
        "Smart Blinds",
        "Remote-Controlled Shades",
        "Office Blinds",
        "Commercial Window Coverings",
      ],
      [
        unsplash("photo-1616486338812-3dadae4b4ace"),
        unsplash("photo-1600607687939-ce8a6c25118c"),
        unsplash("photo-1600210492486-724fe5c67fb0"),
      ]
    ),
  },

  // 07. SMART LIGHTING
  {
    slug: "smart-lighting",
    number: "07",
    title: "Smart Lighting",
    category: "LIGHTING & AUTOMATION",
    shortDescription:
      "Set the right atmosphere with intelligent lighting solutions.",
    description:
      "Create comfortable, functional and visually appealing spaces with modern lighting installations. From subtle ambient lighting to smart switches and motion-activated systems, we bring better lighting control to your property.",
    image: unsplash("photo-1600607687920-4e2a09cf159d"),
    services: makeProducts(
      [
        "Ambient Lighting",
        "LED Strip Lighting",
        "Under-Cabinet Lighting",
        "Staircase Lighting",
        "TV Backlighting",
        "Accent Lighting",
        "Smart Switch Installation",
        "Smart Dimmer Installation",
        "Motion-Activated Lighting",
        "Office Ambient Lighting",
        "Retail Display Lighting",
      ],
      [
        unsplash("photo-1600607687920-4e2a09cf159d"),
        unsplash("photo-1600210492486-724fe5c67fb0"),
        unsplash("photo-1600566753086-00f18fb6b3ea"),
      ]
    ),
  },

  // 08. AUDIO & ENTERTAINMENT
  {
    slug: "audio-entertainment",
    number: "08",
    title: "Audio & Entertainment",
    category: "AUDIO & CONNECTIVITY",
    shortDescription:
      "Enjoy connected entertainment and immersive sound throughout your space.",
    description:
      "Bring entertainment and sound together with professionally installed audio and TV solutions. From ceiling speakers and home theatres to multi-room audio and concealed wiring, we make your setup seamless.",
    image: unsplash("photo-1600210491369-e753d80a41f3"),
    services: makeProducts(
      [
        "Ceiling Speaker Installation",
        "Wall Speaker Installation",
        "Multi-Room Audio Setup",
        "Soundbar Installation",
        "TV Mounting",
        "TV Setup",
        "Home Audio Setup",
        "Office Audio Setup",
        "Restaurant / Retail Speaker Setup",
        "Smart Speaker Setup",
        "Cable Concealment",
        "Wire Management",
      ],
      [
        unsplash("photo-1600210491369-e753d80a41f3"),
        unsplash("photo-1593784991095-a205069470b6"),
        unsplash("photo-1601944179066-29786cb9d32a"),
      ]
    ),
  },

  // 09. SMART HOME & CONNECTIVITY
  {
    slug: "smart-home",
    number: "09",
    title: "Smart Home & Connectivity",
    category: "SMART HOME TECHNOLOGY",
    shortDescription:
      "Connect your devices and make everyday living easier.",
    description:
      "Build a more connected property with reliable networking and smart-device integration. We help bring your Wi-Fi, security, lighting, climate and connected devices together into one convenient experience.",
    image: unsplash("photo-1600607687939-ce8a6c25118c"),
    services: makeProducts(
      [
        "Mesh Wi-Fi Installation",
        "Wi-Fi Dead-Zone Solutions",
        "Router Setup",
        "Smart Home Device Setup",
        "Smart Thermostat Installation",
        "Smart Lighting Integration",
        "Smart Lock Integration",
        "CCTV Network Setup",
        "Video Doorbell Setup",
        "Smart Garage Integration",
        "Smart Speaker Integration",
        "Device App Setup & Configuration",
      ],
      [
        unsplash("photo-1558002038-1055907df827"),
        unsplash("photo-1558008258-3256797b43f3"),
        unsplash("photo-1600607687939-ce8a6c25118c"),
      ]
    ),
  },

  // 10. PROPERTY CARE
  {
    slug: "property-care",
    number: "10",
    title: "Property Care",
    category: "PROPERTY MAINTENANCE",
    shortDescription:
      "Keep your property clean, presentable and well maintained.",
    description:
      "Maintain the appearance of your property with professional residential and commercial glass cleaning services. Our maintenance solutions help keep windows, storefronts and glass surfaces looking their best.",
    image: unsplash("photo-1497366754035-f200968a6e72"),
    services: makeProducts(
      [
        "Residential Window Cleaning",
        "Commercial Window Cleaning",
        "Storefront Glass Cleaning",
        "Interior Window Cleaning",
        "Exterior Window Cleaning",
        "Film-Safe Glass Cleaning",
        "Mirror Cleaning",
        "Office Glass Cleaning",
        "Regular Commercial Glass Maintenance",
      ],
      [
        unsplash("photo-1497366754035-f200968a6e72"),
        unsplash("photo-1600607687939-ce8a6c25118c"),
        unsplash("photo-1600566753086-00f18fb6b3ea"),
      ]
    ),
  },

  // 11. COMMERCIAL PROPERTY SOLUTIONS
  {
    slug: "commercial-solutions",
    number: "11",
    title: "Commercial Property Solutions",
    category: "BUSINESS & COMMERCIAL",
    shortDescription:
      "Complete property solutions designed for modern businesses.",
    description:
      "Create smarter, safer and more professional business environments with integrated commercial property solutions. From storefront branding and security to lighting, privacy and surface customization, we bring multiple property needs together.",
    image: unsplash("photo-1486406146926-c627a92ad1ab"),
    services: makeProducts(
      [
        "Storefront Branding",
        "Office Branding",
        "Retail Window Graphics",
        "Reception Area Branding",
        "Privacy Film for Offices",
        "Security Film for Storefronts",
        "Commercial CCTV",
        "Smart Access Systems",
        "Commercial Blinds",
        "Commercial Audio",
        "Commercial Ambient Lighting",
        "Directional Signage",
        "Safety Signage",
        "Wall Graphics",
        "Floor Graphics",
        "Commercial Surface Protection",
        "Anti-Graffiti Film",
        "Retail Display Wraps",
      ],
      [
        unsplash("photo-1486406146926-c627a92ad1ab"),
        unsplash("photo-1497366754035-f200968a6e72"),
        unsplash("photo-1497366811353-6870744d04b2"),
      ]
    ),
  },
];
