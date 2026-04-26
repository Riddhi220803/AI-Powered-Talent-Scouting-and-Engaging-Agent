export const sampleJobDescriptions = [
  {
    id: 1,
    title: "Senior Full-Stack Developer",
    company: "TechCorp Inc.",
    location: "San Francisco, CA (Remote)",
    description: `We are seeking a Senior Full-Stack Developer to join our growing engineering team. 
    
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
- Open source contributions`,
    extractedSkills: ["React", "Node.js", "TypeScript", "Python", "AWS", "Docker", "Kubernetes", "PostgreSQL", "MongoDB", "Redis", "CI/CD", "GraphQL", "Next.js", "Machine Learning"],
    requiredYears: 5,
    preferredLocation: "San Francisco, CA",
    remote: true
  },
  {
    id: 2,
    title: "Data Scientist - ML Engineering",
    company: "AI Innovations",
    location: "New York, NY",
    description: `Looking for a Data Scientist with strong ML Engineering skills to build intelligent systems.

Required Skills:
- 3+ years of experience in Machine Learning and Deep Learning
- Proficiency in Python, TensorFlow/PyTorch, and scikit-learn
- Experience with NLP and Computer Vision
- Strong statistical analysis and data visualization skills
- SQL and NoSQL database experience
- MLOps and model deployment experience

Responsibilities:
- Build and deploy ML models to production
- Design experiments and A/B tests
- Work with large-scale datasets
- Collaborate with engineering teams for model integration

Nice to have:
- PhD in Computer Science or related field
- Published research papers
- Experience with LLMs and Generative AI`,
    extractedSkills: ["Machine Learning", "Deep Learning", "Python", "TensorFlow", "PyTorch", "NLP", "Computer Vision", "SQL", "MLOps", "LLMs", "Generative AI"],
    requiredYears: 3,
    preferredLocation: "New York, NY",
    remote: false
  },
  {
    id: 3,
    title: "DevOps Engineer",
    company: "CloudScale Systems",
    location: "Austin, TX (Hybrid)",
    description: `Seeking a DevOps Engineer to build and maintain our cloud infrastructure.

Required Skills:
- 4+ years of experience with AWS, Azure, or GCP
- Strong Linux administration skills
- Experience with Terraform, Ansible, and configuration management
- Docker and Kubernetes expertise
- CI/CD pipeline development (Jenkins, GitLab CI, GitHub Actions)
- Monitoring and logging tools (Prometheus, Grafana, ELK stack)
- Scripting in Python, Bash, or Go

Responsibilities:
- Design and maintain cloud infrastructure
- Automate deployment processes
- Ensure system reliability and security
- Optimize cloud costs and performance

Nice to have:
- Kubernetes certification (CKA/CKAD)
- Experience with service mesh (Istio, Linkerd)
- Infrastructure as Code expertise`,
    extractedSkills: ["AWS", "Azure", "GCP", "Linux", "Terraform", "Ansible", "Docker", "Kubernetes", "CI/CD", "Jenkins", "Prometheus", "Grafana", "Python", "Go"],
    requiredYears: 4,
    preferredLocation: "Austin, TX",
    remote: false
  }
];

