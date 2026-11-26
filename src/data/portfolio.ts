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
  resume: '/Chuanling%20Yu%27s%20Resume.pdf',
}

// Factual sources and accuracy decisions are documented in CONTENT_SOURCES.md.
export const projects: Project[] = [
  {
    id: 'city-skyline', number: '01', title: 'City Skyline', category: 'Software',
    organization: 'UIUC team project', role: 'Team Member', period: 'Sep 2026 – present', ongoing: true,
    summary: 'A map-based prototype for road-network design and traffic simulation.',
    contribution: 'I built FastAPI endpoints and typed React actions that add or remove directed roads, reload the road graph, and rerun the team’s traffic simulation after successful edits. I connected the map to backend data for intersections and road segments, then added Leaflet direction arrows and display-only offsets to separate overlapping roads without changing coordinates or graph connections.',
    scope: 'Map controls for adding and removing roads are still pending.',
    technologies: ['React', 'TypeScript', 'FastAPI', 'Leaflet'],
    details: [
      { label: 'Directed road edits', text: 'The removal endpoint uses the start node, end node, and edge key to identify a single directed road segment.' },
      { label: 'Overlapping roads', text: 'The map applies offsets to roads whose paths share the same coordinates in reverse order.' },
    ],
  },
  {
    id: 'low-vision-navigation', number: '02', title: 'Low-Vision Navigation', category: 'Applied ML',
    organization: 'ACM SIGAIDA', role: 'Perception Team Member', period: 'Sep 2026 – present', ongoing: true,
    summary: 'A Windows object-detection prototype for a team project exploring low-vision navigation.',
    contribution: 'I integrated YOLOE into a C++/OpenCV detector with ONNX Runtime and checked bounding boxes, classes, and confidence scores against Python inference on Windows. I built a webcam demo with live boxes, labels, and scores, separated the reusable perception library from desktop camera and window code, and adapted detections to the app’s existing result interface.',
    scope: 'iOS integration and obstacle navigation remain unverified.',
    technologies: ['C++', 'OpenCV', 'ONNX Runtime', 'CMake'],
    details: [
      { label: 'Windows verification', text: 'The C++ and Python comparison used test images in landscape and portrait orientations.' },
      { label: 'App result adapter', text: 'The adapter maps detections to the app’s result type and reports distance as unknown.' },
    ],
  },
  {
    id: 'grade-predictor', number: '03', title: 'Grade Predictor', category: 'Applied ML',
    organization: 'ACM SIGAIDA', role: 'Team Lead', period: 'Feb – May 2026', ongoing: false,
    summary: 'An ML web app for estimating performance in planned UIUC courses from historical course data and student information.',
    contribution: 'I led a four-person team, built GPA and instructor features in pandas, trained a Random Forest with scikit-learn, and helped integrate personalized course estimates into the web app.',
    scope: 'The earlier evaluation used instructor averages calculated before the train/test split, allowing information from the test set to affect training.',
    technologies: ['Python', 'pandas', 'scikit-learn'],
    codeUrl: 'https://github.com/chuanlingyu/grade-predictor',
    details: [
      { label: 'Methods', text: 'I used Python and pandas for GPA conversion, instructor aggregation, outlier filtering, and categorical encoding. The team explored Random Forest and Gradient Boosting regressors.' },
      { label: 'Student predictions', text: 'The team also framed student predictions relative to a student’s usual performance baseline.' },
    ],
  },
  {
    id: 'digital-diary', number: '04', title: 'Digital Diary', category: 'Software',
    organization: 'ACM SIGCHI', role: 'Team Member', period: 'Oct 2025 – May 2026', ongoing: false,
    summary: 'Social and privacy controls for a team journaling application.',
    contribution: 'I contributed friend management, blocking, and server-side authorization checks for private, friends-only, and public journal entries.',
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
