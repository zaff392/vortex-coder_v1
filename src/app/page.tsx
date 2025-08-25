'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { 
  Brain, 
  Cpu, 
  Settings, 
  Zap, 
  Network, 
  MessageSquare, 
  Code, 
  Palette,
  Play,
  Pause,
  Square,
  HelpCircle,
  User,
  LogOut,
  Plus,
  Trash2,
  Users
} from 'lucide-react'
import AuthModal from '@/components/auth-modal'
import CrewAIManager from '@/components/crewai-manager'

const predefinedPrompts = [
  {
    id: 1,
    title: "Analyse de code",
    description: "Analyser et optimiser un code source",
    prompt: "Analyse ce code et identifie les optimisations possibles en termes de performance et de lisibilité."
  },
  {
    id: 2,
    title: "Génération d'API",
    description: "Créer une API REST complète",
    prompt: "Génère une API REST complète avec authentification, validation et documentation pour une application de gestion d'utilisateurs."
  },
  {
    id: 3,
    title: "Documentation technique",
    description: "Rédiger une documentation technique",
    prompt: "Rédige une documentation technique complète pour ce projet, incluant l'architecture, les API et les guides d'utilisation."
  },
  {
    id: 4,
    title: "Debugging",
    description: "Identifier et corriger des bugs",
    prompt: "Identifie les bugs potentiels dans ce code et propose des solutions pour les corriger."
  },
  {
    id: 5,
    title: "Architecture système",
    description: "Concevoir une architecture système",
    prompt: "Conçois une architecture système scalable pour une application qui doit gérer des millions d'utilisateurs."
  }
]

const mockAgents = [
  {
    id: 1,
    name: "Code Analyzer",
    status: "active",
    type: "analysis",
    progress: 75,
    description: "Spécialisé dans l'analyse de code et l'optimisation"
  },
  {
    id: 2,
    name: "API Generator",
    status: "idle",
    type: "generation",
    progress: 0,
    description: "Génère des API REST complètes et documentées"
  },
  {
    id: 3,
    name: "Debug Master",
    status: "processing",
    type: "debugging",
    progress: 45,
    description: "Expert en identification et correction de bugs"
  }
]

