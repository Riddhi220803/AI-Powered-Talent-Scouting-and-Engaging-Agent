# 🏗️ Architecture & Scoring Logic

## System Overview

The AI-Powered Talent Scouting & Engagement Agent is a multi-stage pipeline that automates the recruitment workflow from job description ingestion to actionable candidate shortlists.

```
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────┐
│   Job Desc      │────▶│   AI Parser      │────▶│  Requirements   │
│   Input         │     │   (NLP Engine)   │     │  Extraction     │
└─────────────────┘     └──────────────────┘     └─────────────────┘
                                                          │
                                                          ▼
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────┐
│  Ranked         │◀────│  Combined        │◀────│  Matching       │
│  Shortlist      │     │  Scoring         │     │  Engine         │
└─────────────────┘     └──────────────────┘     └─────────────────┘
       ▲                                                 │
       │                                                 ▼
       │                                        ┌─────────────────┐
       │                                        │  Candidate      │
       │                                        │  Database       │
       │                                        └─────────────────┘
       │
       │                     ┌──────────────────┐
       │                     │  Outreach Agent  │
       │                     │  (Conversational)│
       │                     └──────────────────┘
       │                              │
       │                              ▼
       │                     ┌──────────────────┐
       └─────────────────────│  Interest        │
                             │  Scoring         │
                             └──────────────────┘
```

---

## Component Architecture

### 1. JD Input & Parser

**Input:** Raw job description text (plaintext, PDF, DOCX)

**Processing:**
- Text preprocessing (tokenization, normalization)
- Named Entity Recognition (NER) for:
  - Skills and technologies
  - Experience requirements (years)
  - Location and remote preferences
  - Education requirements
- Keyword extraction using TF-IDF
- Semantic understanding via transformer embeddings

**Output:** Structured JD object
```json
{
  "title": "Senior Full-Stack Developer",
  "company": "TechCorp Inc.",
  "requiredSkills": ["React", "Node.js", "TypeScript", "Python"],
  "requiredYears": 5,
  "preferredLocation": "San Francisco, CA",
  "remote": true,
  "responsibilities": [...],
  "niceToHave": ["GraphQL", "Next.js"]
}
```

---

### 2. Candidate Database

**Storage:**
- PostgreSQL for structured candidate data
- Vector database (Pinecone/Weaviate) for semantic search
- Elasticsearch for full-text search

**Candidate Profile Schema:**
```json
{
  "id": 1,
  "name": "Alex Chen",
  "title": "Senior Full-Stack Developer",
  "location": "San Francisco, CA",
  "yearsExperience": 7,
  "skills": ["React", "Node.js", "TypeScript", "Python", "AWS"],
  "summary": "Experienced developer...",
  "vectorEmbedding": [...],
  "availability": "open",
  "pastConversations": [...]
}
```

---

### 3. Matching Engine

**Algorithm:** Multi-dimensional weighted scoring

```python
def calculate_match_score(candidate, job_description):
    # Skill Overlap (50% weight)
    candidate_skills = set(s.lower() for s in candidate.skills)
    job_skills = set(s.lower() for s in job_description.requiredSkills)
    
    matching_skills = candidate_skills.intersection(job_skills)
    skill_score = (len(matching_skills) / len(job_skills)) * 100
    
    # Experience Fit (30% weight)
    experience_score = min(
        (candidate.yearsExperience / job_description.requiredYears) * 100,
        100
    )
    
    # Location Compatibility (20% weight)
    if candidate.location.contains(job_description.preferredLocation):
        location_score = 100
    elif job_description.remote:
        location_score = 80
    else:
        location_score = 30
    
    # Weighted combination
    match_score = (
        skill_score * 0.5 +
        experience_score * 0.3 +
        location_score * 0.2
    )
    
    return min(round(match_score), 100)
```

**Explainability:** Each match includes reason badges:
- "7/10 skills match"
- "7+ years experience"
- "Location match" or "Remote eligible"

