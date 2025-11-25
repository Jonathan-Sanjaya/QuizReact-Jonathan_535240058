// src/app/api/tracker/[id]/route.ts

import { NextResponse } from 'next/server';
import { getDb } from '../../../../lib/db';
import { TrackerItem, TrackerItemInput } from '../types'; 

type Params = { params: { id: string } };

// GET Single Item
export async function GET(request: Request, { params }: Params) {
    const id = parseInt(params.id, 10);
    if (isNaN(id)) {
        return NextResponse.json({ error: 'Invalid ID format' }, { status: 400 });
    }

    try {
        const db = await getDb();
        const item = await db.get<TrackerItem>(
            'SELECT * FROM TrackerItem WHERE id = ?', 
            id 
        );

        if (!item) {
            return NextResponse.json({ error: 'Item not found' }, { status: 404 });
        }

        return NextResponse.json(item);
    } catch (error) {
        console.error('SERVER GET ID Error:', error);
        return NextResponse.json({ error: 'Failed to fetch item' }, { status: 500 });
    }
}

// PUT Update Item
export async function PUT(request: Request, { params }: Params) {
    const id = parseInt(params.id, 10);
    if (isNaN(id)) {
        return NextResponse.json({ error: 'Invalid ID format' }, { status: 400 });
    }

    try {
        const data: TrackerItemInput = await request.json();
        const db = await getDb();

        const result = await db.run(
            `UPDATE TrackerItem SET name = ?, type = ?, description = ? WHERE id = ?`,
            data.name,
            data.type,
            data.description || null,
            id
        );

        if (result.changes === 0) {
            return NextResponse.json({ error: 'Item not found or no changes made' }, { status: 404 });
        }

        const updatedItem = await db.get<TrackerItem>(
            'SELECT * FROM TrackerItem WHERE id = ?', 
            id
        );

        return NextResponse.json(updatedItem);
    } catch (error) {
        console.error('SERVER PUT Error:', error);
        return NextResponse.json({ error: 'Failed to update item' }, { status: 500 });
    }
}

// DELETE Item
export async function DELETE(request: Request, { params }: Params) {
    const id = parseInt(params.id, 10);
    if (isNaN(id)) {
        return NextResponse.json({ error: 'Invalid ID format' }, { status: 400 });
    }
    
    try {
        const db = await getDb();
        
        const result = await db.run('DELETE FROM TrackerItem WHERE id = ?', id);
        
        if (result.changes === 0) {
            return NextResponse.json({ error: 'Item not found' }, { status: 404 });
        }
        
        return new NextResponse(null, { status: 204 }); 
    } catch (error) {
        console.error('SERVER DELETE Error: PERIKSA SINTAKS SQL DAN TABEL!', error);
        return NextResponse.json({ error: 'Gagal menghapus: Periksa log server untuk error sintaks DB.' }, { status: 500 });
    }
}