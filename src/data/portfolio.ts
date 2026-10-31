export type Project = {
  id: string
  number: string
  title: string
  category: 'Applied ML' | 'Software'
  organization: string
  role: string
  period: string
  ongoing: boolean
  summary: string
  contribution: string
  scope?: string
  technologies: string[]
  codeUrl?: string
  details: { label: string; text: string }[]
}

export const profile = {
  name: 'Chuanling Yu',
  email: 'chuanyuling@gmail.com',
  github: 'https://github.com/chuanlingyu',
  linkedin: 'https://www.linkedin.com/in/chuanling-yu',
  resume: '/Chuanling%20Yu%20Resume.pdf',
}

// Factual sources and accuracy decisions are documented in CONTENT_SOURCES.md.
export const projects: Project[] = [
  {
    id: 'grade-predictor', number: '01', title: 'Grade Predictor', category: 'Applied ML',
    organization: 'ACM SIGAIDA', role: 'Team Lead', period: 'Feb – May 2026', ongoing: false,
    summary: 'An ML web app for estimating performance in planned UIUC courses from historical course data and student information.',
    contribution: 'I led a four-person team and worked on data preparation, feature engineering, model training and evaluation, and integrating predictions into the web app.',
    technologies: ['Python', 'pandas', 'scikit-learn'],
    codeUrl: 'https://github.com/chuanlingyu/grade-predictor',
    details: [
      { label: 'Methods', text: 'I used Python and pandas for GPA conversion, instructor aggregation, outlier filtering, and categorical encoding, then trained and evaluated Random Forest and Gradient Boosting regressors with scikit-learn.' },
      { label: 'Student predictions', text: 'The team also framed student predictions relative to a student’s usual performance baseline.' },
    ],
  },
  {
    id: 'city-skyline', number: '02', title: 'City Skyline', category: 'Software',
    organization: 'UIUC team project', role: 'Team Member', period: 'Sep 2026 – present', ongoing: true,
    summary: 'A road-network design prototype using graph and GeoJSON representations of intersections and road segments.',
    contribution: 'I’m working on FastAPI endpoint design for road-network nodes and edges, response schemas, and the organization of routers and services.',
    scope: 'The map currently uses bundled JSON. Frontend/API integration, integrated traffic simulation, and optimization remain pending. API runtime testing is still pending.',
    technologies: ['React', 'TypeScript', 'FastAPI'],
    details: [
      { label: 'The team’s direction', text: 'An interactive traffic-network design tool involving map data, graph representations, a React/Vite frontend, and a FastAPI backend.' },
      {
        label: 'My current work',
        text: 'My work includes graph and GeoJSON representations of road intersections and segments. The repository contains node and edge API implementations, while the map currently loads bundled JSON. Frontend/API integration and runtime verification remain pending.'
      },
      { label: 'Current team status', text: 'Map visualization currently uses bundled JSON. Frontend/API integration, integrated traffic simulation, and optimization remain pending.' },
    ],
  },
  {
    id: 'low-vision-navigation', number: '03', title: 'Low-Vision Navigation', category: 'Applied ML',
    organization: 'ACM SIGAIDA', role: 'Perception Team Member', period: 'Sep 2026 – present', ongoing: true,
    summary: 'A C++ inference prototype for a team project exploring low-vision navigation.',
    contribution: 'I configured a CMake-based C++ project with ONNX Runtime and developed a prototype for session setup, tensor preparation, inference, and output inspection.',
    scope: 'Inference prototype only. Obstacle navigation, a complete perception pipeline, and production integration have not yet been verified.',
    technologies: ['C++', 'CMake', 'ONNX Runtime'],
    details: [
      { label: 'The team’s goal', text: 'Help people with low vision navigate their surroundings, including obstacles.' },
      { label: 'My demonstrated work', text: 'A C++ machine-learning inference prototype that initializes model sessions, prepares input tensors, runs inference calls, and inspects output tensors.' },
      { label: 'Current scope', text: 'Working obstacle navigation, a complete perception pipeline, and production integration have not been verified. My broader computer-vision and OpenCV experience is still developing.' },
    ],
  },
  {
    id: 'digital-diary', number: '04', title: 'Digital Diary', category: 'Software',
    organization: 'ACM SIGCHI', role: 'Team Member', period: 'Oct 2025 – May 2026', ongoing: false,
    summary: 'Social and privacy controls for a team journaling application.',
    contribution: 'I contributed friend management, blocking, and authorization checks for private, friends-only, and public journal entries.',
    scope: 'My work focused on social relationships and entry visibility within the larger AI-enhanced journaling application.',
    technologies: ['Privacy', 'Authorization', 'HCI'],
    details: [
      { label: 'The team’s project', text: 'An AI-enhanced journaling application developed through ACM SIGCHI.' },
      { label: 'My contribution', text: 'Social relationships and privacy functionality: adding and removing friends, blocking users, managing entry visibility, and checking authorization. My work was part of the larger application; I did not implement its full AI system.' },
    ],
  },
  {
    id: 'plantroute', number: '05', title: 'PlantRoute', category: 'Software',
    organization: 'HackIllinois', role: 'Team Member', period: 'Feb 2026', ongoing: false,
    summary: 'Recommendations and carbon-impact displays for a sustainable travel-planning hackathon prototype.',
    contribution: 'I contributed personalized activity recommendations, attraction ranking based on traveler preferences, and carbon-impact displays during hackathon prototyping.',
    scope: 'A team hackathon prototype. I used AI coding tools extensively for implementation and debugging; I did not own the full itinerary-generation or AI system.',
    technologies: ['Recommendations', 'AI-assisted prototyping'],
    details: [
      { label: 'The team’s project', text: 'An AI-enhanced sustainable travel planner generating multi-day itineraries and comparing travel options using estimated environmental impact.' },
      { label: 'My contribution', text: 'Recommendation functionality, preference-based attraction ranking, and carbon-impact displays. I used AI coding tools extensively for rapid implementation and debugging; I did not own the entire itinerary-generation or AI system.' },
    ],
  },
]

export const interests = [
  { number: '01', title: 'Reliable & useful AI', text: 'Applied ML, AI agents, and the role of formal methods in building more reliable systems.' },
  { number: '02', title: 'Software that connects', text: 'Software systems and the engineering work that turns models and data into useful applications.' },
  { number: '03', title: 'Computing for people', text: 'Human–computer interaction, computer vision, and technology shaped by the people using it.' },
]
