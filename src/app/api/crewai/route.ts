import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// GET /api/crewai - Récupérer tous les CrewAI de l'utilisateur
export async function GET(request: NextRequest) {
  try {
    // Pour l'instant, on utilise un utilisateur mock pour le développement
    const user = await db.user.findFirst()
    
    if (!user) {
      // Créer un utilisateur par défaut pour le développement
      const defaultUser = await db.user.create({
        data: {
          email: 'demo@vortexcoder.com',
          name: 'Demo User',
          role: 'ADMIN'
        }
      })
      
      const crewAIs = await db.crewAI.findMany({
        where: { userId: defaultUser.id },
        include: {
          agents: {
            orderBy: { createdAt: 'asc' }
          }
        },
        orderBy: { createdAt: 'desc' }
      })
      
      return NextResponse.json(crewAIs)
    }

    const crewAIs = await db.crewAI.findMany({
      where: { userId: user.id },
      include: {
        agents: {
          orderBy: { createdAt: 'asc' }
        }
      },
      orderBy: { createdAt: 'desc' }
    })

    return NextResponse.json(crewAIs)
  } catch (error) {
    console.error('Erreur lors de la récupération des CrewAI:', error)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}

// POST /api/crewai - Créer un nouveau CrewAI
export async function POST(request: NextRequest) {
  try {
    const user = await db.user.findFirst()
    
    if (!user) {
      const defaultUser = await db.user.create({
        data: {
          email: 'demo@vortexcoder.com',
          name: 'Demo User',
          role: 'ADMIN'
        }
      })
      
      const body = await request.json()
      const { name, description, agents } = body

      if (!name) {
        return NextResponse.json({ error: 'Le nom est requis' }, { status: 400 })
      }

      const crewAI = await db.crewAI.create({
        data: {
          name,
          description,
          userId: defaultUser.id,
          config: {},
          agents: {
            create: agents?.map((agent: any) => ({
              name: agent.name,
              icon: agent.icon || '🤖',
              role: agent.role,
              description: agent.description,
              config: agent.config || {}
            })) || []
          }
        },
        include: {
          agents: true
        }
      })

      return NextResponse.json(crewAI, { status: 201 })
    }

    const body = await request.json()
    const { name, description, agents } = body

    if (!name) {
      return NextResponse.json({ error: 'Le nom est requis' }, { status: 400 })
    }

    const crewAI = await db.crewAI.create({
      data: {
        name,
        description,
        userId: user.id,
        config: {},
        agents: {
          create: agents?.map((agent: any) => ({
            name: agent.name,
            icon: agent.icon || '🤖',
            role: agent.role,
            description: agent.description,
            config: agent.config || {}
          })) || []
        }
      },
      include: {
        agents: true
      }
    })

    return NextResponse.json(crewAI, { status: 201 })
  } catch (error) {
    console.error('Erreur lors de la création du CrewAI:', error)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}