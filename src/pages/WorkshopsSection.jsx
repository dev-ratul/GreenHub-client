import React from "react";

const workshops = [
  {
    id: 1,
    title: "Organic Gardening Basics",
    date: "2025-06-10",
    location: "Community Garden Center",
    description: "Learn how to start your own organic garden at home.",
    registerLink: "https://example.com/events/organic-gardening"
  },
  {
    id: 2,
    title: "Indoor Plants Care",
    date: "2025-06-25",
    location: "Greenhouse Hall",
    description: "Tips and tricks to keep your indoor plants healthy.",
    registerLink: "https://example.com/events/indoor-plants"
  },
  {
    id: 3,
    title: "Composting Workshop",
    date: "2025-07-05",
    location: "Eco Park",
    description: "Learn how to compost kitchen waste efficiently.",
    registerLink: "https://example.com/events/composting"
  },
  {
    id: 4,
    title: "Herb Gardening",
    date: "2025-07-15",
    location: "Botanical Garden",
    description: "Grow your own herbs at home easily.",
    registerLink: "https://example.com/events/herb-gardening"
  },
  {
    id: 5,
    title: "Seasonal Planting Tips",
    date: "2025-08-01",
    location: "Community Center",
    description: "Best practices for seasonal planting and care.",
    registerLink: "https://example.com/events/seasonal-planting"
  },
  {
    id: 6,
    title: "Garden Pest Management",
    date: "2025-08-15",
    location: "Agri Hall",
    description: "Eco-friendly ways to protect your garden from pests.",
    registerLink: "https://example.com/events/pest-management"
  },
  {
    id: 7,
    title: "Flower Arrangement",
    date: "2025-09-05",
    location: "Art Center",
    description: "Learn to create beautiful flower arrangements.",
    registerLink: "https://example.com/events/flower-arrangement"
  },
  {
    id: 8,
    title: "Vegetable Gardening",
    date: "2025-09-20",
    location: "Urban Garden",
    description: "Grow fresh vegetables even in small spaces.",
    registerLink: "https://example.com/events/vegetable-gardening"
  },
  {
    id: 9,
    title: "Gardening for Kids",
    date: "2025-10-01",
    location: "Kids’ Community Park",
    description: "Fun gardening activities for children.",
    registerLink: "https://example.com/events/gardening-for-kids"
  },
  {
    id: 10,
    title: "Advanced Pruning Techniques",
    date: "2025-10-15",
    location: "Garden Experts Hub",
    description: "Master pruning to boost plant growth and health.",
    registerLink: "https://example.com/events/pruning-techniques"
  }
];

export default function WorkshopsSection() {
  return (
    <section>
      <h2>Upcoming Gardening Workshops</h2>
      <ul>
        {workshops.map(workshop => (
          <li key={workshop.id} style={{ marginBottom: "15px" }}>
            <h3>{workshop.title}</h3>
            <p><strong>Date:</strong> {workshop.date}</p>
            <p><strong>Location:</strong> {workshop.location}</p>
            <p>{workshop.description}</p>
            <a href={workshop.registerLink} target="_blank" rel="noopener noreferrer">Register Now</a>
          </li>
        ))}
      </ul>
    </section>
  );
}
