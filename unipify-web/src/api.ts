import Groq from 'groq-sdk';
import type { EventData } from './types';

const groq = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY,
  dangerouslyAllowBrowser: true // For this client-side demo
});

const APIFY_TOKEN = import.meta.env.VITE_APIFY_API_KEY;

export async function parseQueryWithGroq(query: string) {
  const completion = await groq.chat.completions.create({
    messages: [
      {
        role: "system",
        content: "You are an AI that extracts event search parameters. Return ONLY a JSON object with 'searchQuery' (optimized for google search like 'tech events bengaluru'), 'categories' (array of strings), and 'location' (string or null)."
      },
      {
        role: "user",
        content: query
      }
    ],
    model: "llama3-8b-8192",
    response_format: { type: "json_object" }
  });

  return JSON.parse(completion.choices[0].message.content || "{}");
}

export async function fetchEventsWithApifyAndGroq(userQuery: string): Promise<EventData[]> {
  try {
    // 1. Parse the user's natural language query
    const parsed = await parseQueryWithGroq(userQuery);
    const searchQuery = parsed.searchQuery || userQuery;
    
    // 2. We use Apify Google Search Scraper to find real events
    const searchString = `(site:lu.ma OR site:eventbrite.com OR site:commudle.com) ${searchQuery}`;
    
    // Call Apify Actor using REST API
    const response = await fetch(`https://api.apify.com/v2/acts/apify~google-search-scraper/run-sync-get-dataset-items?token=${APIFY_TOKEN}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        queries: [searchString],
        resultsPerPage: 10,
        maxPagesPerQuery: 1,
      })
    });
    
    if (!response.ok) {
        console.error("Apify API error:", await response.text());
        return [];
    }

    const items = await response.json();
    if (!items || items.length === 0) return [];

    const organicResults: any[] = (items[0]?.organicResults as any[]) || [];
    
    if (organicResults.length === 0) return [];

    // 3. Use Groq to structure the results into our EventData format
    const resultsContext = organicResults.map((r: any) => ({
      title: r.title,
      url: r.url,
      description: r.description
    }));

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: `You are an event data extractor. Given a list of Google Search results for events, extract and format them into a JSON array of event objects. 
          Each object must have: 
          - id (unique string)
          - title (string)
          - date (string, like 'Oct 24 • 10:00 AM IST' or best guess)
          - location (string)
          - description (short string)
          - source ('Luma', 'Eventbrite', or 'Commudle' based on URL)
          - category (array of 2 short strings)
          - imageUrl (generate a relevant unspash placeholder like 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop')
          - link (the URL)
          - isBookmarked (boolean, false)
          Return ONLY a JSON object with an 'events' array.`
        },
        {
          role: "user",
          content: JSON.stringify(resultsContext)
        }
      ],
      model: "llama3-8b-8192",
      response_format: { type: "json_object" }
    });

    const parsedEvents = JSON.parse(completion.choices[0].message.content || "{\"events\":[]}");
    return parsedEvents.events || [];
  } catch (error) {
    console.error("Error fetching events:", error);
    return [];
  }
}
