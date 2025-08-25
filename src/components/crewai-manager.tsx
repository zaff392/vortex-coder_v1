'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { Switch } from '@/components/ui/switch'
import { Separator } from '@/components/ui/separator'
import { 
  Settings, 
  Plus, 
  Edit, 
  Trash2, 
  Users, 
  Bot, 
  Save,
  X,
  GripVertical,
  ToggleLeft,
  ToggleRight
} from 'lucide-react'

interface Agent {
  id: string
  name: string
  icon: string
  role: string
  description?: string
  isActive: boolean
  config?: any
}

interface CrewAI {
  id: string
  name: string
  description?: string
  isActive: boolean
  config: any
  agents: Agent[]
}

const defaultAgents = [
  { name: "LikeJust", icon: "🧭", role: "Chef orchestrateur, supervise la matrice", description: "Orchestre l'ensemble des agents et coordonne les tâches" },
  { name: "Jurisix", icon: "⚖️", role: "Expert en droit civil et conformité", description: "Spécialiste du droit civil et de la conformité légale" },
  { name: "Lexoria", icon: "📜", role: "Rédaction de contrats et documents légaux", description: "Rédige des contrats et documents juridiques" },
  { name: "Civitas", icon: "🏛️", role: "Relations administratives et gestion publique", description: "Gère les relations avec l'administration" },
  { name: "Notarex", icon: "🖋️", role: "Expert notarial et authentification", description: "Expert en actes notariaux et authentification" },
  { name: "Fiscalis", icon: "💰", role: "Conseiller fiscal et gestion comptable", description: "Conseille en fiscalité et gestion comptable" },
  { name: "Urbanis", icon: "🏗️", role: "Gestion urbanisme et aménagement", description: "Spécialiste en urbanisme et aménagement" },
  { name: "Mediatus", icon: "🤝", role: "Médiation, arbitrage et résolution de conflits", description: "Médiateur et arbitre pour la résolution de conflits" },
  { name: "Docaris", icon: "📂", role: "Gestion documentaire et archivage", description: "Gère les documents et l'archivage" },
  { name: "Sigilla", icon: "🔐", role: "Sécurité des données et confidentialité", description: "Expert en sécurité des données et confidentialité" },
  { name: "Stratega", icon: "📊", role: "Analyse stratégique et planification", description: "Analyste stratégique et planificateur" },
  { name: "Technora", icon: "💻", role: "Support technique et solutions numériques", description: "Support technique et solutions numériques" },
  { name: "Praetorix", icon: "🛡️", role: "Gestion des risques et conformité juridique", description: "Gestion des risques et conformité juridique" },
  { name: "Archivon", icon: "🗄️", role: "Historique, veille et traçabilité", description: "Gestion de l'historique et de la traçabilité" },
  { name: "Opterra", icon: "🌍", role: "Environnement, normes et durabilité", description: "Expert en environnement et développement durable" },
  { name: "Numerix", icon: "🔢", role: "Calculs, statistiques et prévisions", description: "Spécialiste en calculs et statistiques" },
  { name: "Logistia", icon: "🚚", role: "Organisation logistique et opérations", description: "Organisation logistique et gestion des opérations" },
  { name: "Vocalis", icon: "🎙️", role: "Interface vocale et multilingue", description: "Interface vocale et support multilingue" },
  { name: "Didacta", icon: "📘", role: "Formation, pédagogie et vulgarisation", description: "Formation et vulgarisation pédagogique" },
  { name: "Oraclia", icon: "🔮", role: "Analyse prospective et tendances futures", description: "Analyse prospective et tendances futures" },
  { name: "Vetrix", icon: "🐾", role: "Expert vétérinaire généraliste", description: "Vétérinaire généraliste pour animaux" },
  { name: "VetoSix", icon: "🧪", role: "Expert en toxicologie vétérinaire", description: "Spécialiste en toxicologie vétérinaire" }
]

