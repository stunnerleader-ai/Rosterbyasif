
import { GoogleGenAI, Type } from "@google/genai";
import type { Employee, Roster, Shift } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    console.error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {},
    // Allow arbitrary employee IDs as keys
};

export const generateRoster = async (
    employees: Employee[],
    shifts: Shift[],
    daysInMonth: number,
    customPrompt: string
): Promise<Roster> => {
    try {
        const fullPrompt = `
You are an intelligent roster scheduling assistant. Your task is to generate a monthly work roster in JSON format based on the provided data and constraints.

**Input Data:**

*   **Month Duration:** ${daysInMonth} days.
*   **Employees:**
    ${JSON.stringify(employees.map(e => ({ id: e.id, name: e.name, designation: e.designation, department: e.department })), null, 2)}
*   **Available Shifts (Use only the 'id' for assignments):**
    ${JSON.stringify(shifts.map(s => ({ id: s.id, name: s.name, duration: s.duration })), null, 2)}
*   **User Constraints & Rules:**
    ${customPrompt}

**Output Format Requirements:**

*   Your entire output MUST be a single, valid JSON object. Do not include any text, explanations, or markdown formatting like \`\`\`json\`\`\` before or after the JSON object.
*   The JSON object must have employee IDs as the top-level keys.
*   The value for each employee ID key must be another object.
*   This inner object must have keys representing the day of the month (as a string, e.g., "1", "2", ... "${daysInMonth}").
*   The value for each day key must be the assigned shift ID (e.g., "D1", "N", "R").
*   Ensure every employee has a schedule for every day of the month.

**Example Output:**
{
  "PKLI-HR-01-0001": { "1": "D1", "2": "D1", "3": "R", "4": "D1", "5": "D1", "6": "N", "7": "N", "8": "R", "9": "R", "10": "D1", "11": "D1", "12": "D1", "13": "D1", "14": "R", "15": "N", "16": "N", "17": "R", "18": "R", "19": "D1", "20": "D1", "21": "D1", "22": "R", "23": "N", "24": "N", "25": "R", "26": "R", "27": "D1", "28": "D1", "29": "D1", "30": "D1" },
  "PKLI-HR-01-0002": { "1": "N", "2": "N", "3": "N", "4": "R", "5": "R", "6": "D2", "7": "D2", "8": "D2", "9": "D2", "10": "R", "11": "R", "12": "N", "13": "N", "14": "N", "15": "N", "16": "R", "17": "R", "18": "D2", "19": "D2", "20": "D2", "21": "R", "22": "R", "23": "D2", "24": "D2", "25": "D2", "26": "N", "27": "N", "28": "R", "29": "R", "30": "D2" }
}

Now, generate the roster based on all the provided information.
`;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: fullPrompt,
            config: {
                responseMimeType: "application/json",
            },
        });
        
        const text = response.text.trim();
        const parsedJson = JSON.parse(text);

        // Basic validation
        if (typeof parsedJson !== 'object' || parsedJson === null) {
            throw new Error("AI response is not a valid JSON object.");
        }
        
        // You might want to add more sophisticated validation here
        // to ensure the structure matches the Roster type exactly.

        return parsedJson as Roster;

    } catch (error) {
        console.error("Error generating roster with Gemini:", error);
        if (error instanceof Error) {
            throw new Error(`Failed to generate AI roster: ${error.message}`);
        }
        throw new Error("An unknown error occurred while generating the AI roster.");
    }
};
