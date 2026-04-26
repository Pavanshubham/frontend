import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const notifications = await prisma.notification.findMany({
      orderBy: { createdAt: 'desc' },
      take: 20 // Return the latest 20 notices
    });
    return NextResponse.json(notifications);
  } catch (error) {
    console.error("Fetch Notifications Error:", error);
    return NextResponse.json({ error: "Failed to fetch notifications" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const { title, message, type } = data;

    const newNotification = await prisma.notification.create({
      data: {
        title,
        message,
        type: type || "GENERAL"
      }
    });

    return NextResponse.json({ message: "Notice Broadcasted", notification: newNotification }, { status: 201 });
  } catch (error) {
    console.error("Create Notification Error:", error);
    return NextResponse.json({ error: "Failed to create notification" }, { status: 500 });
  }
}
