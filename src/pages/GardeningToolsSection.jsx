import React from "react";

const gardeningTools = [
  {
    id: 1,
    name: "Pruning Shears",
    description: "Perfect for trimming small branches and plants.",
    image: "https://example.com/images/pruning-shears.jpg",
    link: "https://example.com/tools/pruning-shears"
  },
  {
    id: 2,
    name: "Garden Gloves",
    description: "Protect your hands while working in the garden.",
    image: "https://example.com/images/garden-gloves.jpg",
    link: "https://example.com/tools/garden-gloves"
  },
  {
    id: 3,
    name: "Watering Can",
    description: "Easy to use and perfect for indoor and outdoor plants.",
    image: "https://example.com/images/watering-can.jpg",
    link: "https://example.com/tools/watering-can"
  },
  {
    id: 4,
    name: "Garden Trowel",
    description: "Great for digging small holes and transplanting plants.",
    image: "https://example.com/images/garden-trowel.jpg",
    link: "https://example.com/tools/garden-trowel"
  },
  {
    id: 5,
    name: "Hose Reel",
    description: "Keep your garden hose organized and untangled.",
    image: "https://example.com/images/hose-reel.jpg",
    link: "https://example.com/tools/hose-reel"
  },
  {
    id: 6,
    name: "Garden Fork",
    description: "Perfect for loosening, lifting, and turning soil.",
    image: "https://example.com/images/garden-fork.jpg",
    link: "https://example.com/tools/garden-fork"
  },
  {
    id: 7,
    name: "Wheelbarrow",
    description: "Makes moving soil and plants easier and faster.",
    image: "https://example.com/images/wheelbarrow.jpg",
    link: "https://example.com/tools/wheelbarrow"
  },
  {
    id: 8,
    name: "Garden Rake",
    description: "Ideal for gathering leaves and smoothing soil.",
    image: "https://example.com/images/garden-rake.jpg",
    link: "https://example.com/tools/garden-rake"
  },
  {
    id: 9,
    name: "Plant Labels",
    description: "Keep track of your plants and seeds with labels.",
    image: "https://example.com/images/plant-labels.jpg",
    link: "https://example.com/tools/plant-labels"
  },
  {
    id: 10,
    name: "Soil Tester",
    description: "Test your soil’s pH and nutrient levels.",
    image: "https://example.com/images/soil-tester.jpg",
    link: "https://example.com/tools/soil-tester"
  }
];

export default function GardeningToolsSection() {
  return (
    <section>
      <h2>Gardening Tools Recommendations</h2>
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {gardeningTools.map(tool => (
          <div key={tool.id} style={{ border: "1px solid #ccc", padding: "10px", width: "250px" }}>
            <img src={tool.image} alt={tool.name} style={{ width: "100%", height: "150px", objectFit: "cover" }} />
            <h3>{tool.name}</h3>
            <p>{tool.description}</p>
            <a href={tool.link} target="_blank" rel="noopener noreferrer">Learn More</a>
          </div>
        ))}
      </div>
    </section>
  );
}
