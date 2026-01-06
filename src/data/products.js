// Mock product data representing producer-declared information (not verified)
export const products = [
  {
    id: 1,
    name: "Organic Cotton Fabric",
    category: "Textiles",
    producer: "GreenWeave Ltd",
    status: "Published",
    updatedAt: "2025-01-02",
    declaredBy: "GreenWeave Ltd",
    evidenceCount: 2,
    versions: [
      { version: "v1", date: "2024-11-10", status: "Draft" },
      { version: "v2", date: "2025-01-02", status: "Published" }
    ]
  },
  {
    id: 2,
    name: "Recycled Polyester Yarn",
    category: "Synthetic Materials",
    producer: "EcoThread Co",
    status: "Published",
    updatedAt: "2025-01-05",
    declaredBy: "EcoThread Co",
    evidenceCount: 3,
    versions: [
      { version: "v1", date: "2024-12-15", status: "Draft" },
      { version: "v2", date: "2025-01-05", status: "Published" }
    ]
  },
  {
    id: 3,
    name: "Bamboo Fiber Sheet",
    category: "Natural Fibers",
    producer: "NatureFiber Inc",
    status: "Submitted",
    updatedAt: "2025-01-06",
    declaredBy: "NatureFiber Inc",
    evidenceCount: 1,
    versions: [
      { version: "v1", date: "2025-01-06", status: "Submitted" }
    ]
  },
  {
    id: 4,
    name: "Hemp Canvas",
    category: "Natural Fibers",
    producer: "GreenWeave Ltd",
    status: "Draft",
    updatedAt: "2025-01-04",
    declaredBy: "GreenWeave Ltd",
    evidenceCount: 0,
    versions: [
      { version: "v1", date: "2025-01-04", status: "Draft" }
    ]
  },
  {
    id: 5,
    name: "Tencel Lyocell Fabric",
    category: "Regenerated Fibers",
    producer: "SustainWeave",
    status: "Published",
    updatedAt: "2024-12-28",
    declaredBy: "SustainWeave",
    evidenceCount: 4,
    versions: [
      { version: "v1", date: "2024-12-01", status: "Draft" },
      { version: "v2", date: "2024-12-28", status: "Published" }
    ]
  },
  {
    id: 6,
    name: "Linen Blend Material",
    category: "Natural Fibers",
    producer: "NatureFiber Inc",
    status: "Published",
    updatedAt: "2024-12-20",
    declaredBy: "NatureFiber Inc",
    evidenceCount: 2,
    versions: [
      { version: "v1", date: "2024-12-20", status: "Published" }
    ]
  }
];
