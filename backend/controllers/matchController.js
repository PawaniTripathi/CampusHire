const calculateMatchScore = async (req, res) => {
  try {
    const { studentSkills = [], jobSkills = [] } = req.body;
    
    // Fallback plain JavaScript calculation
    const calculateFallback = () => {
      if (jobSkills.length === 0) return { matchPercent: 100, reason: "No specific skills required." };
      
      const studentSkillsLower = studentSkills.map(s => s.toLowerCase().trim());
      let overlapCount = 0;
      
      jobSkills.forEach(jobSkill => {
        // Simple case-insensitive exact match fallback
        if (studentSkillsLower.includes(jobSkill.toLowerCase().trim())) {
          overlapCount++;
        }
      });
      
      const matchPercent = Math.round((overlapCount / jobSkills.length) * 100);
      return { 
        matchPercent, 
        reason: `You match ${overlapCount} out of ${jobSkills.length} required skills.` 
      };
    };

    const apiKey = process.env.GROQ_API_KEY;
    // If no API key is provided, use the fallback mechanism
    if (!apiKey) {
      return res.json(calculateFallback());
    }

    // Attempt AI call using Groq API (requires Node 18+ for native fetch)
    const prompt = `Compare these two skill lists. Student skills: ${JSON.stringify(studentSkills)}. Job required skills: ${JSON.stringify(jobSkills)}. Return ONLY a JSON object like {"matchPercent": number, "reason": "one short sentence"}. Treat close matches as equivalent (e.g., 'React' and 'ReactJS' should count as a match), not just exact string matches.`;

    try {
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: "llama-3.1-8b-instant",
          messages: [{ role: "user", content: prompt }],
          temperature: 0.1
        }),
        signal: AbortSignal.timeout(5000) // 5-second timeout to ensure the app doesn't hang
      });

      if (!response.ok) {
        throw new Error(`Groq API failed with status: ${response.status}`);
      }

      const data = await response.json();
      const content = data.choices[0].message.content;
      
      // Parse JSON from the AI response
      const parsed = JSON.parse(content);
      if (typeof parsed.matchPercent === 'number' && typeof parsed.reason === 'string') {
        return res.json(parsed);
      } else {
        throw new Error("Invalid Groq response format");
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
