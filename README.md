# 🤖 AI-Powered Talent Scouting & Engagement Agent

An intelligent recruitment automation platform that transforms job descriptions into ranked, engagement-scored candidate shortlists using AI-driven parsing, matching, and conversational outreach simulation.

![React](https://img.shields.io/badge/React-18.2-blue)
![Vite](https://img.shields.io/badge/Vite-5.0-purple)
![Framer Motion](https://img.shields.io/badge/Animations-Framer_Motion-pink)

---

## 🎥 Demo Video

[Link to 3-5 minute demo video walking through a realistic use case]

---

## ✨ Features

### 1. Smart JD Parsing
- Upload or paste job descriptions
- AI extracts structured requirements: skills, experience, location, remote eligibility
- Visual skill tag extraction with animated parsing visualization

### 2. Intelligent Candidate Discovery
- AI matches candidates against parsed JD requirements
- **Explainable matching** with reason badges (skills match, experience fit, location alignment)
- Animated progress bars showing match percentages
- Search and filter by score thresholds

### 3. Conversational Outreach Simulation
- Simulated AI-candidate chat interface with typing animations
- Multi-turn conversation flow showing engagement
- Real-time **Interest Score** calculation based on:
  - Sentiment analysis (very-positive → negative)
  - Response speed (fast → slow)
  - Conversation depth (message count)

### 4. Ranked Shortlist with Dual Scoring
- **Match Score** (0-100): Skills, Experience, Location
- **Interest Score** (0-100): Sentiment, Response Time, Engagement
- **Combined Score**: Weighted formula `(Match × 0.6) + (Interest × 0.4)`
- Interactive bar chart comparing scores across top candidates
- CSV export for recruiter action

### 5. Architecture Documentation
- Interactive system architecture diagram
- Detailed scoring logic and algorithms
- Technology stack overview

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd ai-talent-scouting-agent

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

Static files will be generated in the `dist/` directory.

---

## 📁 Project Structure

```
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   │   ├── Header.jsx              # Animated navigation
│   │   ├── HeroSection.jsx         # Landing page
│   │   ├── JDParser.jsx            # Job description parsing
│   │   ├── CandidateDiscovery.jsx  # Matching & explainability
│   │   ├── OutreachSimulator.jsx   # Conversational outreach
│   │   ├── RankedShortlist.jsx     # Dual-scored rankings
│   │   ├── ArchitectureDiagram.jsx # System architecture
│   │   └── NetworkBackground.jsx   # Animated particle background
│   ├── data/
│   │   └── sampleData.js           # Sample JDs, candidates, scoring logic
│   ├── App.jsx          # Main app with routing
│   ├── main.jsx         # React entry point
│   └── index.css        # Global styles & animations
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 🏗️ Architecture

See [ARCHITECTURE.md](./ARCHITECTURE.md) for detailed system design, scoring algorithms, and data flow.

### High-Level Flow
```
Job Description → AI Parser → Structured Requirements
                                    ↓
Candidate Database ← Vector Search ← Matching Engine
                                    ↓
              Conversational AI Outreach Agent
                                    ↓
              Interest Scoring (Sentiment + Speed)
                                    ↓
              Combined Ranking (Match × 0.6 + Interest × 0.4)
                                    ↓
                   Recruiter Action Dashboard
```

---

## 📊 Scoring Logic

### Match Score (0-100)
```
Match Score = (Skill Overlap × 0.5) + (Experience Fit × 0.3) + (Location Match × 0.2)
```

### Interest Score (0-100)
```
Interest Score = (Sentiment × 0.5) + (Response Time × 0.3) + (Engagement Length × 0.2)
```

### Combined Score
```
Combined Score = (Match Score × 0.6) + (Interest Score × 0.4)
```

---

## 🎨 Design & Animations

- **Dark gradient theme** with purple/cyan/indigo accents
- **Framer Motion** page transitions, hover effects, and stagger animations
- **Canvas particle network** background with connecting lines
- **Typing indicator** animations in chat simulation
- **Circular progress bars** and animated score fills
- **Glass morphism** card design throughout

---

## 📝 Sample Inputs & Outputs

See [SAMPLES.md](./SAMPLES.md) for example job descriptions, candidate profiles, and output shortlists.

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, React Router |
| Styling | Tailwind CSS (via custom CSS), Glass Morphism |
| Animations | Framer Motion, Canvas API |
| Charts | Recharts |
| Icons | Lucide React |

---

## 📦 Dependencies

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.20.0",
  "framer-motion": "^10.16.4",
  "lucide-react": "^0.294.0",
  "recharts": "^2.10.3"
}
```

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

MIT License - feel free to use for personal or commercial projects.

---

## 🙏 Acknowledgments

- Built for the AI-Powered Talent Scouting challenge
- Sample candidate data is fictional for demonstration purposes

