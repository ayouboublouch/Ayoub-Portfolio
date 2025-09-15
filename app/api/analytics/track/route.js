import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

// File path for storing analytics data
const ANALYTICS_FILE = path.join(process.cwd(), 'data', 'analytics.json');

// Ensure data directory exists
const ensureDataDir = () => {
  const dataDir = path.join(process.cwd(), 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
};

export async function POST(request) {
  try {
    const analyticsData = await request.json();
    
    ensureDataDir();
    
    let analytics = [];
    if (fs.existsSync(ANALYTICS_FILE)) {
      const data = fs.readFileSync(ANALYTICS_FILE, 'utf8');
      analytics = JSON.parse(data);
    }
    
    // Add timestamp and unique ID
    const newEvent = {
      id: `event-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      ...analyticsData,
      timestamp: new Date().toISOString(),
      ip: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown'
    };
    
    analytics.push(newEvent);
    
    // Keep only last 1000 events to prevent file from growing too large
    if (analytics.length > 1000) {
      analytics = analytics.slice(-1000);
    }
    
    fs.writeFileSync(ANALYTICS_FILE, JSON.stringify(analytics, null, 2));
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error tracking analytics:', error);
    return NextResponse.json(
      { error: 'Failed to track analytics' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    ensureDataDir();
    
    if (fs.existsSync(ANALYTICS_FILE)) {
      const data = fs.readFileSync(ANALYTICS_FILE, 'utf8');
      const analytics = JSON.parse(data);
      
      // Return analytics summary
      const summary = {
        totalEvents: analytics.length,
        pageViews: analytics.filter(e => e.event === 'page_view').length,
        interactions: analytics.filter(e => e.event === 'interaction').length,
        scrollDepth: analytics.filter(e => e.event === 'scroll_depth').length,
        timeOnPage: analytics.filter(e => e.event === 'time_on_page').length,
        uniquePages: [...new Set(analytics.filter(e => e.event === 'page_view').map(e => e.page))].length,
        recentEvents: analytics.slice(-10)
      };
      
      return NextResponse.json(summary);
    }
    
    return NextResponse.json({
      totalEvents: 0,
      pageViews: 0,
      interactions: 0,
      scrollDepth: 0,
      timeOnPage: 0,
      uniquePages: 0,
      recentEvents: []
    });
  } catch (error) {
    console.error('Error reading analytics:', error);
    return NextResponse.json(
      { error: 'Failed to read analytics' },
      { status: 500 }
    );
  }
}