export const sampleCandidates = [
  {
    id: 1,
    name: "Alex Chen",
    title: "Senior Full-Stack Developer",
    location: "San Francisco, CA",
    yearsExperience: 7,
    skills: ["React", "Node.js", "TypeScript", "Python", "AWS", "Docker", "PostgreSQL", "GraphQL", "Next.js", "Redis"],
    summary: "Experienced full-stack developer with expertise in React ecosystems and cloud-native applications. Led teams at multiple startups.",
    avatar: "AC",
    color: "#6366f1",
    conversations: [
      { sender: "ai", message: "Hi Alex! I came across your profile and thought you'd be a great fit for a Senior Full-Stack role at TechCorp. Are you open to new opportunities?" },
      { sender: "candidate", message: "Hi! Yes, I'm actually exploring new roles right now. Tell me more about this position." },
      { sender: "ai", message: "Great! It's a senior position working with React, Node.js, and Python on scalable microservices. They're offering remote work with occasional team meetups in SF. How does that sound?" },
      { sender: "candidate", message: "That sounds really interesting! I've been working with that exact stack for the past 3 years. What's the team size and culture like?" },
      { sender: "ai", message: "The engineering team is about 25 people with a strong focus on mentorship and growth. They have dedicated innovation days every two weeks. Would you be available for an initial call this week?" },
      { sender: "candidate", message: "Absolutely! I'm available Thursday or Friday afternoon. Very excited about this opportunity!" }
    ],
    sentiment: "very-positive",
    responseTime: "fast"
  },
  {
    id: 2,
    name: "Sarah Johnson",
    title: "Software Engineer",
    location: "Los Angeles, CA",
    yearsExperience: 4,
    skills: ["React", "Node.js", "JavaScript", "MongoDB", "Docker", "AWS", "Express.js"],
    summary: "Full-stack developer with focus on MERN stack. Strong background in building e-commerce platforms and real-time applications.",
    avatar: "SJ",
    color: "#06b6d4",
    conversations: [
      { sender: "ai", message: "Hello Sarah! I noticed your experience with the MERN stack aligns well with a role at TechCorp. Interested in learning more?" },
      { sender: "candidate", message: "Hey, thanks for reaching out! I am looking, but I'm pretty selective about company culture." },
      { sender: "ai", message: "I understand. TechCorp emphasizes work-life balance and has a 4.5/5 rating on Glassdoor for culture. The role involves React and Node.js microservices - right in your wheelhouse." },
      { sender: "candidate", message: "That does sound good. What about growth opportunities and tech stack modernization?" },
      { sender: "ai", message: "They invest 20% of engineering time in learning and modernization. Currently migrating to TypeScript and GraphQL. Shall we schedule a chat?" },
      { sender: "candidate", message: "Sure, I'd like to hear more. Next Tuesday works for me." }
    ],
    sentiment: "positive",
    responseTime: "medium"
  },
  {
    id: 3,
    name: "Michael Park",
    title: "Backend Engineer",
    location: "Seattle, WA",
    yearsExperience: 6,
    skills: ["Python", "Node.js", "PostgreSQL", "Redis", "Docker", "Kubernetes", "AWS", "Microservices"],
    summary: "Backend specialist focused on distributed systems and database optimization. Experience with high-traffic applications and API design.",
    avatar: "MP",
    color: "#10b981",
    conversations: [
      { sender: "ai", message: "Hi Michael! Your backend expertise caught my attention for a senior role at TechCorp. Are you currently open to new positions?" },
      { sender: "candidate", message: "Hi, not actively looking but always open to interesting challenges. What's the role about?" },
      { sender: "ai", message: "It's a senior backend role focusing on microservices architecture, Python/Node.js, and database optimization. They handle 10M+ daily requests." },
      { sender: "candidate", message: "Interesting scale. What about the team structure and tech decision autonomy?" },
      { sender: "ai", message: "Small, autonomous teams with full ownership of services. Engineers have strong input on tech choices and architecture decisions." },
      { sender: "candidate", message: "I like the sound of that. Let's set up a conversation - maybe next week?" }
    ],
    sentiment: "positive",
    responseTime: "medium"
  },
  {
    id: 4,
    name: "Emily Rodriguez",
    title: "ML Engineer",
    location: "New York, NY",
    yearsExperience: 5,
    skills: ["Python", "TensorFlow", "PyTorch", "Machine Learning", "Deep Learning", "NLP", "SQL", "MLOps", "LLMs", "Generative AI"],
    summary: "ML Engineer with research background in NLP and production experience deploying models at scale. Published researcher with focus on transformer architectures.",
    avatar: "ER",
    color: "#8b5cf6",
    conversations: [
      { sender: "ai", message: "Hi Emily! Your background in NLP and MLOps is exactly what AI Innovations is looking for. Are you open to discussing a Data Scientist role?" },
      { sender: "candidate", message: "Hello! Yes, I've been looking for a role that bridges research and production. Tell me more." },
      { sender: "ai", message: "Perfect! This role focuses on building production ML systems, particularly in NLP. You'll work with LLMs and have access to significant compute resources." },
      { sender: "candidate", message: "That sounds ideal! I have 3 years of experience with transformer models and MLOps. Do they support conference attendance and research time?" },
      { sender: "ai", message: "Yes, they have a research budget and encourage publications. 10% time for research projects. Would you like to meet the team?" },
      { sender: "candidate", message: "Definitely! I'm very interested. I'm available any day this week after 2pm." }
    ],
    sentiment: "very-positive",
    responseTime: "fast"
  },
  {
    id: 5,
    name: "David Kim",
    title: "Data Scientist",
    location: "Boston, MA",
    yearsExperience: 3,
    skills: ["Python", "Machine Learning", "SQL", "scikit-learn", "Pandas", "Data Visualization", "Statistics"],
    summary: "Data Scientist with strong statistical background. Experience in financial modeling and predictive analytics. Transitioning from academia to industry.",
    avatar: "DK",
    color: "#f59e0b",
    conversations: [
      { sender: "ai", message: "Hi David! I found your profile and think you'd be a great match for a Data Scientist role at AI Innovations. Interested?" },
      { sender: "candidate", message: "Thanks for reaching out. I'm considering opportunities but want to make sure it's the right fit." },
      { sender: "ai", message: "Absolutely! This role involves building ML models for intelligent systems, working with large datasets, and collaborating with engineering teams." },
      { sender: "candidate", message: "Sounds good. What level of mentorship is available? I'm early in my career and value learning opportunities." },
      { sender: "ai", message: "They have a strong mentorship program with weekly 1:1s and pair programming sessions. The team values growth and learning." },
      { sender: "candidate", message: "That sounds great. I'd like to learn more. Can we chat next week?" }
    ],
    sentiment: "positive",
    responseTime: "slow"
  },
  {
    id: 6,
    name: "James Wilson",
    title: "DevOps Engineer",
    location: "Austin, TX",
    yearsExperience: 5,
    skills: ["AWS", "Kubernetes", "Docker", "Terraform", "Linux", "Python", "Prometheus", "Grafana", "CI/CD", "Jenkins"],
    summary: "DevOps Engineer specializing in AWS infrastructure and Kubernetes orchestration. Strong automation focus with experience reducing deployment times by 70%.",
    avatar: "JW",
    color: "#ec4899",
    conversations: [
      { sender: "ai", message: "Hi James! Your DevOps expertise aligns perfectly with a role at CloudScale Systems in Austin. Are you open to new opportunities?" },
      { sender: "candidate", message: "Hey! I'm actually very happy in my current role but I'm always curious about what's out there." },
      { sender: "ai", message: "I understand! This role offers significant autonomy in infrastructure design and a modern tech stack. They're also offering competitive compensation." },
      { sender: "candidate", message: "Hmm, I'm not sure I'm ready to make a move unless it's truly compelling. What's the team culture like?" },
      { sender: "ai", message: "They prioritize work-life balance, have flexible hours, and invest heavily in professional development. Plus, you'd lead their Kubernetes migration project." },
      { sender: "candidate", message: "The K8s migration does sound interesting. I'm open to a conversation but no promises." }
    ],
    sentiment: "neutral",
    responseTime: "medium"
  },
  {
    id: 7,
    name: "Lisa Thompson",
    title: "Site Reliability Engineer",
    location: "Denver, CO",
    yearsExperience: 4,
    skills: ["AWS", "Azure", "Kubernetes", "Docker", "Terraform", "Go", "Prometheus", "ELK Stack"],
    summary: "SRE with multi-cloud experience. Strong focus on system reliability, observability, and incident response automation.",
    avatar: "LT",
    color: "#14b8a6",
    conversations: [
      { sender: "ai", message: "Hello Lisa! CloudScale Systems is looking for someone with your multi-cloud experience. Interested in hearing more?" },
      { sender: "candidate", message: "Hi! I'm open to opportunities in the Austin area. What can you tell me about the role?" },
      { sender: "ai", message: "It's a hybrid DevOps/SRE role working with AWS and Azure, Kubernetes, and Terraform. You'll design their next-gen monitoring and alerting system." },
      { sender: "candidate", message: "That sounds right up my alley! What's the on-call structure like?" },
      { sender: "ai", message: "They use a follow-the-sun model with minimal overnight calls. Strong investment in reducing toil through automation." },
      { sender: "candidate", message: "Excellent! I love the follow-the-sun approach. Let's definitely set up a call." }
    ],
    sentiment: "positive",
    responseTime: "fast"
  },
  {
    id: 8,
    name: "Ryan Martinez",
    title: "Full-Stack Developer",
    location: "Chicago, IL",
    yearsExperience: 3,
    skills: ["React", "JavaScript", "Node.js", "MongoDB", "Express.js", "CSS", "HTML"],
    summary: "Full-stack developer with creative frontend skills. Strong portfolio of interactive web applications and responsive designs.",
    avatar: "RM",
    color: "#f97316",
    conversations: [
      { sender: "ai", message: "Hi Ryan! I noticed your frontend skills and wanted to share a Full-Stack role at TechCorp. Interested?" },
      { sender: "candidate", message: "Thanks for reaching out, but I'm looking for more frontend-focused roles rather than full-stack." },
      { sender: "ai", message: "I appreciate your honesty! This role does lean heavily on frontend work with React and Next.js, though there is some backend integration. Would you consider a conversation?" },
      { sender: "candidate", message: "If it's really frontend-heavy, I might be open to it. But I prefer not to work extensively with databases and backend APIs." },
      { sender: "ai", message: "Understood. The role is about 70% frontend with dedicated backend engineers handling most API work. Does that ratio work for you?" },
      { sender: "candidate", message: "That could work. I'm still a bit uncertain though. Maybe we can have a quick chat to clarify?" }
    ],
    sentiment: "neutral",
    responseTime: "slow"
  },
  {
    id: 9,
    name: "Amanda Foster",
    title: "Cloud Architect",
    location: "San Francisco, CA",
    yearsExperience: 8,
    skills: ["AWS", "GCP", "Terraform", "Kubernetes", "Python", "Go", "Microservices", "Service Mesh"],
    summary: "Cloud Architect with enterprise-scale experience. Expert in designing resilient, cost-effective cloud infrastructure and leading platform teams.",
    avatar: "AF",
    color: "#6366f1",
    conversations: [
      { sender: "ai", message: "Hi Amanda! Your cloud architecture experience is impressive. There's a senior infrastructure role at CloudScale that might interest you." },
      { sender: "candidate", message: "Hello! I'm fairly senior and looking for leadership opportunities. Is this an individual contributor or management track?" },
      { sender: "ai", message: "It's a senior IC role with opportunities to grow into tech lead. You'd design their multi-cloud strategy and mentor junior engineers." },
      { sender: "candidate", message: "IC with mentoring sounds good. What about strategic influence? I want input on technical roadmaps, not just execution." },
      { sender: "ai", message: "Absolutely. This role includes quarterly planning input and architecture review board participation. You'll shape the technical vision." },
      { sender: "candidate", message: "Now that's appealing! Let's schedule a conversation. I can do Thursday morning." }
    ],
    sentiment: "positive",
    responseTime: "fast"
  },
  {
    id: 10,
    name: "Chris Anderson",
    title: "Backend Developer",
    location: "Portland, OR",
    yearsExperience: 4,
    skills: ["Python", "Django", "PostgreSQL", "Redis", "AWS", "Docker"],
    summary: "Backend developer with Python and Django expertise. Focus on building RESTful APIs and database optimization.",
    avatar: "CA",
    color: "#8b5cf6",
    conversations: [
      { sender: "ai", message: "Hi Chris! I found a Backend Engineer role at TechCorp that matches your Python skills. Interested in learning more?" },
      { sender: "candidate", message: "Hey, thanks but I'm not really looking right now. My current company is treating me well." },
      { sender: "ai", message: "I understand! Just to share - this role offers 20% higher compensation and significant stock options. The tech stack is Python, Node.js, and microservices." },
      { sender: "candidate", message: "That's a good offer, but money isn't my primary motivator. I'm looking for meaningful work and good teammates." },
      { sender: "ai", message: "They work on products impacting millions of users daily, and the team has very low turnover. Engineers genuinely enjoy working there." },
      { sender: "candidate", message: "Okay, you've piqued my interest slightly. I suppose a brief conversation wouldn't hurt." }
    ],
    sentiment: "neutral",
    responseTime: "slow"
  }
];

