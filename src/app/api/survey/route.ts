import { NextResponse } from 'next/server';
import { Client } from 'pg';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { pricingWillingness, biggestAnnoyance, waitlistId } = body;

        // Basic validation
        if (!pricingWillingness || !biggestAnnoyance) {
            return NextResponse.json(
                { error: 'All fields are required' },
                { status: 400 }
            );
        }

        // Connect to Neon Postgres
        const client = new Client({
            connectionString: process.env.DATABASE_URL,
        });

        await client.connect();

        // Insert response into quotesnap survey_responses
        // We conditionally insert waitlist_id if it's provided and valid
        const parsedWaitlistId = waitlistId ? parseInt(waitlistId, 10) : null;

        const query = `
      INSERT INTO quotesnap.survey_responses (pricing_willingness, biggest_annoyance, waitlist_id)
      VALUES ($1, $2, $3)
      RETURNING id, created_at, waitlist_id;
    `;
        const values = [pricingWillingness, biggestAnnoyance, parsedWaitlistId];

        const dbResult = await client.query(query, values);
        await client.end();

        return NextResponse.json(
            { success: true, data: dbResult.rows[0] },
            { status: 201 }
        );

    } catch (error) {
        console.error("Survey API Error:", error);
        return NextResponse.json(
            { error: 'An unexpected error occurred. Please try again later.' },
            { status: 500 }
        );
    }
}