---

### 4. Outreach Agent

**Architecture:** Conversational AI powered by GPT-4 / Claude

**Features:**
- Personalized message generation based on candidate profile
- Multi-turn conversation handling
- Context-aware responses
- Tone adaptation (professional, friendly, technical)

**Conversation Flow:**
1. Initial outreach with role highlights
2. Answer candidate questions about company/role
3. Assess interest level through engagement
4. Schedule next steps if interested

---

### 5. Interest Scoring

**Dimensions:**

| Factor | Weight | Measurement |
|--------|--------|-------------|
| Sentiment | 50% | Positive/Neutral/Negative classification |
| Response Time | 30% | Fast (<1hr) / Medium (1-24hr) / Slow (>24hr) |
| Engagement Length | 20% | Number of messages exchanged |

```python
def calculate_interest_score(candidate):
    sentiment_scores = {
        "very-positive": 95,
        "positive": 75,
        "neutral": 50,
        "negative": 25
    }
    
    response_time_scores = {
        "fast": 90,
        "medium": 70,
        "slow": 50
    }
    
    sentiment_score = sentiment_scores.get(candidate.sentiment, 50)
    response_score = response_time_scores.get(candidate.responseTime, 50)
    engagement_score = min(
        (len(candidate.conversations) / 6) * 100,
        100
    )
    
    interest_score = (
        sentiment_score * 0.5 +
        response_score * 0.3 +
        engagement_score * 0.2
    )
    
    return round(interest_score)
```

---

### 6. Combined Ranking

**Formula:**
```
Combined Score = (Match Score × 0.6) + (Interest Score × 0.4)
```

**Rationale:**
- Match Score weighted higher (60%) because skills and experience are hard requirements
- Interest Score (40%) ensures recruiter prioritizes candidates likely to accept offers
- This prevents wasted time on highly-qualified but uninterested candidates

**Ranking Output:**
```json
{
  "rank": 1,
  "candidateId": 1,
  "name": "Alex Chen",
  "matchScore": 92,
  "interestScore": 88,
  "combinedScore": 90,
  "matchReasons": ["9/14 skills match", "7+ years experience", "Location match"],
  "interestAnalysis": {
    "sentiment": "very-positive",
    "responseTime": "fast",
    "messagesExchanged": 6
  }
}
```

---

## Data Flow

```
1. Recruiter inputs JD
   ↓
2. AI Parser extracts structured requirements
   ↓
3. Matching Engine queries candidate database
   ↓
4. Candidates scored and ranked by Match Score
   ↓
5. Top N candidates sent to Outreach Agent
   ↓
6. Conversational AI engages each candidate
   ↓
7. Interest Scoring evaluates responses
   ↓
8. Combined Score calculated for each candidate
   ↓
9. Final ranked shortlist presented to recruiter
   ↓
10. Recruiter takes action (schedule interview, send offer, etc.)
```

---

## Technology Stack

| Component | Technology |
|-----------|-----------|
| Frontend | React 18, Vite, Tailwind CSS |
| Animations | Framer Motion, Canvas API |
| Charts | Recharts |
| Backend (Conceptual) | Node.js, FastAPI |
| AI/ML | OpenAI GPT-4, Hugging Face Transformers |
| Database | PostgreSQL, Pinecone (vector DB) |
| Search | Elasticsearch |
| Infrastructure | AWS/GCP, Docker, Kubernetes |

---

## Scaling Considerations

1. **Horizontal Scaling:** Matching engine can be parallelized across candidate shards
2. **Caching:** Frequently queried candidate profiles cached in Redis
3. **Async Processing:** Outreach conversations handled via message queues (RabbitMQ/SQS)
4. **Vector Search:** Approximate nearest neighbor (ANN) for sub-100ms similarity search
5. **Rate Limiting:** API rate limits on outreach to prevent spam

