import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// POST /api/crewai/[id]/agents - Ajouter un agent à un CrewAI
export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await db.user.findFirst()
    
    if (!user) {
      return NextResponse.json({ error: 'Utilisateur non trouvé' }, { status: 404 })
    }

    const crewAI = await db.crewAI.findFirst({
      where: { 
        id: params.id,
        userId: user.id 
      }
    })

    if (!crewAI) {
      return NextResponse.json({ error: 'CrewAI non trouvé' }, { status: 404 })
    }

    const body = await request.json()
    const { name, icon, role, description, config } = body

    if (!name || !role) {
      return NextResponse.json({ error: 'Le nom et le rôle sont requis' }, { status: 400 })
    }

    const agent = await db.agent.create({
      data: {
        name,
        icon: icon || '🤖',
        role,
        description,
        config: config || {},
        crewAIId: params.id
      }
    })

    return NextResponse.json(agent, { status: 201 })
  } catch (error) {
    console.error('Erreur lors de la création de l\'agent:', error)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}