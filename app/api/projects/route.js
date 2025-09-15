import { NextResponse } from 'next/server';

// In-memory storage for custom projects (in production, use a database)
let customProjects = [
  {
    id: 'wp-ecommerce-1',
    name: 'E-commerce WordPress Site',
    description: 'Custom WordPress e-commerce solution with WooCommerce integration, custom theme development, and payment gateway setup.',
    image: '/images/projects/wordpress-ecommerce.jpg',
    url: 'https://example-ecommerce.com',
    type: 'wordpress',
    technologies: ['WordPress', 'WooCommerce', 'PHP', 'MySQL', 'JavaScript'],
    featured: true,
    completedAt: '2024-01-15',
    client: 'E-commerce Client',
    isGitHub: false
  },
  {
    id: 'shopify-store-1',
    name: 'Fashion Shopify Store',
    description: 'Complete Shopify store setup with custom theme, product management, inventory tracking, and marketing automation.',
    image: '/images/projects/shopify-fashion.jpg',
    url: 'https://fashion-store.myshopify.com',
    type: 'shopify',
    technologies: ['Shopify', 'Liquid', 'JavaScript', 'CSS', 'Shopify Apps'],
    featured: true,
    completedAt: '2024-02-20',
    client: 'Fashion Brand',
    isGitHub: false
  }
];

export async function GET() {
  return NextResponse.json({ projects: customProjects });
}

export async function POST(request) {
  try {
    const project = await request.json();
    
    const newProject = {
      id: `custom-${Date.now()}`,
      ...project,
      isGitHub: false,
      createdAt: new Date().toISOString()
    };

    customProjects.push(newProject);
    
    return NextResponse.json({ project: newProject }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create project' },
      { status: 500 }
    );
  }
}

export async function PUT(request) {
  try {
    const { id, ...updates } = await request.json();
    
    const projectIndex = customProjects.findIndex(p => p.id === id);
    if (projectIndex === -1) {
      return NextResponse.json(
        { error: 'Project not found' },
        { status: 404 }
      );
    }

    customProjects[projectIndex] = {
      ...customProjects[projectIndex],
      ...updates,
      updatedAt: new Date().toISOString()
    };

    return NextResponse.json({ project: customProjects[projectIndex] });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update project' },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    const projectIndex = customProjects.findIndex(p => p.id === id);
    if (projectIndex === -1) {
      return NextResponse.json(
        { error: 'Project not found' },
        { status: 404 }
      );
    }

    customProjects.splice(projectIndex, 1);
    
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete project' },
      { status: 500 }
    );
  }
}
