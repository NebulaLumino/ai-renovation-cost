import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { renovationType, size, qualityLevel, location, ageOfHome } = await req.json();

    const prompt = `You are a professional construction cost estimator and project manager. Generate a comprehensive Home Renovation Cost Estimate and Scope of Work for the following project:

**Project Details:**
- Renovation Type: ${renovationType}
- Size / Scope: ${size}
- Quality Level: ${qualityLevel}
- Location: ${location}
- Age of Home: ${ageOfHome}

Please provide:

## SCOPE OF WORK
List all specific work items included in this renovation, broken down by trade/area. Be specific about what is included and what exclusions a homeowner should be aware of.

## COST BREAKDOWN BY TRADE
Provide an estimated cost breakdown by contractor trade:
- Demolition & Prep
- Framing (if applicable)
- Electrical
- Plumbing
- HVAC (if applicable)
- Carpentry / Cabinetry
- Flooring
- Painting / Finishes
- Plumbing Fixtures
- Electrical Fixtures
- General Labor / Project Management
Show low / mid / high ranges for each line item based on the quality level specified.

## TOTAL COST ESTIMATE
Provide a total estimated cost range (low, mid, high) and cost per square foot if applicable. Explain key variables that could shift the estimate.

## TIMELINE
Provide an estimated project timeline in weeks for each phase and total duration. Include time for permitting if needed.

## CONTINGENCY NOTES
Explain recommended contingency (typically 10-20% for renovations) and what conditions typically trigger cost overruns. List 5 specific things a homeowner should watch for.

## CONTRACTOR TIPS
Provide 5-7 practical tips for hiring and working with contractors on this type of renovation, including questions to ask, contract red flags, and payment schedule recommendations.

Be specific with numbers. Use current construction cost benchmarks.`;

    const apiKey = process.env.OPENAI_API_KEY;
    const response = await fetch("https://api.deepseek.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
        max_tokens: 2000,
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error("DeepSeek API error:", response.status, errorData);
      return NextResponse.json({ error: "AI generation failed" }, { status: 500 });
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || "No response generated.";

    return NextResponse.json({ result: content });
  } catch (error) {
    console.error("Route error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
