import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// GET /api/crewai/[id] - Récupérer un CrewAI spécifique
export async function GET(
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
      },
      include: {
        agents: {
          orderBy: { createdAt: 'asc' }
        }
      }
    })

    if (!crewAI) {
      return NextResponse.json({ error: 'CrewAI non trouvé' }, { status: 404 })
    }

    return NextResponse.json(crewAI)
  } catch (error) {
    console.error('Erreur lors de la récupération du CrewAI:', error)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}

// PUT /api/crewai/[id] - Mettre à jour un CrewAI
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await db.user.findFirst()
    
    if (!user) {
      return NextResponse.json({ error: 'Utilisateur non trouvé' }, { status: 404 })
    }

    const body = await request.json()
    const { name, description, isActive, config } = body

    const crewAI = await db.crewAI.findFirst({
      where: { 
        id: params.id,
        userId: user.id 
      }
    })

    if (!crewAI) {
      return NextResponse.json({ error: 'CrewAI non trouvé' }, { status: 404 })
    }

    const updatedCrewAI = await db.crewAI.update({
      where: { id: params.id },
      data: {
        ...(name && { name }),
        ...(description !== undefined && { description }),
        ...(isActive !== undefined && { isActive }),
        ...(config && { config })
      },
      include: {
        agents: {
          orderBy: { createdAt: 'asc' }
        }
      }
    })

    return NextResponse.json(updatedCrewAI)
  } catch (error) {
    console.error('Erreur lors de la mise à jour du CrewAI:', error)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}

// DELETE /api/crewai/[id] - Supprimer un CrewAI
export async function DELETE(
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

    await db.crewAI.delete({
      where: { id: params.id }
    })

    return NextResponse.json({ message: 'CrewAI supprimé avec succès' })
  } catch (error) {
    console.error('Erreur lors de la suppression du CrewAI:', error)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}