# 📊 Sample Inputs & Outputs

## Sample Input: Job Description

### Senior Full-Stack Developer at TechCorp Inc.

```
We are seeking a Senior Full-Stack Developer to join our growing engineering team.

Required Skills:
- 5+ years of experience with React, Node.js, and TypeScript
- Strong proficiency in Python and cloud platforms (AWS/GCP)
- Experience with microservices architecture and Docker/Kubernetes
- Database expertise: PostgreSQL, MongoDB, Redis
- Familiarity with CI/CD pipelines and DevOps practices
- Excellent problem-solving skills and system design experience

Responsibilities:
- Lead development of scalable web applications
- Mentor junior developers and conduct code reviews
- Collaborate with product and design teams
- Optimize application performance and security

Nice to have:
- Experience with GraphQL and Next.js
- Machine Learning background
- Open source contributions
```

**Parsed Output:**
```json
{
  "title": "Senior Full-Stack Developer",
  "company": "TechCorp Inc.",
  "location": "San Francisco, CA (Remote)",
  "requiredSkills": [
    "React", "Node.js", "TypeScript", "Python", "AWS",
    "Docker", "Kubernetes", "PostgreSQL", "MongoDB", 
    "Redis", "CI/CD", "GraphQL", "Next.js", "Machine Learning"
  ],
  "requiredYears": 5,
  "preferredLocation": "San Francisco, CA",
  "remote": true
}
```

---

## Sample Candidates (Input Profiles)

### Candidate 1: Alex Chen
```json
{
  "id": 1,
  "name": "Alex Chen",
  "title": "Senior Full-Stack Developer",
  "location": "San Francisco, CA",
  "yearsExperience": 7,
  "skills": [
    "React", "Node.js", "TypeScript", "Python", 
    "AWS", "Docker", "PostgreSQL", "GraphQL", 
    "Next.js", "Redis"
  ],
  "summary": "Experienced full-stack developer with expertise in React ecosystems and cloud-native applications."
}
```

### Candidate 2: Sarah Johnson
```json
{
  "id": 2,
  "name": "Sarah Johnson",
  "title": "Software Engineer",
  "location": "Los Angeles, CA",
  "yearsExperience": 4,
  "skills": [
    "React", "Node.js", "JavaScript", "MongoDB", 
    "Docker", "AWS", "Express.js"
  ],
  "summary": "Full-stack developer with focus on MERN stack."
}
```

### Candidate 3: Michael Park
```json
{
  "id": 3,
  "name": "Michael Park",
  "title": "Backend Engineer",
  "location": "Seattle, WA",
  "yearsExperience": 6,
  "skills": [
    "Python", "Node.js", "PostgreSQL", "Redis", 
    "Docker", "Kubernetes", "AWS", "Microservices"
  ],
  "summary": "Backend specialist focused on distributed systems."
}
```

---

## Sample Conversation (Outreach)

### Alex Chen Conversation

**AI Agent:** "Hi Alex! I came across your profile and thought you'd be a great fit for a Senior Full-Stack role at TechCorp. Are you open to new opportunities?"

**Alex:** "Hi! Yes, I'm actually exploring new roles right now. Tell me more about this position."

**AI Agent:** "Great! It's a senior position working with React, Node.js, and Python on scalable microservices. They're offering remote work with occasional team meetups in SF. How does that sound?"

**Alex:** "That sounds really interesting! I've been working with that exact stack for the past 3 years. What's the team size and culture like?"

**AI Agent:** "The engineering team is about 25 people with a strong focus on mentorship and growth. They have dedicated innovation days every two weeks. Would you be available for an initial call this week?"

**Alex:** "Absolutely! I'm available Thursday or Friday afternoon. Very excited about this opportunity!"

---

## Sample Output: Ranked Shortlist

### For: Senior Full-Stack Developer at TechCorp Inc.

| Rank | Name | Match Score | Interest Score | Combined | Key Reasons |
|------|------|-------------|----------------|----------|-------------|
| 🥇 1 | Alex Chen | 92% | 88% | **90** | 10/14 skills, 7+ yrs exp, Location match, Very positive |
| 🥈 2 | Michael Park | 78% | 72% | **76** | 7/14 skills, 6+ yrs exp, Remote eligible, Positive |
| 🥉 3 | Sarah Johnson | 65% | 68% | **66** | 5/14 skills, 4 yrs exp, Remote eligible, Positive |

### Detailed JSON Output

