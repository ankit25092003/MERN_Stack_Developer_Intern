const getRecommendations = async (req, res) => {
    try {
        const { preferences, skillLevel } = req.body;

        // In a real scenario, we'd call the Gemini API here:
        // const { GoogleGenerativeAI } = require("@google/generative-ai");
        // const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        // ... call Gemini model
        
        // As per the instruction: "Direct API access might be restricted... return static/mock recommendations"
        const mockRecommendations = [
            {
                title: "Advanced Machine Learning with Python",
                description: "A deep dive into ML algorithms using Python, tailored for intermediate/advanced learners.",
                reason: `Recommended based on your interest in ${preferences || 'AI'} and level ${skillLevel || 'intermediate'}`
            },
            {
                title: "Full-Stack Web Development React & Node",
                description: "Build robust full-stack applications.",
                reason: `Matches your interest in solving complex systems.`
            },
            {
                title: "Data Structures and Algorithms in Java",
                description: "Core computer science fundamentals.",
                reason: `Highly rated course for building foundational logic.`
            }
        ];

        // Artificial delay to simulate AI processing time
        setTimeout(() => {
            res.status(200).json({ recommendations: mockRecommendations });
        }, 800);

    } catch (err) {
        res.status(500).json({ message: "Failed to generate recommendations", error: err.message });
    }
}

module.exports = { getRecommendations };
