import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

// GET: ดึงการบ้านทั้งหมด
export async function GET() {
  const homeworks = await prisma.homework.findMany()
  return NextResponse.json(homeworks)
}

// POST: เพิ่มการบ้าน
export async function POST(req: Request) {
  const body = await req.json()

  const homework = await prisma.homework.create({
    data: {
      subject: body.subject,
      title: body.title,
      description: body.description,
      dueDate: new Date(body.dueDate),
      status: body.status,
      userId: body.userId,
    },
  })

  return NextResponse.json(homework)
}

// PUT: แก้ไขการบ้าน
export async function PUT(req: Request) {
  const body = await req.json()

  const homework = await prisma.homework.update({
    where: { id: body.id },
    data: {
      subject: body.subject,
      title: body.title,
      description: body.description,
      dueDate: new Date(body.dueDate),
      status: body.status,
    },
  })

  return NextResponse.json(homework)
}

// DELETE: ลบการบ้าน
export async function DELETE(req: Request) {
  const { id } = await req.json()

  await prisma.homework.delete({
    where: { id },
  })

  return NextResponse.json({ message: "Deleted successfully" })
}
