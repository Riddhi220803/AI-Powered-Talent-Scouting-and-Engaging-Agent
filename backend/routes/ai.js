import express from "express";
import OpenAI from "openai";

const router = express.Router();

const getModel = () => process.env.OPENAI_MODEL || "gpt-4.1-mini";

const getClient = () => {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY is missing");
  }
  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
};

const extractJsonObject = (text) => {
  if (!text) return null;

  const trimmed = text.trim();
  const direct = trimmed.replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/\s*```$/, "");
  try {
    return JSON.parse(direct);
  } catch {
    // Continue with best-effort extraction.
  }

  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) return null;

  try {
    return JSON.parse(text.slice(start, end + 1));
  } catch {
    return null;
  }
};

router.post("/parse-jd", async (req, res) => {
  try {
    const { title, company, location, description } = req.body || {};

    if (!description || String(description).trim().length < 20) {
      return res.status(400).json({ error: "A valid job description is required" });
    }

    const client = getClient();

    const prompt = `
You are an expert technical recruiter.
Extract structured hiring fields from the job description.

Return ONLY valid JSON with this exact shape:
{
  "title": "string",
  "company": "string",
  "location": "string",
  "preferredLocation": "string",
  "requiredSkills": ["string"],
  "requiredYears": number,
  "remote": boolean,
  "keyRequirements": ["string"]
}

Rules:
- requiredSkills should include 6-15 concise skills.
- requiredYears should be an integer.
- keyRequirements should include 4-6 practical bullets.
- If a field is missing in text, infer carefully from context.
`;

    const response = await client.responses.create({
      model: getModel(),
      input: `${prompt}

Context:
- Provided title: ${title || "Not provided"}
- Provided company: ${company || "Not provided"}
- Provided location: ${location || "Not provided"}

Job Description:
${description}
`,
      max_output_tokens: 800
    });

    const raw = response.output_text || "";
    const parsed = extractJsonObject(raw);

    if (!parsed) {
      return res.status(502).json({
        error: "AI returned an invalid response format"
      });
    }

    const requiredSkills = Array.isArray(parsed.requiredSkills)
      ? parsed.requiredSkills.map((s) => String(s).trim()).filter(Boolean)
      : [];
    const keyRequirements = Array.isArray(parsed.keyRequirements)
      ? parsed.keyRequirements.map((r) => String(r).trim()).filter(Boolean)
      : [];

    const payload = {
      title: String(parsed.title || title || "").trim(),
      company: String(parsed.company || company || "").trim(),
      location: String(parsed.location || location || "").trim(),
      preferredLocation: String(parsed.preferredLocation || location || "").trim(),
      requiredSkills,
      requiredYears: Number.isFinite(Number(parsed.requiredYears))
        ? Math.max(0, Math.round(Number(parsed.requiredYears)))
        : 0,
      remote: Boolean(parsed.remote),
      keyRequirements
    };

    return res.json(payload);
  } catch (err) {
    return res.status(500).json({
      error: err?.message || "Unable to parse job description with AI"
    });
  }
});

router.post("/generate-outreach", async (req, res) => {
  try {
    const { candidate, job } = req.body || {};

    if (!candidate?.name || !candidate?.skills || !job?.title) {
      return res.status(400).json({
        error: "Candidate profile and job context are required"
      });
    }

    const client = getClient();

    const prompt = `
You are a senior technical recruiter writing a personalized cold outreach message.
Return ONLY valid JSON with this exact shape:
{
  "subject": "string",
  "message": "string",
  "followUp": "string"
}

Rules:
- Message should be 70-120 words.
- Friendly, professional, specific to skills and role.
- Avoid exaggeration and avoid generic spam tone.
- Include one concrete reason this candidate fits.
- End with one clear CTA question.
- followUp should be 30-60 words and concise.
`;

    const response = await client.responses.create({
      model: getModel(),
      input: `${prompt}

Candidate:
- Name: ${candidate.name}
- Current Title: ${candidate.title || "Not provided"}
- Location: ${candidate.location || "Not provided"}
- Experience: ${candidate.yearsExperience ?? "Not provided"} years
- Skills: ${Array.isArray(candidate.skills) ? candidate.skills.join(", ") : "Not provided"}
- Summary: ${candidate.summary || "Not provided"}

Job:
- Title: ${job.title}
- Company: ${job.company || "Our company"}
- Location: ${job.location || "Not specified"}
- Required Years: ${job.requiredYears ?? "Not provided"}
- Required Skills: ${Array.isArray(job.extractedSkills) ? job.extractedSkills.join(", ") : "Not provided"}
`,
      max_output_tokens: 500
    });

    const raw = response.output_text || "";
    const parsed = extractJsonObject(raw);

    if (!parsed?.message) {
      return res.status(502).json({
        error: "AI returned an invalid outreach format"
      });
    }

    return res.json({
      subject: String(parsed.subject || "").trim(),
      message: String(parsed.message || "").trim(),
      followUp: String(parsed.followUp || "").trim()
    });
  } catch (err) {
    return res.status(500).json({
      error: err?.message || "Unable to generate outreach message"
    });
  }
});

export default router;
