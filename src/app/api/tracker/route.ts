import { NextResponse } from 'next/server';
import { getDb } from '../../../lib/db';
import { TrackerItem, TrackerItemInput } from './types'; 

// GET All Items
export async function GET() {
  try {
    const db = await getDb();
    const items = await db.all<TrackerItem[]>(`
        SELECT * FROM TrackerItem ORDER BY acquiredAt DESC
    `);
    return NextResponse.json(items);
  } catch (error) {
    console.error('GET All Error:', error);
    return NextResponse.json({ error: 'Failed to fetch items' }, { status: 500 });
  }
}

// POST New Item
export async function POST(request: Request) {
  try {
    const data: TrackerItemInput = await request.json();

    if (!data.name || !data.type) {
        return NextResponse.json({ error: 'Name and Type are required' }, { status: 400 });
    }

    const db = await getDb();
    const result = await db.run(
      'INSERT INTO TrackerItem (name, type, description) VALUES (?, ?, ?)',
      data.name, 
      data.type, 
      data.description || null
    );

    const newItem = await db.get<TrackerItem>(
        'SELECT * FROM TrackerItem WHERE id = ?', 
        result.lastID
    );

    return NextResponse.json(newItem, { status: 201 });

  } catch (error) {
    console.error('POST Create Error:', error);
    return NextResponse.json({ error: 'Failed to create item' }, { status: 500 });
  }
}