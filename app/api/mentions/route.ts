import {NextResponse} from 'next/server';
import { USERS } from '@/app/components/data/mentions-data';

export async function GET(request: Request) {
    return NextResponse.json(USERS);
}