export const getMatchScore = (candidate, jobDescription) => {
  const candidateSkills = candidate.skills.map(s => s.toLowerCase());
  const jobSkills = jobDescription.extractedSkills.map(s => s.toLowerCase());
  
  const matchingSkills = jobSkills.filter(skill => 
    candidateSkills.some(cs => cs.includes(skill) || skill.includes(cs))
  );
  
  const skillScore = (matchingSkills.length / jobSkills.length) * 100;
  
  const experienceScore = Math.min((candidate.yearsExperience / jobDescription.requiredYears) * 100, 100);
  
  let locationScore = 30;
  if (candidate.location.includes(jobDescription.preferredLocation.split(',')[0])) {
    locationScore = 100;
  } else if (jobDescription.remote) {
    locationScore = 80;
  }
  
  const finalScore = Math.round((skillScore * 0.5) + (experienceScore * 0.3) + (locationScore * 0.2));
  return Math.min(finalScore, 100);
};

export const getInterestScore = (candidate) => {
  const sentimentScores = {
    "very-positive": 95,
    "positive": 75,
    "neutral": 50,
    "negative": 25
  };
  
  const responseTimeScores = {
    "fast": 90,
    "medium": 70,
    "slow": 50
  };
  
  const sentimentScore = sentimentScores[candidate.sentiment] || 50;
  const responseScore = responseTimeScores[candidate.responseTime] || 50;
  
  const engagementLength = Math.min((candidate.conversations.length / 6) * 100, 100);
  
  return Math.round((sentimentScore * 0.5) + (responseScore * 0.3) + (engagementLength * 0.2));
};

export const getCombinedScore = (matchScore, interestScore) => {
  return Math.round((matchScore * 0.6) + (interestScore * 0.4));
};

