import { CrewAI, Agent } from '@prisma/client'

export interface CrewAIWithAgents extends CrewAI {
  agents: Agent[]
}

export interface CrewAIConfig {
  name: string
  description?: string
  agents: AgentConfig[]
}

export interface AgentConfig {
  name: string
  icon: string
  role: string
  description?: string
  config?: Record<string, any>
}

export class CrewAIService {
  /**
   * Crée une instance de CrewAI avec la configuration fournie
   */
  static async createCrewAI(config: CrewAIConfig): Promise<CrewAIWithAgents> {
    try {
      const response = await fetch('/api/crewai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config)
      })

      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      console.error('Erreur lors de la création du CrewAI:', error)
      throw error
    }
  }

  /**
   * Récupère tous les CrewAI de l'utilisateur
   */
  static async getAllCrewAIs(): Promise<CrewAIWithAgents[]> {
    try {
      const response = await fetch('/api/crewai')
      
      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      console.error('Erreur lors de la récupération des CrewAI:', error)
      throw error
    }
  }

  /**
   * Récupère un CrewAI spécifique par son ID
   */
  static async getCrewAI(id: string): Promise<CrewAIWithAgents | null> {
    try {
      const response = await fetch(`/api/crewai/${id}`)
      
      if (!response.ok) {
        if (response.status === 404) {
          return null
        }
        throw new Error(`Erreur HTTP: ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      console.error('Erreur lors de la récupération du CrewAI:', error)
      throw error
    }
  }

  /**
   * Met à jour un CrewAI
   */
  static async updateCrewAI(id: string, updates: Partial<CrewAIConfig>): Promise<CrewAIWithAgents> {
    try {
      const response = await fetch(`/api/crewai/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      })

      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      console.error('Erreur lors de la mise à jour du CrewAI:', error)
      throw error
    }
  }

  /**
   * Supprime un CrewAI
   */
  static async deleteCrewAI(id: string): Promise<void> {
    try {
      const response = await fetch(`/api/crewai/${id}`, {
        method: 'DELETE'
      })

      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`)
      }
    } catch (error) {
      console.error('Erreur lors de la suppression du CrewAI:', error)
      throw error
    }
  }

  /**
   * Ajoute un agent à un CrewAI
   */
  static async addAgentToCrewAI(crewAIId: string, agent: AgentConfig): Promise<Agent> {
    try {
      const response = await fetch(`/api/crewai/${crewAIId}/agents`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(agent)
      })

      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      console.error('Erreur lors de l\'ajout de l\'agent:', error)
      throw error
    }
  }

  /**
   * Convertit un CrewAI en format utilisable par la bibliothèque CrewAI
   */
  static formatForCrewAI(crewAI: CrewAIWithAgents): any {
    // Cette méthode prépare les données pour être utilisées avec la bibliothèque CrewAI
    return {
      name: crewAI.name,
      description: crewAI.description || '',
      agents: crewAI.agents.map(agent => ({
        name: agent.name,
        role: agent.role,
        goal: agent.description || `Exécuter les tâches de ${agent.role}`,
        backstory: `Expert en ${agent.role} avec des compétences spécialisées.`,
        config: agent.config || {}
      })),
      config: crewAI.config || {}
    }
  }

  /**
   * Configuration par défaut pour un CrewAI juridique
   */
  static getDefaultLegalCrewAI(): CrewAIConfig {
    return {
      name: "Équipe Juridique Complète",
      description: "CrewAI spécialisé dans les tâches juridiques et administratives",
      agents: [
        { name: "LikeJust", icon: "🧭", role: "Chef orchestrateur, supervise la matrice", description: "Orchestre l'ensemble des agents et coordonne les tâches" },
        { name: "Jurisix", icon: "⚖️", role: "Expert en droit civil et conformité", description: "Spécialiste du droit civil et de la conformité légale" },
        { name: "Lexoria", icon: "📜", role: "Rédaction de contrats et documents légaux", description: "Rédige des contrats et documents juridiques" },
        { name: "Civitas", icon: "🏛️", role: "Relations administratives et gestion publique", description: "Gère les relations avec l'administration" },
        { name: "Notarex", icon: "🖋️", role: "Expert notarial et authentification", description: "Expert en actes notariaux et authentification" },
        { name: "Fiscalis", icon: "💰", role: "Conseiller fiscal et gestion comptable", description: "Conseille en fiscalité et gestion comptable" },
        { name: "Urbanis", icon: "🏗️", role: "Gestion urbanisme et aménagement", description: "Spécialiste en urbanisme et aménagement" },
        { name: "Mediatus", icon: "🤝", role: "Médiation, arbitrage et résolution de conflits", description: "Médiateur et arbitre pour la résolution de conflits" },
        { name: "Docaris", icon: "📂", role: "Gestion documentaire et archivage", description: "Gère les documents et l'archivage" },
        { name: "Sigilla", icon: "🔐", role: "Sécurité des données et confidentialité", description: "Expert en sécurité des données et confidentialité" }
      ]
    }
  }

  /**
   * Configuration par défaut pour un CrewAI vétérinaire
   */
  static getDefaultVeterinaryCrewAI(): CrewAIConfig {
    return {
      name: "Équipe Vétérinaire Spécialisée",
      description: "CrewAI spécialisé dans les soins vétérinaires et la toxicologie",
      agents: [
        { name: "LikeJust", icon: "🧭", role: "Chef orchestrateur, supervise la matrice", description: "Orchestre l'ensemble des agents et coordonne les tâches" },
        { name: "Vetrix", icon: "🐾", role: "Expert vétérinaire généraliste", description: "Vétérinaire généraliste pour animaux" },
        { name: "VetoSix", icon: "🧪", role: "Expert en toxicologie vétérinaire", description: "Spécialiste en toxicologie vétérinaire" },
        { name: "Docaris", icon: "📂", role: "Gestion documentaire et archivage", description: "Gère les dossiers médicaux et l'archivage" },
        { name: "Numerix", icon: "🔢", role: "Calculs, statistiques et prévisions", description: "Analyse les données médicales et les statistiques" },
        { name: "Technora", icon: "💻", role: "Support technique et solutions numériques", description: "Gère les systèmes informatiques vétérinaires" }
      ]
    }
  }

  /**
   * Configuration par défaut pour un CrewAI business
   */
  static getDefaultBusinessCrewAI(): CrewAIConfig {
    return {
      name: "Équipe Business Stratégique",
      description: "CrewAI spécialisé dans la gestion d'entreprise et la stratégie",
      agents: [
        { name: "LikeJust", icon: "🧭", role: "Chef orchestrateur, supervise la matrice", description: "Orchestre l'ensemble des agents et coordonne les tâches" },
        { name: "Stratega", icon: "📊", role: "Analyse stratégique et planification", description: "Analyste stratégique et planificateur" },
        { name: "Fiscalis", icon: "💰", role: "Conseiller fiscal et gestion comptable", description: "Conseille en fiscalité et gestion comptable" },
        { name: "Logistia", icon: "🚚", role: "Organisation logistique et opérations", description: "Organisation logistique et gestion des opérations" },
        { name: "Oraclia", icon: "🔮", role: "Analyse prospective et tendances futures", description: "Analyse prospective et tendances futures" },
        { name: "Numerix", icon: "🔢", role: "Calculs, statistiques et prévisions", description: "Spécialiste en calculs et statistiques" },
        { name: "Technora", icon: "💻", role: "Support technique et solutions numériques", description: "Support technique et solutions numériques" }
      ]
    }
  }
}