import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Dish from '@/models/Dish';

export async function GET() {
  try {
    await connectDB();
    const dishes = await Dish.find({}).lean();
    return NextResponse.json(dishes);
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json({ error: "Failed to fetch dishes" }, { status: 500 });
  }
}