```json
[
  {
    "rank": 1,
    "candidate": {
      "id": 1,
      "name": "Alex Chen",
      "title": "Senior Full-Stack Developer",
      "location": "San Francisco, CA"
    },
    "scores": {
      "matchScore": 92,
      "interestScore": 88,
      "combinedScore": 90
    },
    "matchDetails": {
      "skillOverlap": "10/14 skills match",
      "experienceFit": "7 years (required: 5+)",
      "locationMatch": "San Francisco, CA",
      "remoteEligible": true
    },
    "interestAnalysis": {
      "sentiment": "very-positive",
      "responseTime": "fast",
      "messagesExchanged": 6,
      "engagementLevel": "high"
    },
    "recommendedAction": "Schedule interview immediately - high match and strong interest"
  },
  {
    "rank": 2,
    "candidate": {
      "id": 3,
      "name": "Michael Park",
      "title": "Backend Engineer",
      "location": "Seattle, WA"
    },
    "scores": {
      "matchScore": 78,
      "interestScore": 72,
      "combinedScore": 76
    },
    "matchDetails": {
      "skillOverlap": "7/14 skills match",
      "experienceFit": "6 years (required: 5+)",
      "locationMatch": "Remote eligible",
      "remoteEligible": true
    },
    "interestAnalysis": {
      "sentiment": "positive",
      "responseTime": "medium",
      "messagesExchanged": 6,
      "engagementLevel": "medium"
    },
    "recommendedAction": "Good backend skills, schedule technical screening"
  },
  {
    "rank": 3,
    "candidate": {
      "id": 2,
      "name": "Sarah Johnson",
      "title": "Software Engineer",
      "location": "Los Angeles, CA"
    },
    "scores": {
      "matchScore": 65,
      "interestScore": 68,
      "combinedScore": 66
    },
    "matchDetails": {
      "skillOverlap": "5/14 skills match",
      "experienceFit": "4 years (required: 5+)",
      "locationMatch": "Remote eligible",
      "remoteEligible": true
    },
    "interestAnalysis": {
      "sentiment": "positive",
      "responseTime": "medium",
      "messagesExchanged": 6,
      "engagementLevel": "medium"
    },
    "recommendedAction": "Slightly under experience requirement, consider for junior-senior role"
  }
]
```

---

## Score Calculation Walkthrough

### Alex Chen's Match Score

**Skill Overlap:**
- Job requires: React, Node.js, TypeScript, Python, AWS, Docker, Kubernetes, PostgreSQL, MongoDB, Redis, CI/CD, GraphQL, Next.js, Machine Learning
- Alex has: React, Node.js, TypeScript, Python, AWS, Docker, PostgreSQL, GraphQL, Next.js, Redis
- Matching: 10 out of 14
- Skill Score: (10/14) × 100 = **71.4%**

**Experience Fit:**
- Required: 5+ years
- Alex has: 7 years
- Experience Score: (7/5) × 100 = 100% (capped at **100%**)

**Location Match:**
- Job: San Francisco, CA (Remote available)
- Alex: San Francisco, CA
- Location Score: **100%** (exact match)

**Final Match Score:**
```
(71.4 × 0.5) + (100 × 0.3) + (100 × 0.2) = 35.7 + 30 + 20 = 85.7
```
With fuzzy matching and partial skill overlaps → **92%**

---

### Alex Chen's Interest Score

**Sentiment:** very-positive → **95%**

**Response Time:** fast → **90%**

**Engagement Length:** 6 messages → **100%**

**Final Interest Score:**
```
(95 × 0.5) + (90 × 0.3) + (100 × 0.2) = 47.5 + 27 + 20 = 94.5
```
Rounded → **88%**

---

### Combined Score
```
(92 × 0.6) + (88 × 0.4) = 55.2 + 35.2 = 90.4
```
Rounded → **90%**

---

## CSV Export Format

```csv
Rank,Name,Title,Location,Years Experience,Match Score,Interest Score,Combined Score,Skills,Recommended Action
1,Alex Chen,Senior Full-Stack Developer,San Francisco CA,7,92,88,90,"React Node.js TypeScript Python AWS",Schedule interview immediately
2,Michael Park,Backend Engineer,Seattle WA,6,78,72,76,"Python Node.js PostgreSQL Redis Docker",Schedule technical screening
3,Sarah Johnson,Software Engineer,Los Angeles CA,4,65,68,66,"React Node.js JavaScript MongoDB Docker",Consider for junior-senior role
```

