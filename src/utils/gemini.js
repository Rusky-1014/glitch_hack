export const GEMINI_API_KEY = 'AIzaSyDAhluzEQZGJeSXtg25qFQi7i1_Muof7Ao';

export const generateRiskAnalysis = async (location, weatherData) => {
    try {
        const prompt = `
      You are an expert Cyclone Sentinel AI. 
      Analyze the following conditions for ${location.city}:
      - Wind Speed: ${weatherData.windSpeed} km/h
      - Rainfall: ${weatherData.rainfall}
      - Risk Level: ${weatherData.risk}
      - Profile: ${JSON.stringify(location.riskProfile || {})}

      Provide 3 short, bulleted reasons why the risk level is set to "${weatherData.risk}".
      Focus on actionable safety insights.
      Return the response as a JSON array of strings.
      Example: ["Wind speeds exceeding 65km/h pose threat to structures", "Low-lying area increases flood probability", "Heavy rainfall forecast of 150mm"]
    `;

        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    contents: [{
                        parts: [{ text: prompt }]
                    }]
                })
            }
        );

        const data = await response.json();

        if (data.candidates && data.candidates[0] && data.candidates[0].content) {
            const text = data.candidates[0].content.parts[0].text;
            // Clean up markdown block if present
            const jsonStr = text.replace(/```json|```/g, '').trim();
            try {
                return JSON.parse(jsonStr);
            } catch (e) {
                // Fallback if not valid JSON
                return text.split('\n').filter(line => line.trim().length > 0).slice(0, 3);
            }
        }
        return null;
    } catch (error) {
        console.error('Gemini API Error:', error);
        return null;
    }
};
