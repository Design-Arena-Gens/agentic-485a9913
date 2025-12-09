import { NextResponse } from "next/server";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const { name, email, company, monthlyAdSpend, goal } = await request.json().catch(() => ({}));

  if (!name || !email || !company || !monthlyAdSpend || !goal) {
    return NextResponse.json({ message: "Please complete all required fields." }, { status: 400 });
  }

  if (typeof email !== "string" || !emailPattern.test(email)) {
    return NextResponse.json({ message: "Enter a valid email address." }, { status: 400 });
  }

  await new Promise((resolve) => setTimeout(resolve, 400));

  return NextResponse.json({
    message: "Request received. A strategist will reach out within one business day."
  });
}