export default function VortexCoder() {
  const [selectedPrompt, setSelectedPrompt] = useState('')
  const [customPrompt, setCustomPrompt] = useState('')
  const [selectedAgent, setSelectedAgent] = useState('')
  const [agents, setAgents] = useState(mockAgents)
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false)
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  const [isCrewAIManagerOpen, setIsCrewAIManagerOpen] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState<{ email: string; username: string } | null>(null)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500'
      case 'processing': return 'bg-yellow-500'
      case 'idle': return 'bg-gray-500'
      default: return 'bg-gray-500'
    }
  }

  const handleAgentAction = (agentId: number, action: string) => {
    setAgents(agents.map(agent => {
      if (agent.id === agentId) {
        switch (action) {
          case 'start':
            return { ...agent, status: 'active', progress: 0 }
          case 'pause':
            return { ...agent, status: 'idle', progress: agent.progress }
          case 'stop':
            return { ...agent, status: 'idle', progress: 0 }
          default:
            return agent
        }
      }
      return agent
    }))
  }

  const handleLogin = (email: string, username: string) => {
    setIsAuthenticated(true)
    setUser({ email, username })
    setIsAuthModalOpen(false)
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setUser(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900 text-white">
      {/* En-tête immersif */}
      <header className="relative overflow-hidden bg-black/30 backdrop-blur-sm border-b border-purple-500/20">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20 animate-pulse"></div>
        <div className="relative container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="absolute inset-0 bg-purple-500 rounded-full blur-xl opacity-50 animate-pulse"></div>
                <Brain className="relative h-10 w-10 text-purple-400" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Vortex Coder
                </h1>
                <p className="text-purple-300 text-sm">Plateforme de pilotage d'agents IA</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <TooltipProvider>
                {isAuthenticated ? (
                  <>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon" className="text-purple-300 hover:text-white hover:bg-purple-500/20">
                          <div className="relative">
                            <div className="absolute inset-0 bg-purple-500 rounded-full blur-xl opacity-50"></div>
                            <User className="relative h-5 w-5" />
                          </div>
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Profil: {user?.username}</p>
                      </TooltipContent>
                    </Tooltip>
                    
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="text-purple-300 hover:text-white hover:bg-purple-500/20"
                          onClick={() => setIsAdminPanelOpen(true)}
                        >
                          <Settings className="h-5 w-5" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Administration</p>
                      </TooltipContent>
                    </Tooltip>
                    
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="text-purple-300 hover:text-white hover:bg-purple-500/20"
                          onClick={() => setIsCrewAIManagerOpen(true)}
                        >
                          <Users className="h-5 w-5" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Gestion des CrewAI</p>
                      </TooltipContent>
                    </Tooltip>
                    
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="text-purple-300 hover:text-white hover:bg-purple-500/20"
                          onClick={handleLogout}
                        >
                          <LogOut className="h-5 w-5" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Déconnexion</p>
                      </TooltipContent>
                    </Tooltip>
                  </>
                ) : (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="text-purple-300 hover:text-white hover:bg-purple-500/20"
                        onClick={() => setIsAuthModalOpen(true)}
                      >
                        <User className="h-5 w-5" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Se connecter</p>
                    </TooltipContent>
                  </Tooltip>
                )}
              </TooltipProvider>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {!isAuthenticated ? (
          <div className="text-center space-y-8">
            <div className="max-w-2xl mx-auto">
              <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
                Bienvenue dans Vortex Coder
              </h2>
              <p className="text-xl text-purple-300 mb-8">
                La plateforme révolutionnaire pour piloter des agents d'intelligence artificielle
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <Card className="bg-black/30 border-purple-500/20 backdrop-blur-sm">
                  <CardContent className="p-6 text-center">
                    <Brain className="h-12 w-12 mx-auto mb-4 text-purple-400" />
                    <h3 className="text-lg font-semibold text-purple-300 mb-2">Agents IA Intelligents</h3>
                    <p className="text-purple-200 text-sm">Pilotez plusieurs agents IA spécialisés pour différentes tâches</p>
                  </CardContent>
                </Card>
                <Card className="bg-black/30 border-purple-500/20 backdrop-blur-sm">
                  <CardContent className="p-6 text-center">
                    <Zap className="h-12 w-12 mx-auto mb-4 text-yellow-400" />
                    <h3 className="text-lg font-semibold text-purple-300 mb-2">Performance Optimale</h3>
                    <p className="text-purple-200 text-sm">Exécution rapide et efficace des tâches complexes</p>
                  </CardContent>
                </Card>
                <Card className="bg-black/30 border-purple-500/20 backdrop-blur-sm">
                  <CardContent className="p-6 text-center">
                    <Network className="h-12 w-12 mx-auto mb-4 text-green-400" />
                    <h3 className="text-lg font-semibold text-purple-300 mb-2">Communication Temps Réel</h3>
                    <p className="text-purple-200 text-sm">Suivez l'état de vos agents en temps réel</p>
                  </CardContent>
                </Card>
              </div>
              <Button 
                className="bg-purple-600 hover:bg-purple-700 text-lg px-8 py-4"
                onClick={() => setIsAuthModalOpen(true)}
              >
                <User className="h-5 w-5 mr-2" />
                Commencer maintenant
              </Button>
            </div>
          </div>
        ) : (
          <Tabs defaultValue="agents" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-black/20 border border-purple-500/20">
            <TabsTrigger value="agents" className="data-[state=active]:bg-purple-600/50">
              <Cpu className="h-4 w-4 mr-2" />
              Agents IA
            </TabsTrigger>
            <TabsTrigger value="prompts" className="data-[state=active]:bg-purple-600/50">
              <MessageSquare className="h-4 w-4 mr-2" />
              Prompts
            </TabsTrigger>
            <TabsTrigger value="console" className="data-[state=active]:bg-purple-600/50">
              <Code className="h-4 w-4 mr-2" />
              Console
            </TabsTrigger>
          </TabsList>

          <TabsContent value="agents" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {agents.map((agent) => (
                <Card key={agent.id} className="bg-black/30 border-purple-500/20 backdrop-blur-sm">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-purple-300 flex items-center">
                        <Brain className="h-5 w-5 mr-2" />
                        {agent.name}
                      </CardTitle>
                      <div className={`w-3 h-3 rounded-full ${getStatusColor(agent.status)}`}></div>
                    </div>
                    <CardDescription className="text-purple-200">
                      {agent.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-purple-300">Progression</span>
                        <span className="text-purple-300">{agent.progress}%</span>
                      </div>
                      <Progress value={agent.progress} className="h-2 bg-purple-900/50" />
                    </div>
                    
                    <div className="flex space-x-2">
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button 
                              size="sm" 
                              className="bg-green-600 hover:bg-green-700 flex-1"
                              onClick={() => handleAgentAction(agent.id, 'start')}
                              disabled={agent.status === 'active'}
                            >
                              <Play className="h-4 w-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Démarrer l'agent</p>
                          </TooltipContent>
                        </Tooltip>
                        
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button 
                              size="sm" 
                              variant="outline"
                              className="border-yellow-500/50 text-yellow-400 hover:bg-yellow-500/20 flex-1"
                              onClick={() => handleAgentAction(agent.id, 'pause')}
                              disabled={agent.status !== 'active'}
                            >
                              <Pause className="h-4 w-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Pause</p>
                          </TooltipContent>
                        </Tooltip>
                        
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button 
                              size="sm" 
                              variant="outline"
                              className="border-red-500/50 text-red-400 hover:bg-red-500/20 flex-1"
                              onClick={() => handleAgentAction(agent.id, 'stop')}
                            >
                              <Square className="h-4 w-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Arrêter</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                  </CardContent>
                </Card>
              ))}
              
              {/* Carte pour ajouter un nouvel agent */}
              <Card className="bg-black/30 border-purple-500/20 backdrop-blur-sm border-dashed">
                <CardContent className="flex flex-col items-center justify-center h-full py-12">
                  <Plus className="h-12 w-12 text-purple-400 mb-4" />
                  <p className="text-purple-300 text-center mb-4">Ajouter un nouvel agent IA</p>
                  <Button className="bg-purple-600 hover:bg-purple-700">
                    <Plus className="h-4 w-4 mr-2" />
                    Créer un agent
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="prompts" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-black/30 border-purple-500/20 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-purple-300">Prompts prédéfinis</CardTitle>
                  <CardDescription className="text-purple-200">
                    Sélectionnez un prompt prédéfini pour démarrer rapidement
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {predefinedPrompts.map((prompt) => (
                    <div 
                      key={prompt.id}
                      className={`p-4 rounded-lg border cursor-pointer transition-all ${
                        selectedPrompt === prompt.prompt 
                          ? 'border-purple-500 bg-purple-500/20' 
                          : 'border-purple-500/20 hover:border-purple-500/50 hover:bg-purple-500/10'
                      }`}
                      onClick={() => setSelectedPrompt(prompt.prompt)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-purple-300">{prompt.title}</h3>
                        <Badge variant="outline" className="border-purple-500/50 text-purple-300">
                          {prompt.type}
                        </Badge>
                      </div>
                      <p className="text-sm text-purple-200">{prompt.description}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="bg-black/30 border-purple-500/20 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-purple-300">Éditeur de prompt</CardTitle>
                  <CardDescription className="text-purple-200">
                    Personnalisez votre prompt ou créez-en un nouveau
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Textarea
                    placeholder="Entrez votre prompt ici..."
                    value={selectedPrompt || customPrompt}
                    onChange={(e) => {
                      if (selectedPrompt) {
                        setSelectedPrompt('')
                        setCustomPrompt(e.target.value)
                      } else {
                        setCustomPrompt(e.target.value)
                      }
                    }}
                    className="min-h-[200px] bg-black/20 border-purple-500/20 text-white placeholder-purple-400/50"
                  />
                  
                  <div className="flex space-x-2">
                    <Select value={selectedAgent} onValueChange={setSelectedAgent}>
                      <SelectTrigger className="bg-black/20 border-purple-500/20 text-white">
                        <SelectValue placeholder="Sélectionner un agent" />
                      </SelectTrigger>
                      <SelectContent className="bg-black/90 border-purple-500/20">
                        {agents.map((agent) => (
                          <SelectItem key={agent.id} value={agent.id.toString()}>
                            {agent.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    
                    <Button className="bg-purple-600 hover:bg-purple-700 flex-1">
                      <Zap className="h-4 w-4 mr-2" />
                      Exécuter
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="console" className="space-y-6">
            <Card className="bg-black/30 border-purple-500/20 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-purple-300">Console de sortie</CardTitle>
                <CardDescription className="text-purple-200">
                  Résultats et logs des agents IA
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-black/50 border border-purple-500/20 rounded-lg p-4 font-mono text-sm space-y-2 max-h-96 overflow-y-auto">
                  <div className="text-green-400">[12:34:56] System: Vortex Coder initialisé</div>
                  <div className="text-blue-400">[12:34:57] Agent 'Code Analyzer' démarré</div>
                  <div className="text-yellow-400">[12:34:58] Analyse du code en cours...</div>
                  <div className="text-purple-400">[12:35:01] Optimisation des performances détectée</div>
                  <div className="text-green-400">[12:35:02] Analyse terminée avec succès</div>
                  <Separator className="my-2 bg-purple-500/20" />
                  <div className="text-purple-300">Prêt à recevoir de nouvelles commandes...</div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
        )}
      </main>

      {/* Panneau d'administration - seulement pour les utilisateurs authentifiés */}
      {isAuthenticated && (
        <Dialog open={isAdminPanelOpen} onOpenChange={setIsAdminPanelOpen}>
          <DialogContent className="bg-black/90 border-purple-500/20 text-white max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-purple-300 flex items-center">
                <Settings className="h-5 w-5 mr-2" />
                Administration
              </DialogTitle>
              <DialogDescription className="text-purple-200">
                Gérez les API et les thèmes de l'application
              </DialogDescription>
            </DialogHeader>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-purple-300 mb-4">Configuration des API</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm text-purple-200">Clé API principale</label>
                  <Input 
                    placeholder="Entrez votre clé API" 
                    className="bg-black/20 border-purple-500/20 text-white placeholder-purple-400/50"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-purple-200">URL du serveur WebSocket</label>
                  <Input 
                    placeholder="ws://localhost:8080" 
                    className="bg-black/20 border-purple-500/20 text-white placeholder-purple-400/50"
                  />
                </div>
              </div>
            </div>
            
            <Separator className="bg-purple-500/20" />
            
            <div>
              <h3 className="text-lg font-semibold text-purple-300 mb-4">Orchestration CrewAI</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-lg bg-black/20 border border-purple-500/20">
                  <div>
                    <h4 className="text-purple-300 font-medium">Gestion des CrewAI</h4>
                    <p className="text-purple-200 text-sm">Configurez vos équipes d'agents IA spécialisés</p>
                  </div>
                  <Button 
                    className="bg-purple-600 hover:bg-purple-700"
                    onClick={() => setIsCrewAIManagerOpen(true)}
                  >
                    <Users className="h-4 w-4 mr-2" />
                    Gérer
                  </Button>
                </div>
              </div>
            </div>
            
            <Separator className="bg-purple-500/20" />
            
            <div>
              <h3 className="text-lg font-semibold text-purple-300 mb-4">Thèmes graphiques</h3>
              <div className="grid grid-cols-2 gap-4">
                <Card className="bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900 border-purple-500/20 cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <Palette className="h-8 w-8 mx-auto mb-2 text-purple-400" />
                    <p className="text-sm font-medium">Cyberpunk</p>
                  </CardContent>
                </Card>
                <Card className="bg-gradient-to-br from-gray-800 via-blue-900 to-gray-900 border-blue-500/20 cursor-pointer opacity-50">
                  <CardContent className="p-4 text-center">
                    <Palette className="h-8 w-8 mx-auto mb-2 text-blue-400" />
                    <p className="text-sm font-medium">Néon</p>
                  </CardContent>
                </Card>
              </div>
            </div>
            
            <div className="flex justify-end space-x-2">
              <Button 
                variant="outline" 
                className="border-purple-500/50 text-purple-300 hover:bg-purple-500/20"
                onClick={() => setIsAdminPanelOpen(false)}
              >
                Annuler
              </Button>
              <Button className="bg-purple-600 hover:bg-purple-700">
                Sauvegarder
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
      )}

      {/* Modal d'authentification */}
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
      />

      {/* Gestionnaire de CrewAI */}
      <CrewAIManager 
        isOpen={isCrewAIManagerOpen} 
        onClose={() => setIsCrewAIManagerOpen(false)} 
      />
    </div>
  )
}