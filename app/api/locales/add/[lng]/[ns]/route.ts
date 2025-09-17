import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

// 🎯 BONUS: API endpoint to save missing translations
// This handles the POST requests from saveMissing feature

export async function POST(
  request: NextRequest,
  { params }: { params: { lng: string; ns: string } }
) {
  // Only allow in development
  if (process.env.NODE_ENV !== 'development') {
    return NextResponse.json({ error: 'Not available in production' }, { status: 403 });
  }

  try {
    const { lng, ns } = params;
    const body = await request.json();
    
    // Path to the translation file
    const filePath = path.join(process.cwd(), 'public', 'locales', lng, `${ns}.json`);
    
    // Read existing translations
    let existingTranslations = {};
    if (fs.existsSync(filePath)) {
      const fileContent = fs.readFileSync(filePath, 'utf-8');
      existingTranslations = JSON.parse(fileContent);
    }
    
    // Merge with new missing keys
    const updatedTranslations = { ...existingTranslations, ...body };
    
    // Ensure directory exists
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    
    // Write back to file
    fs.writeFileSync(filePath, JSON.stringify(updatedTranslations, null, 2));
    
    console.log(`✅ Added missing keys to ${lng}/${ns}.json:`, body);
    
    return NextResponse.json({ success: true, added: body });
  } catch (error) {
    console.error('Error saving missing translations:', error);
    return NextResponse.json({ error: 'Failed to save translations' }, { status: 500 });
  }
}

