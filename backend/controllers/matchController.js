const calculateMatchScore = async (req, res) => {
  try {
    const { studentSkills = [], jobSkills = [] } = req.body;

    // ── Fuzzy fallback: handles partial matches like React↔ReactJS, Node↔Node.js ──
    const calculateFallback = () => {
      // No job requirements defined → student has 0% specific match, not 100%
      if (jobSkills.length === 0) {
        return {
          matchPercent: 0,
          reason: "No specific skills listed for this job.",
        };
      }
      if (studentSkills.length === 0) {
        return {
          matchPercent: 0,
          reason: `You have no skills listed. Add skills to your profile to see your match score.`,
        };
      }

      const normalize = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
      const studentNorm = studentSkills.map(normalize);

      let matchedCount = 0;
      const matchedSkills = [];
      const missingSkills = [];

      jobSkills.forEach((jobSkill) => {
        const jobNorm = normalize(jobSkill);
        // Fuzzy: job skill contains student skill OR student skill contains job skill
        const matched = studentNorm.some(
          (sn) => sn === jobNorm || sn.includes(jobNorm) || jobNorm.includes(sn)
        );
        if (matched) {
          matchedCount++;
          matchedSkills.push(jobSkill);
        } else {
          missingSkills.push(jobSkill);
        }
      });

      const matchPercent = Math.round((matchedCount / jobSkills.length) * 100);

      let reason;
      if (matchPercent === 100) {
        reason = `Great fit! You match all ${jobSkills.length} required skills.`;
      } else if (matchPercent === 0) {
        reason = `You match 0 of ${jobSkills.length} required skills. Missing: ${missingSkills.slice(0, 3).join(", ")}.`;
      } else {
        reason = `You match ${matchedCount} of ${jobSkills.length} skills. Missing: ${missingSkills.slice(0, 2).join(", ")}.`;
      }

      return { matchPercent, reason };
    };

    const apiKey = process.env.GROQ_API_KEY;
    // No API key → use smart fallback
    if (!apiKey) {
      return res.json(calculateFallback());
    }

    // ── Groq AI match (model: llama-3.3-70b-versatile) ──
    const prompt = `You are a job matching assistant. Compare a student's skills against a job's required skills and return a match percentage.

Student skills: ${JSON.stringify(studentSkills)}
Job required skills: ${JSON.stringify(jobSkills)}

Rules:
- Treat similar skills as matches (e.g. React = ReactJS, Node.js = NodeJS, ML = Machine Learning)
- matchPercent must be 0 if student has none of the skills
- matchPercent must be 100 only if student matches ALL required skills
- Keep reason under 15 words

Return ONLY a raw JSON object (no markdown, no code block):
{"matchPercent": <number 0-100>, "reason": "<short reason>"}`;

    try {
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [{ role: "user", content: prompt }],
          temperature: 0.1,
        }),
        signal: AbortSignal.timeout(7000),
      });

      if (!response.ok) {
        throw new Error(`Groq API error: ${response.status}`);
      }

      const data = await response.json();
      let content = data.choices[0].message.content.trim();

      // Strip markdown code fences if AI wraps response in ```json ... ```
      content = content.replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/\s*```$/i, "");

      const parsed = JSON.parse(content);
      if (typeof parsed.matchPercent === "number" && typeof parsed.reason === "string") {
        // Clamp to 0-100 just in case
        parsed.matchPercent = Math.max(0, Math.min(100, Math.round(parsed.matchPercent)));
        return res.json(parsed);
      } else {
        throw new Error("Invalid Groq response shape");
      }
    } catch (aiError) {
      console.error("Groq matching failed, using fallback:", aiError.message);
      return res.json(calculateFallback());
    }
  } catch (error) {
    console.error("Match score error:", error);
    res.status(500).json({ message: "Server error calculating match score" });
  }
};

module.exports = { calculateMatchScore };
