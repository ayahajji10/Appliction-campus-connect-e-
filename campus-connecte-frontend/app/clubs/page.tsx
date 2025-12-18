import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Users, Search, Filter, TrendingUp, Star } from "lucide-react"
import Link from "next/link"

const categories = [
  { id: "all", label: "Tous", count: 42 },
  { id: "tech", label: "Tech", count: 8 },
  { id: "art", label: "Art & Culture", count: 12 },
  { id: "sport", label: "Sport", count: 9 },
  { id: "business", label: "Business", count: 6 },
  { id: "science", label: "Science", count: 7 },
]

const clubs = [
  {
    id: 1,
    name: "Club Développement",
    category: "Tech",
    members: 142,
    image: "/coding-club.jpg",
    description: "Apprenez à coder et créez des projets innovants ensemble. Organisez des hackathons et workshops.",
    tags: ["Programmation", "Web", "AI"],
    trending: true,
    featured: true,
  },
  {
    id: 2,
    name: "Club Photographie",
    category: "Art",
    members: 89,
    image: "/photography-club.png",
    description: "Capturez les moments et perfectionnez votre art de la photographie avec des sorties régulières.",
    tags: ["Photo", "Créativité", "Exposition"],
    trending: false,
    featured: true,
  },
  {
    id: 3,
    name: "Club Entrepreneuriat",
    category: "Business",
    members: 67,
    image: "/business-club.jpg",
    description: "Transformez vos idées en projets concrets et développez votre esprit d'entreprise.",
    tags: ["Startup", "Innovation", "Pitch"],
    trending: true,
    featured: true,
  },
  {
    id: 4,
    name: "Club Robotique",
    category: "Tech",
    members: 54,
    image: "/robot-workshop.jpg",
    description: "Construisez et programmez des robots pour participer à des compétitions nationales.",
    tags: ["Robot", "Arduino", "Compétition"],
    trending: false,
    featured: false,
  },
  {
    id: 5,
    name: "Club Théâtre",
    category: "Art",
    members: 73,
    image: "/theater-stage-performance.jpg",
    description: "Montez sur scène et exprimez votre créativité à travers le théâtre et l'improvisation.",
    tags: ["Théâtre", "Spectacle", "Impro"],
    trending: false,
    featured: false,
  },
  {
    id: 6,
    name: "Club Basketball",
    category: "Sport",
    members: 98,
    image: "/basketball-court-game.png",
    description: "Rejoignez notre équipe et participez aux tournois inter-universitaires.",
    tags: ["Basketball", "Sport", "Équipe"],
    trending: true,
    featured: false,
  },
  {
    id: 7,
    name: "Club Écologie",
    category: "Science",
    members: 61,
    image: "/ecology-environment-nature.jpg",
    description: "Agissez pour l'environnement et organisez des actions écologiques sur le campus.",
    tags: ["Environnement", "Durable", "Action"],
    trending: false,
    featured: false,
  },
  {
    id: 8,
    name: "Club Finance",
    category: "Business",
    members: 45,
    image: "/finance-investment-stock-market.jpg",
    description: "Découvrez le monde de la finance, l'investissement et la gestion de portefeuille.",
    tags: ["Finance", "Investissement", "Bourse"],
    trending: false,
    featured: false,
  },
  {
    id: 9,
    name: "Club Musique",
    category: "Art",
    members: 112,
    image: "/music-band-instruments.jpg",
    description: "Formez un groupe, répétez ensemble et donnez des concerts sur le campus.",
    tags: ["Musique", "Concert", "Jam"],
    trending: true,
    featured: false,
  },
]

export default function ClubsPage() {
  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      <Navigation />

      <main className="container py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold tracking-tight md:text-4xl">Découvrez les clubs</h1>
          <p className="text-muted-foreground">Rejoignez une communauté passionnée qui partage vos intérêts</p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Rechercher un club..." className="pl-10" />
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

        {/* Featured Clubs */}
        <section className="mb-12">
          <div className="mb-6 flex items-center gap-2">
            <Star className="h-5 w-5 text-accent" />
            <h2 className="text-2xl font-bold tracking-tight">Clubs en vedette</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {clubs
              .filter((club) => club.featured)
              .map((club) => (
                <Card key={club.id} className="flex flex-col overflow-hidden transition-all hover:shadow-lg">
                  <div className="relative aspect-video w-full overflow-hidden bg-muted">
                    <img
                      src={club.image || "/placeholder.svg"}
                      alt={club.name}
                      className="h-full w-full object-cover transition-transform hover:scale-105"
                    />
                    {club.trending && (
                      <Badge className="absolute right-3 top-3 gap-1 bg-accent text-accent-foreground">
                        <TrendingUp className="h-3 w-3" />
                        Tendance
                      </Badge>
                    )}
                  </div>
                  <CardHeader className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <CardTitle className="text-lg mb-2">{club.name}</CardTitle>
                        <CardDescription className="leading-relaxed">{club.description}</CardDescription>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-3">
                      {club.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardHeader>
                  <CardFooter className="flex items-center justify-between border-t pt-4">
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Users className="h-4 w-4" />
                      <span>{club.members} membres</span>
                    </div>
                    <Button size="sm" asChild>
                      <Link href={`/clubs/${club.id}`}>En savoir plus</Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
          </div>
        </section>

        {/* All Clubs */}
        <section>
          <div className="mb-6">
            <h2 className="text-2xl font-bold tracking-tight">Tous les clubs</h2>
            <p className="text-sm text-muted-foreground">Parcourez l'ensemble des clubs disponibles</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {clubs.map((club) => (
              <Card key={club.id} className="flex flex-col overflow-hidden transition-all hover:shadow-lg">
                <div className="relative aspect-video w-full overflow-hidden bg-muted">
                  <img
                    src={club.image || "/placeholder.svg"}
                    alt={club.name}
                    className="h-full w-full object-cover transition-transform hover:scale-105"
                  />
                  {club.trending && (
                    <Badge className="absolute right-3 top-3 gap-1 bg-accent text-accent-foreground">
                      <TrendingUp className="h-3 w-3" />
                      Tendance
                    </Badge>
                  )}
                  <Badge variant="secondary" className="absolute left-3 top-3">
                    {club.category}
                  </Badge>
                </div>
                <CardHeader className="flex-1">
                  <CardTitle className="text-lg mb-2">{club.name}</CardTitle>
                  <CardDescription className="leading-relaxed line-clamp-2">{club.description}</CardDescription>
                  <div className="flex flex-wrap gap-2 pt-3">
                    {club.tags.slice(0, 2).map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardHeader>
                <CardFooter className="flex items-center justify-between border-t pt-4">
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Users className="h-4 w-4" />
                    <span>{club.members}</span>
                  </div>
                  <Button size="sm" variant="outline" asChild>
                    <Link href={`/clubs/${club.id}`}>Découvrir</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
