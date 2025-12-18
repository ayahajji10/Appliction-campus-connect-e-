import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Calendar, MapPin, Users, TrendingUp, Clock, ArrowRight } from "lucide-react"
import Link from "next/link"

import { ClubService } from "@/lib/services/club-service"
import { FeaturedEvents } from "@/components/featured-events"

async function getFeaturedClubs() {
  try {
    const clubs = await ClubService.getAllClubs()
    // Map backend data to UI format with placeholders for missing fields
    return clubs.map((club: any) => ({
      id: club.id,
      name: club.nom || club.name, // Handle potential naming differences
      category: "Général", // Placeholder
      members: 0, // Placeholder
      image: "/placeholder.svg", // Placeholder
      description: club.description || "Aucune description",
    })).slice(0, 4) // Limit to 4 for the homepage
  } catch (error) {
    console.error("Failed to fetch clubs:", error)
    return []
  }
}

const upcomingEvents = [
  {
    id: 1,
    title: "Hackathon 2024",
    description: "48h de code intensif pour créer des projets innovants. Prix et mentors professionnels.",
    category: "Tech",
    image: "/coding-hackathon.png",
    date: "15 Janvier 2024",
    time: "09:00 - 18:00",
    location: "Amphithéâtre A",
    attendees: 85,
    club: "Club Développement",
  },
  {
    id: 2,
    title: "Exposition Photo",
    description: "Découvrez les meilleurs clichés de nos membres photographes.",
    category: "Art",
    image: "/photography-club.png",
    date: "18 Janvier 2024",
    time: "14:00 - 20:00",
    location: "Galerie Campus",
    attendees: 52,
    club: "Club Photographie",
  },
  {
    id: 3,
    title: "Pitch Night",
    description: "Présentez vos idées de startup devant des investisseurs et des entrepreneurs.",
    category: "Business",
    image: "/business-club.jpg",
    date: "22 Janvier 2024",
    time: "18:30 - 21:00",
    location: "Salle Conférence",
    attendees: 43,
    club: "Club Entrepreneuriat",
  },
]

const recentAnnouncements = [
  {
    id: 1,
    title: "Nouvelle cafétéria ouverte",
    excerpt: "Découvrez notre nouveau espace de restauration au bâtiment B",
    author: "Administration",
    time: "Il y a 2h",
    urgent: false,
  },
  {
    id: 2,
    title: "Inscription aux examens de fin d'année",
    excerpt: "N'oubliez pas de vous inscrire avant le 20 janvier",
    author: "Scolarité",
    time: "Il y a 5h",
    urgent: true,
  },
  {
    id: 3,
    title: "Conférence Tech - Places limitées",
    excerpt: "Rencontre avec des professionnels du secteur tech",
    author: "Bureau des Étudiants",
    time: "Hier",
    urgent: false,
  },
]

export default async function HomePage() {
  const featuredClubs = await getFeaturedClubs()
  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Navigation />

      <main className="container py-8">
        {/* Hero Section */}
        <section className="mb-12">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-secondary to-accent p-8 md:p-12 text-primary-foreground">
            <div className="relative z-10 max-w-2xl">
              <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl text-balance">
                Bienvenue sur Campus Connecté
              </h1>
              <p className="mb-6 text-lg text-primary-foreground/90 leading-relaxed">
                Découvrez les clubs, participez aux événements et restez informé de toutes les actualités de votre
                campus.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button size="lg" variant="secondary" asChild>
                  <Link href="/clubs">
                    Découvrir les clubs
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/20"
                  asChild
                >
                  <Link href="/events">Voir les événements</Link>
                </Button>
              </div>
            </div>
            <div className="absolute right-0 top-0 h-full w-1/3 opacity-20">
              <div className="absolute right-[-10%] top-[-20%] h-64 w-64 rounded-full bg-primary-foreground blur-3xl" />
              <div className="absolute right-[10%] bottom-[-20%] h-48 w-48 rounded-full bg-accent blur-3xl" />
            </div>
          </div>
        </section>

        {/* Quick Stats */}
        <section className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Clubs Actifs</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">42</div>
              <p className="text-xs text-muted-foreground">+3 ce mois</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Événements à venir</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-secondary">28</div>
              <p className="text-xs text-muted-foreground">Cette semaine</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Étudiants Actifs</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-accent">1,247</div>
              <p className="text-xs text-muted-foreground">+12% ce mois</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Annonces</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">15</div>
              <p className="text-xs text-muted-foreground">Aujourd'hui</p>
            </CardContent>
          </Card>
        </section>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Featured Clubs */}
            <section>
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight">Clubs en vedette</h2>
                  <p className="text-sm text-muted-foreground">Rejoignez une communauté qui vous ressemble</p>
                </div>
                <Button variant="ghost" asChild>
                  <Link href="/clubs">Voir tout</Link>
                </Button>
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                {featuredClubs.map((club) => (
                  <Card key={club.id} className="overflow-hidden transition-all hover:shadow-lg">
                    <div className="aspect-video w-full overflow-hidden bg-muted">
                      <img
                        src={club.image || "/placeholder.svg"}
                        alt={club.name}
                        className="h-full w-full object-cover transition-transform hover:scale-105"
                      />
                    </div>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-lg">{club.name}</CardTitle>
                          <CardDescription>{club.description}</CardDescription>
                        </div>
                        <Badge variant="secondary">{club.category}</Badge>
                      </div>
                    </CardHeader>
                    <CardFooter className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Users className="h-4 w-4" />
                        <span>{club.members} membres</span>
                      </div>
                      <Button size="sm" asChild>
                        <Link href={`/clubs/${club.id}`}>Rejoindre</Link>
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </section>

            {/* Upcoming Events */}
            <section>
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight">Événements à venir</h2>
                  <p className="text-sm text-muted-foreground">Ne manquez aucun événement sur le campus</p>
                </div>
                <Button variant="ghost" asChild>
                  <Link href="/events">Voir tout</Link>
                </Button>
              </div>
              <FeaturedEvents />
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recent Announcements */}
            <section>
              <div className="mb-4">
                <h2 className="text-xl font-bold tracking-tight">Annonces récentes</h2>
                <p className="text-sm text-muted-foreground">Restez informé</p>
              </div>
              <div className="space-y-4">
                {recentAnnouncements.map((announcement) => (
                  <Card key={announcement.id} className="transition-all hover:shadow-md">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between gap-2">
                        <CardTitle className="text-base line-clamp-2">{announcement.title}</CardTitle>
                        {announcement.urgent && (
                          <Badge variant="destructive" className="shrink-0">
                            Urgent
                          </Badge>
                        )}
                      </div>
                      <CardDescription className="line-clamp-2">{announcement.excerpt}</CardDescription>
                    </CardHeader>
                    <CardFooter className="pt-0">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Avatar className="h-5 w-5">
                          <AvatarFallback className="text-[10px]">
                            {announcement.author.substring(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <span>{announcement.author}</span>
                        <span>•</span>
                        <span>{announcement.time}</span>
                      </div>
                    </CardFooter>
                  </Card>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4 bg-transparent" asChild>
                <Link href="/announcements">Toutes les annonces</Link>
              </Button>
            </section>
          </div>
        </div>
      </main>
    </div>
  )
}
