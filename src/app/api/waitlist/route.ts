import { NextResponse } from 'next/server';
import { Client } from 'pg';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, email, businessType } = body;

        // Basic validation
        if (!name || !email) {
            return NextResponse.json(
                { error: 'Name and email are required' },
                { status: 400 }
            );
        }

        // Connect to Neon Postgres
        const client = new Client({
            connectionString: process.env.DATABASE_URL,
        });

        await client.connect();

        // Insert user into quotesnap waitlist
        const query = `
      INSERT INTO quotesnap.waitlist (name, email, business_type)
      VALUES ($1, $2, $3)
      RETURNING id, name, email, business_type, created_at;
    `;
        const values = [name, email, businessType];

        // We catch unique email constraint violations specifically to return a nice message
        try {
            const dbResult = await client.query(query, values);
            await client.end();

            return NextResponse.json(
                { success: true, data: dbResult.rows[0] },
                { status: 201 }
            );
        } catch (dbError: any) {
            await client.end();
            // Handle Postgres unique constraint violation
            if (dbError.code === '23505') {
                return NextResponse.json(
                    { error: 'This email is already on the waitlist.' },
                    { status: 409 }
                );
            }
            throw dbError; // Rethrow to get caught by outer try-catch
        }

    } catch (error) {
        console.error("Waitlist API Error:", error);
        return NextResponse.json(
            { error: 'An unexpected error occurred. Please try again later.' },
            { status: 500 }
        );
    }
}
