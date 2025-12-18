import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Megaphone, Search, Filter, Pin, MessageSquare, Heart } from "lucide-react"
import Link from "next/link"

const categories = [
  { id: "all", label: "Toutes", count: 48 },
  { id: "administration", label: "Administration", count: 12 },
  { id: "studies", label: "Études", count: 15 },
  { id: "events", label: "Événements", count: 18 },
  { id: "opportunities", label: "Opportunités", count: 8 },
]

const announcements = [
  {
    id: 1,
    title: "Inscription aux examens de fin d'année",
    excerpt:
      "N'oubliez pas de vous inscrire aux examens avant le 20 janvier. La procédure se fait en ligne via votre espace étudiant.",
    content:
      "Les inscriptions aux examens de fin d'année sont maintenant ouvertes. Tous les étudiants doivent s'inscrire avant le 20 janvier 2024. Connectez-vous à votre espace personnel pour compléter votre inscription.",
    author: "Scolarité",
    authorRole: "Service des examens",
    avatar: "/admin-avatar.png",
    time: "Il y a 5h",
    date: "12 Janvier 2024",
    category: "Études",
    urgent: true,
    pinned: true,
    likes: 124,
    comments: 18,
    views: 542,
  },
  {
    id: 2,
    title: "Nouvelle cafétéria ouverte au bâtiment B",
    excerpt: "Découvrez notre nouvel espace de restauration moderne avec une offre variée et des prix étudiants.",
    content:
      "Nous sommes heureux d'annoncer l'ouverture de notre nouvelle cafétéria au bâtiment B. Elle propose une large gamme de plats, des options végétariennes et un espace convivial pour se détendre entre les cours.",
    author: "Administration",
    authorRole: "Services du campus",
    avatar: "/admin-avatar-2.png",
    time: "Il y a 2h",
    date: "13 Janvier 2024",
    category: "Administration",
    urgent: false,
    pinned: true,
    likes: 289,
    comments: 45,
    views: 891,
  },
  {
    id: 3,
    title: "Conférence Tech - Places limitées",
    excerpt: "Rencontre avec des professionnels du secteur tech. Inscription obligatoire.",
    content:
      "Rejoignez-nous pour une conférence exceptionnelle avec des leaders de l'industrie technologique. Places limitées, inscription requise.",
    author: "Bureau des Étudiants",
    authorRole: "Organisation événements",
    avatar: "/student-org-avatar.png",
    time: "Hier",
    date: "11 Janvier 2024",
    category: "Événements",
    urgent: false,
    pinned: false,
    likes: 176,
    comments: 32,
    views: 623,
  },
  {
    id: 4,
    title: "Stage d'été - Opportunités disponibles",
    excerpt: "Plusieurs entreprises partenaires recherchent des stagiaires pour l'été 2024.",
    content:
      "De nombreuses opportunités de stage sont disponibles dans diverses entreprises partenaires. Consultez la liste complète sur le portail carrières.",
    author: "Bureau des carrières",
    authorRole: "Relations entreprises",
    avatar: "/career-office-avatar.jpg",
    time: "Il y a 1 jour",
    date: "11 Janvier 2024",
    category: "Opportunités",
    urgent: false,
    pinned: false,
    likes: 203,
    comments: 67,
    views: 1024,
  },
  {
    id: 5,
    title: "Bibliothèque - Horaires étendus pendant les examens",
    excerpt: "La bibliothèque sera ouverte 24h/24 du 20 janvier au 15 février.",
    content:
      "Pour faciliter vos révisions, la bibliothèque universitaire sera accessible 24h/24 pendant la période d'examens, du 20 janvier au 15 février 2024.",
    author: "Bibliothèque Universitaire",
    authorRole: "Services de la BU",
    avatar: "/library-avatar.png",
    time: "Il y a 2 jours",
    date: "10 Janvier 2024",
    category: "Études",
    urgent: false,
    pinned: false,
    likes: 412,
    comments: 28,
    views: 876,
  },
  {
    id: 6,
    title: "Bourses d'excellence - Candidatures ouvertes",
    excerpt: "Postulez maintenant pour les bourses d'excellence 2024-2025.",
    content:
      "Les candidatures pour les bourses d'excellence sont maintenant ouvertes. Critères d'éligibilité et formulaire disponibles en ligne.",
    author: "Service des bourses",
    authorRole: "Affaires financières",
    avatar: "/finance-office-avatar.png",
    time: "Il y a 3 jours",
    date: "9 Janvier 2024",
    category: "Opportunités",
    urgent: false,
    pinned: false,
    likes: 567,
    comments: 89,
    views: 1432,
  },
  {
    id: 7,
    title: "Travaux de rénovation - Parking temporairement fermé",
    excerpt: "Le parking principal sera fermé du 15 au 22 janvier pour travaux.",
    content:
      "En raison de travaux de rénovation, le parking principal sera inaccessible du 15 au 22 janvier. Utilisez le parking secondaire près du bâtiment D.",
    author: "Services techniques",
    authorRole: "Maintenance",
    avatar: "/maintenance-avatar.png",
    time: "Il y a 4 jours",
    date: "8 Janvier 2024",
    category: "Administration",
    urgent: true,
    pinned: false,
    likes: 89,
    comments: 23,
    views: 456,
  },
  {
    id: 8,
    title: "Journée Portes Ouvertes - Recrutement de volontaires",
    excerpt: "Nous recherchons des étudiants bénévoles pour la Journée Portes Ouvertes du 25 février.",
    content:
      "Participez à la Journée Portes Ouvertes en tant que volontaire. C'est une excellente opportunité de représenter votre université et d'acquérir de l'expérience.",
    author: "Relations publiques",
    authorRole: "Communication",
    avatar: "/pr-office-avatar.jpg",
    time: "Il y a 5 jours",
    date: "7 Janvier 2024",
    category: "Événements",
    urgent: false,
    pinned: false,
    likes: 145,
    comments: 34,
    views: 589,
  },
]

