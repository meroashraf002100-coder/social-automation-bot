import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { topic } = await req.json();

    const generatedContent = {
      tweet: `🚀 Exciting updates on ${topic}! Here is how automation is transforming the workflow.\n\n#AI #Automation #Tech`,
      linkedin: `Key insights on ${topic}:\n\n1. Efficiency boosts\n2. Smart scheduling\n3. Scalable growth\n\nHow are you leveraging automation today?`,
      script: `[Scene: Fast-paced intro]\n"Stop wasting hours on ${topic}! Here is the 10-second automation trick you need..."`
    };

    return NextResponse.json({ success: true, data: generatedContent });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to generate content' }, { status: 500 });
  }
}