// Content below comes from the resume. Nothing here is invented:
// `image: null` renders a clearly-labelled placeholder thumbnail.
// To use a real screenshot, drop the file in public/projects/ and set e.g.
//   image: "/projects/lms.png"
// `screenshots` (detail page gallery) works the same way: array of paths.

export const projects = [
  {
    slug: "lms",
    number: "01",
    title: "Learning Management System",
    kind: "EdTech Platform",
    period: "Mar 2026 – Present",
    short: "Modular, service-based LMS serving 2,000+ students.",
    overview:
      "A modular, service-based learning management platform serving 2,000+ students, covering enrollment, fees, content delivery, live classes and real-time discussions.",
    problem:
      "An online-programmes centre needs one platform to enroll learners, collect and track fees, deliver course content, run live classes and keep students informed — for 2,000+ students and 10+ different user roles.",
    features: [
      "Enrollment management",
      "Fee management with MongoDB aggregation pipelines",
      "Content delivery",
      "Dashboard and progress-tracking APIs",
      "Scheduled reminders and recurring workflows",
      "Real-time discussion forums",
      "Notifications via Socket.io and FCM",
      "Zoom live-class integration",
      "RBAC across 10+ user roles",
    ],
    responsibilities: [
      "Developed the enrollment, fee-management and content-delivery services.",
      "Built MongoDB aggregation pipelines for fee calculations.",
      "Implemented scheduled background jobs for reminders and recurring workflows.",
      "Built progress-tracking APIs that power dashboards.",
      "Developed real-time discussion forums and notifications with Socket.io and FCM.",
      "Integrated the Zoom API for live classes.",
      "Implemented RBAC across 10+ user roles.",
    ],
    stack: ["Node.js", "Express.js", "MongoDB", "Mongoose", "Socket.io", "Zoom API", "FCM", "node-cron", "JWT"],
    architecture: [
      { layer: "Clients", items: ["Student & staff apps (consumed by frontend team)"] },
      { layer: "API layer", items: ["Express.js REST APIs", "JWT auth", "RBAC (10+ roles)"] },
      { layer: "Services", items: ["Enrollment", "Fees", "Content", "Dashboard", "Discussions"] },
      { layer: "Real-time & jobs", items: ["Socket.io", "FCM", "node-cron"] },
      { layer: "Data & integrations", items: ["MongoDB + Mongoose", "Zoom API"] },
    ],
    links: [],
    external: null,
    image: "/projects/lms.svg",
    screenshots: [],
  },
  {
    slug: "printon",
    number: "02",
    title: "Printon",
    kind: "Print-on-Demand E-commerce",
    period: "Sep 2025 – Present",
    short: "Personalized printing products with order management and logistics.",
    overview:
      "An e-commerce platform for personalized printing products — business cards, apparel, jerseys and signage — with order management, payments and shipping.",
    problem:
      "Customers need to personalize print products and order them online, while the business needs order management, payment processing and logistics handled end to end.",
    features: [
      "Product personalization",
      "Authentication",
      "Cart APIs",
      "Order management",
      "Admin APIs",
      "Payment gateway integration",
      "Shiprocket logistics integration",
    ],
    responsibilities: [
      "Led backend development of the personalization and order-management modules through client handover.",
      "Developed authentication, cart, order-management and admin APIs.",
      "Integrated payment gateway services for payment processing.",
      "Integrated Shiprocket APIs for logistics workflows.",
    ],
    stack: ["Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "Shiprocket", "REST APIs"],
    architecture: [
      { layer: "API layer", items: ["Express.js REST APIs", "JWT auth"] },
      { layer: "Modules", items: ["Personalization", "Cart", "Orders", "Admin"] },
      { layer: "Data", items: ["MongoDB + Mongoose"] },
      { layer: "Integrations", items: ["Payment gateway", "Shiprocket"] },
    ],
    links: [{ label: "Visit website", href: "https://printonlinepro.com/" }],
    external: "https://printonlinepro.com/",
    image: "/projects/printon.webp",
    screenshots: ["/projects/printon.webp"],
  },
  {
    slug: "xl1-super-sports",
    number: "03",
    title: "XL1 Super Sports",
    kind: "Sports E-commerce",
    period: "Dec 2025 – Feb 2026",
    short: "Catalog, cart and order management with Razorpay & CCAvenue.",
    overview:
      "A sports e-commerce platform with product, cart and order-management functionality, two payment gateways and shipment tracking.",
    problem:
      "A sports retailer needs a storefront backend that handles a large catalog, wishlists and carts, takes payments through multiple gateways and ships orders with tracking.",
    features: [
      "Product catalog",
      "Cart and wishlist",
      "Order management",
      "Authentication",
      "Razorpay and CCAvenue payments",
      "Shipment creation and tracking",
      "Pagination and optimized search",
    ],
    responsibilities: [
      "Developed catalog, cart, wishlist, order-management and authentication APIs.",
      "Integrated Razorpay and CCAvenue payment gateways.",
      "Integrated Shiprocket APIs for shipment creation and order tracking.",
      "Built paginated search and filtering APIs with optimized MongoDB queries and validation middleware.",
    ],
    stack: ["Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "Razorpay", "CCAvenue", "Shiprocket"],
    architecture: [
      { layer: "API layer", items: ["Express.js REST APIs", "JWT auth", "Validation middleware"] },
      { layer: "Modules", items: ["Catalog", "Cart & wishlist", "Orders", "Search"] },
      { layer: "Data", items: ["MongoDB + Mongoose"] },
      { layer: "Integrations", items: ["Razorpay", "CCAvenue", "Shiprocket"] },
    ],
    links: [],
    image: "/projects/xl1-super-sports.webp",
    screenshots: ["/projects/xl1-super-sports.webp"],
  },
  {
    slug: "speech-to-text",
    number: "04",
    title: "Speech-to-Text Application",
    kind: "Personal Project",
    period: "Personal Project",
    short: "Converts spoken audio into text with transcription history.",
    overview:
      "A web application that converts spoken audio into text using speech recognition technology, with REST APIs and stored transcription history.",
    problem:
      "Turning spoken audio into text quickly, and keeping a history of past transcriptions the user can come back to.",
    features: [
      "Speech-to-text conversion",
      "REST APIs",
      "Transcription history",
      "Input validation",
      "Error handling",
    ],
    responsibilities: [
      "Built the REST APIs with Node.js and Express.js to process audio input and return transcription results.",
      "Implemented input validation and error handling.",
      "Stored transcription history in MongoDB.",
    ],
    stack: ["Node.js", "Express.js", "MongoDB", "React.js", "Speech Recognition API"],
    architecture: [
      { layer: "Client", items: ["React.js"] },
      { layer: "API layer", items: ["Express.js REST APIs", "Validation", "Error handling"] },
      { layer: "Recognition", items: ["Speech Recognition API"] },
      { layer: "Data", items: ["MongoDB (history)"] },
    ],
    links: [{ label: "Live demo", href: "https://speech-to-text-orpin-three.vercel.app/" }],
    external: "https://speech-to-text-orpin-three.vercel.app/",
    image: "/projects/speech-to-text.webp",
    screenshots: ["/projects/speech-to-text.webp"],
  },
  {
    slug: "cloudflare-image-api",
    number: "05",
    title: "Cloudflare Image API",
    kind: "Personal Project",
    period: "Personal Project",
    short: "REST image API for uploads and operations on Cloudflare R2.",
    overview:
      "A RESTful image API for uploads and image operations, using Cloudflare R2 for storage and retrieval.",
    problem:
      "Applications need a simple API to upload images, store them durably and retrieve or operate on them later without managing storage themselves.",
    features: [
      "Image upload APIs",
      "Image operations",
      "Cloudflare R2 storage",
      "Image retrieval",
      "API testing with Jest",
    ],
    responsibilities: [
      "Built the RESTful API for image uploads and operations.",
      "Used Cloudflare R2 for storage and retrieval.",
      "Tested the API with Jest.",
    ],
    stack: ["Node.js", "Cloudflare R2", "Cloudflare APIs", "REST APIs", "Jest"],
    architecture: [
      { layer: "API layer", items: ["Node.js REST APIs"] },
      { layer: "Storage", items: ["Cloudflare R2", "Cloudflare APIs"] },
      { layer: "Quality", items: ["Jest tests"] },
    ],
    links: [{ label: "View on GitHub", href: "https://github.com/SREENATHREDDYK/cloudflare-image-api", github: true }],
    external: "https://github.com/SREENATHREDDYK/cloudflare-image-api",
    image: "/projects/cloudflare-banner.webp",
    screenshots: [],
  },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);