export default function AnnouncementsPage() {
  const pinnedAnnouncements = announcements.filter((a) => a.pinned)
  const regularAnnouncements = announcements.filter((a) => !a.pinned)

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      <Navigation />

      <main className="container py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Megaphone className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Annonces</h1>
          </div>
          <p className="text-muted-foreground">Restez informé des dernières actualités du campus</p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Rechercher une annonce..." className="pl-10" />
          </div>
          <Button variant="outline" className="gap-2 sm:w-auto bg-transparent">
            <Filter className="h-4 w-4" />
            Filtres
          </Button>
        </div>

        {/* Categories */}
        <Tabs defaultValue="all" className="mb-8">
          <TabsList className="w-full justify-start overflow-x-auto">
            {categories.map((category) => (
              <TabsTrigger key={category.id} value={category.id} className="gap-2">
                {category.label}
                <Badge variant="secondary" className="ml-1">
                  {category.count}
                </Badge>
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Pinned Announcements */}
            {pinnedAnnouncements.length > 0 && (
              <section>
                <div className="mb-4 flex items-center gap-2">
                  <Pin className="h-5 w-5 text-primary" />
                  <h2 className="text-xl font-bold tracking-tight">Annonces épinglées</h2>
                </div>
                <div className="space-y-4">
                  {pinnedAnnouncements.map((announcement) => (
                    <Card key={announcement.id} className="transition-all hover:shadow-md border-l-4 border-l-primary">
                      <CardHeader>
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="mb-2 flex flex-wrap items-center gap-2">
                              <Badge variant="secondary">{announcement.category}</Badge>
                              {announcement.urgent && <Badge variant="destructive">Urgent</Badge>}
                            </div>
                            <CardTitle className="text-xl mb-2">
                              <Link href={`/announcements/${announcement.id}`} className="hover:text-primary">
                                {announcement.title}
                              </Link>
                            </CardTitle>
                            <CardDescription className="leading-relaxed">{announcement.excerpt}</CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      <CardFooter className="flex flex-wrap items-center justify-between gap-4 border-t pt-4">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback className="text-xs">
                              {announcement.author.substring(0, 2).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <div className="text-sm">
                            <p className="font-medium">{announcement.author}</p>
                            <p className="text-xs text-muted-foreground">{announcement.time}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <button className="flex items-center gap-1 hover:text-primary transition-colors">
                            <Heart className="h-4 w-4" />
                            <span>{announcement.likes}</span>
                          </button>
                          <div className="flex items-center gap-1">
                            <MessageSquare className="h-4 w-4" />
                            <span>{announcement.comments}</span>
                          </div>
                        </div>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              </section>
            )}

            {/* Regular Announcements */}
            <section>
              <div className="mb-4">
                <h2 className="text-xl font-bold tracking-tight">Toutes les annonces</h2>
              </div>
              <div className="space-y-4">
                {regularAnnouncements.map((announcement) => (
                  <Card key={announcement.id} className="transition-all hover:shadow-md">
                    <CardHeader>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="mb-2 flex flex-wrap items-center gap-2">
                            <Badge variant="secondary">{announcement.category}</Badge>
                            {announcement.urgent && <Badge variant="destructive">Urgent</Badge>}
                          </div>
                          <CardTitle className="text-lg mb-2">
                            <Link href={`/announcements/${announcement.id}`} className="hover:text-primary">
                              {announcement.title}
                            </Link>
                          </CardTitle>
                          <CardDescription className="leading-relaxed line-clamp-2">
                            {announcement.excerpt}
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardFooter className="flex flex-wrap items-center justify-between gap-4 border-t pt-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="text-xs">
                            {announcement.author.substring(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="text-sm">
                          <p className="font-medium">{announcement.author}</p>
                          <p className="text-xs text-muted-foreground">{announcement.time}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <button className="flex items-center gap-1 hover:text-primary transition-colors">
                          <Heart className="h-4 w-4" />
                          <span>{announcement.likes}</span>
                        </button>
                        <div className="flex items-center gap-1">
                          <MessageSquare className="h-4 w-4" />
                          <span>{announcement.comments}</span>
                        </div>
                      </div>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Statistiques</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-muted-foreground">Aujourd'hui</span>
                    <span className="font-semibold">8</span>
                  </div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-muted-foreground">Cette semaine</span>
                    <span className="font-semibold">24</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Ce mois</span>
                    <span className="font-semibold">48</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Categories Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Catégories populaires</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {categories.slice(1).map((category) => (
                    <div key={category.id} className="flex items-center justify-between">
                      <span className="text-sm">{category.label}</span>
                      <Badge variant="outline">{category.count}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Notifications Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Notifications</CardTitle>
                <CardDescription className="text-xs">Gérez vos préférences</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full bg-transparent" asChild>
                  <Link href="/settings">Configurer</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