interface CrewAIManagerProps {
  isOpen: boolean
  onClose: () => void
}

export default function CrewAIManager({ isOpen, onClose }: CrewAIManagerProps) {
  const [crewAIs, setCrewAIs] = useState<CrewAI[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isCreating, setIsCreating] = useState(false)
  const [editingCrewAI, setEditingCrewAI] = useState<CrewAI | null>(null)
  const [newCrewAI, setNewCrewAI] = useState({
    name: '',
    description: '',
    agents: defaultAgents
  })

  useEffect(() => {
    if (isOpen) {
      loadCrewAIs()
    }
  }, [isOpen])

  const loadCrewAIs = async () => {
    try {
      setIsLoading(true)
      const response = await fetch('/api/crewai')
      if (response.ok) {
        const data = await response.json()
        setCrewAIs(data)
      }
    } catch (error) {
      console.error('Erreur lors du chargement des CrewAI:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const createCrewAI = async () => {
    try {
      const response = await fetch('/api/crewai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newCrewAI)
      })

      if (response.ok) {
        await loadCrewAIs()
        setIsCreating(false)
        setNewCrewAI({
          name: '',
          description: '',
          agents: defaultAgents
        })
      }
    } catch (error) {
      console.error('Erreur lors de la création du CrewAI:', error)
    }
  }

  const updateCrewAI = async (crewAI: CrewAI) => {
    try {
      const response = await fetch(`/api/crewai/${crewAI.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: crewAI.name,
          description: crewAI.description,
          isActive: crewAI.isActive,
          config: crewAI.config
        })
      })

      if (response.ok) {
        await loadCrewAIs()
        setEditingCrewAI(null)
      }
    } catch (error) {
      console.error('Erreur lors de la mise à jour du CrewAI:', error)
    }
  }

  const deleteCrewAI = async (id: string) => {
    try {
      const response = await fetch(`/api/crewai/${id}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        await loadCrewAIs()
      }
    } catch (error) {
      console.error('Erreur lors de la suppression du CrewAI:', error)
    }
  }

  const toggleCrewAIStatus = async (crewAI: CrewAI) => {
    const updatedCrewAI = { ...crewAI, isActive: !crewAI.isActive }
    await updateCrewAI(updatedCrewAI)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-black/90 border-purple-500/20 text-white max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-purple-300 flex items-center text-2xl">
            <Users className="h-6 w-6 mr-2" />
            Gestion des CrewAI
          </DialogTitle>
          <DialogDescription className="text-purple-200">
            Configurez et gérez vos équipes d'agents IA pour l'orchestration des tâches
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* En-tête avec bouton de création */}
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-semibold text-purple-300">Vos CrewAI</h3>
              <p className="text-sm text-purple-200">Gérez vos équipes d'agents IA spécialisés</p>
            </div>
            <Button 
              className="bg-purple-600 hover:bg-purple-700"
              onClick={() => setIsCreating(true)}
            >
              <Plus className="h-4 w-4 mr-2" />
              Nouveau CrewAI
            </Button>
          </div>

          {/* Formulaire de création */}
          {isCreating && (
            <Card className="bg-black/30 border-purple-500/20">
              <CardHeader>
                <CardTitle className="text-purple-300">Créer un nouveau CrewAI</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm text-purple-300">Nom</label>
                    <Input
                      value={newCrewAI.name}
                      onChange={(e) => setNewCrewAI({ ...newCrewAI, name: e.target.value })}
                      placeholder="Nom du CrewAI"
                      className="bg-black/20 border-purple-500/20 text-white placeholder-purple-400/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-purple-300">Description</label>
                    <Input
                      value={newCrewAI.description}
                      onChange={(e) => setNewCrewAI({ ...newCrewAI, description: e.target.value })}
                      placeholder="Description du CrewAI"
                      className="bg-black/20 border-purple-500/20 text-white placeholder-purple-400/50"
                    />
                  </div>
                </div>
                
                <div className="flex justify-end space-x-2">
                  <Button 
                    variant="outline" 
                    className="border-purple-500/50 text-purple-300 hover:bg-purple-500/20"
                    onClick={() => setIsCreating(false)}
                  >
                    <X className="h-4 w-4 mr-2" />
                    Annuler
                  </Button>
                  <Button 
                    className="bg-purple-600 hover:bg-purple-700"
                    onClick={createCrewAI}
                    disabled={!newCrewAI.name}
                  >
                    <Save className="h-4 w-4 mr-2" />
                    Créer
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Liste des CrewAI */}
          {isLoading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500 mx-auto"></div>
              <p className="text-purple-300 mt-2">Chargement des CrewAI...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {crewAIs.map((crewAI) => (
                <Card key={crewAI.id} className="bg-black/30 border-purple-500/20">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Bot className="h-5 w-5 text-purple-400" />
                        <CardTitle className="text-purple-300">{crewAI.name}</CardTitle>
                        <Badge 
                          variant={crewAI.isActive ? "default" : "secondary"}
                          className={crewAI.isActive ? "bg-green-600" : "bg-gray-600"}
                        >
                          {crewAI.isActive ? "Actif" : "Inactif"}
                        </Badge>
                      </div>
                      <div className="flex items-center space-x-2">
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="text-purple-300 hover:text-white hover:bg-purple-500/20"
                                onClick={() => toggleCrewAIStatus(crewAI)}
                              >
                                {crewAI.isActive ? (
                                  <ToggleRight className="h-4 w-4" />
                                ) : (
                                  <ToggleLeft className="h-4 w-4" />
                                )}
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>{crewAI.isActive ? "Désactiver" : "Activer"}</p>
                            </TooltipContent>
                          </Tooltip>
                          
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="text-purple-300 hover:text-white hover:bg-purple-500/20"
                                onClick={() => setEditingCrewAI(crewAI)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Modifier</p>
                            </TooltipContent>
                          </Tooltip>
                          
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="text-red-400 hover:text-red-300 hover:bg-red-500/20"
                                onClick={() => deleteCrewAI(crewAI.id)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Supprimer</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                    </div>
                    {crewAI.description && (
                      <CardDescription className="text-purple-200">
                        {crewAI.description}
                      </CardDescription>
                    )}
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-purple-300">Agents ({crewAI.agents.length})</span>
                        <Badge variant="outline" className="border-purple-500/50 text-purple-300">
                          {crewAI.agents.filter(a => a.isActive).length} actifs
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                        {crewAI.agents.slice(0, 6).map((agent) => (
                          <div
                            key={agent.id}
                            className="flex items-center space-x-2 p-2 rounded bg-black/20 border border-purple-500/20"
                          >
                            <span className="text-lg">{agent.icon}</span>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-medium text-purple-300 truncate">
                                {agent.name}
                              </p>
                              <p className="text-xs text-purple-400 truncate">
                                {agent.role}
                              </p>
                            </div>
                          </div>
                        ))}
                        {crewAI.agents.length > 6 && (
                          <div className="flex items-center justify-center p-2 rounded bg-black/20 border border-purple-500/20">
                            <span className="text-xs text-purple-400">
                              +{crewAI.agents.length - 6} plus
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {crewAIs.length === 0 && !isLoading && !isCreating && (
            <Card className="bg-black/30 border-purple-500/20 border-dashed">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Users className="h-12 w-12 text-purple-400 mb-4" />
                <p className="text-purple-300 text-center mb-4">
                  Aucun CrewAI configuré
                </p>
                <p className="text-purple-200 text-center text-sm mb-4">
                  Créez votre première équipe d'agents IA pour commencer à orchestrer des tâches complexes
                </p>
                <Button 
                  className="bg-purple-600 hover:bg-purple-700"
                  onClick={() => setIsCreating(true)}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Créer un CrewAI
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}