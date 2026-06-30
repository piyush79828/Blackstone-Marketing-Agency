import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize server-side Google Gen AI
const apiKey = process.env.GEMINI_API_KEY || '';
let aiClient: GoogleGenAI | null = null;

function getAIClient(): GoogleGenAI {
  if (!aiClient) {
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      console.warn("GEMINI_API_KEY is not set or has the default placeholder value. Strategy generator will use fallback template.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
  }
  return aiClient;
}

// AI Marketing Strategy Generator Endpoint
app.post('/api/generate-strategy', async (req, res) => {
  const { businessName, industry, currentChallenges, goals, channels } = req.body;

  if (!businessName || !industry || !currentChallenges || !goals) {
    return res.status(400).json({ error: 'Missing required business details.' });
  }

  try {
    const ai = getAIClient();
    const prompt = `
      You are Alexander Sterling, Founder & Principal Director of Blackstone Marketing Agency, a world-class luxury digital marketing firm.
      Generate a premium, comprehensive marketing audit and strategy proposal for our prospective client.

      Client Details:
      - Business Name: ${businessName}
      - Industry/Niche: ${industry}
      - Core Challenges: ${currentChallenges}
      - Primary Business Goals: ${goals}
      - Target Channels of Interest: ${channels || 'All Channels (SEO, PPC, Social Media, Conversion Optimization)'}

      Format the proposal beautifully using clean Markdown. Speak with extreme corporate authority, professional precision, and luxury agency standards (no marketing fluff, very data-driven and analytical).

      Structure the proposal with the following sections:
      1. Executive Overview: Reflecting their industry posture and Blackstone's premium perspective on their brand value.
      2. Gap Analysis & Strategic Audit: A critical breakdown of why their current challenges (e.g. ${currentChallenges}) occur.
      3. Custom Growth Blueprint: Step-by-step Blackstone methodology mapped to their goals.
      4. Suggested Blackstone Package & Next Steps: A formal closing pitching a strategy consultation.

      Ensure the tone is warm, confident, elite, and highly persuasive.
    `;

    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      // Return a professional custom template if API key is missing, so the UI is always perfectly functional and beautiful
      const fallbackStrategy = `
### BLACKSTONE STRATEGY BOARD

**Prepared by:** Alexander Sterling, Founder & Principal Director  
**Client Partner:** ${businessName} (${industry})

---

#### 1. Executive Overview
We have conducted an initial corporate assessment of **${businessName}**. In the current digital landscape, scaling a brand in the **${industry}** sector requires shifting from volume-based outreach to a consolidated authority position. 

#### 2. Gap Analysis & Critical Audit
Based on your noted challenges: *"${currentChallenges}"*, your brand is experiencing typical multi-touch attribution leakage. 
- **Top-Funnel Friction**: Lack of structured topical dominance on key search vectors.
- **Conversion Gap**: High-traffic landing assets failing to establish emotional luxury or clear value actions.
- **Attribution Gaps**: Inefficient cookie-dependent tracking failing to report full ROI.

#### 3. Custom growth Blueprint for ${businessName}
To achieve your goal of *"${goals}"*, we recommend a custom three-stage optimization blueprint:
- **Phase 1: Topical Authority Core** (SEO): We will construct 5 master pillar articles and 20 silo pages to drive organic inbound intent.
- **Phase 2: High-ROAS Creative Funnels** (Paid Social & Search): Transitioning ad budgets to short-form cinematic video reels.
- **Phase 3: Conversion Optimization (CRO)**: Redesigning primary checkout layouts with premium glassmorphism elements.

#### 4. Recommended Blackstone Engagement & Next Steps
We recommend the **Blackstone Growth Package** or **Premium Custom Integration** to execute this blueprint. 
Please schedule your formal consultation below to receive a fully audited spreadsheet and technical roadmap.
      `;
      return res.json({ strategy: fallbackStrategy.trim(), isFallback: true });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
    });

    res.json({ strategy: response.text, isFallback: false });
  } catch (error: any) {
    console.error('Error generating strategy via Gemini:', error);
    res.status(500).json({ error: 'Failed to generate strategic proposal. Please try again later.' });
  }
});

// Configure Vite middleware and static files
async function setupServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Express server running on http://localhost:${PORT}`);
  });
}

setupServer();
