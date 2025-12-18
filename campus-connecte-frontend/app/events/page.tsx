import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, MapPin, Users, Clock, Search, Filter } from "lucide-react"
import Link from "next/link"

const timeFilters = [
  { id: "all", label: "Tous les événements" },
  { id: "today", label: "Aujourd'hui" },
  { id: "week", label: "Cette semaine" },
  { id: "month", label: "Ce mois" },
]

const events = [
  {
    id: 1,
    title: "Hackathon 2024",
    description: "48h de code intensif pour créer des projets innovants. Prix et mentors professionnels.",
    date: "15 Janvier 2024",
    time: "09:00",
    endTime: "18:00",
    location: "Amphithéâtre A",
    attendees: 85,
    maxAttendees: 100,
    club: "Club Développement",
    category: "Tech",
    image: "/coding-hackathon.png",
    featured: true,
  },
  {
    id: 2,
    title: "Exposition Photo",
    description: "Découvrez les meilleurs clichés de nos membres photographes.",
    date: "18 Janvier 2024",
    time: "14:00",
    endTime: "20:00",
    location: "Galerie Campus",
    attendees: 52,
    maxAttendees: 80,
    club: "Club Photographie",
    category: "Art",
    image: "/photo-exhibition-gallery.jpg",
    featured: true,
  },
  {
    id: 3,
    title: "Pitch Night",
    description: "Présentez vos idées de startup devant des investisseurs et des entrepreneurs.",
    date: "22 Janvier 2024",
    time: "18:30",
    endTime: "21:00",
    location: "Salle Conférence",
    attendees: 43,
    maxAttendees: 60,
    club: "Club Entrepreneuriat",
    category: "Business",
    image: "/startup-pitch-presentation.png",
    featured: true,
  },
  {
    id: 4,
    title: "Workshop React",
    description: "Apprenez les bases de React et construisez votre première application web.",
    date: "20 Janvier 2024",
    time: "14:00",
    endTime: "17:00",
    location: "Salle 301",
    attendees: 28,
    maxAttendees: 30,
    club: "Club Développement",
    category: "Tech",
    image: "/developer-workshop.png",
    featured: false,
  },
  {
    id: 5,
    title: "Concert de Jazz",
    description: "Une soirée musicale avec le groupe de jazz du campus.",
    date: "25 Janvier 2024",
    time: "19:00",
    endTime: "22:00",
    location: "Auditorium",
    attendees: 95,
    maxAttendees: 150,
    club: "Club Musique",
    category: "Art",
    image: "/jazz-concert-performance.jpg",
    featured: false,
  },
  {
    id: 6,
    title: "Tournoi Basketball",
    description: "Tournoi inter-universitaire avec des équipes de toute la région.",
    date: "28 Janvier 2024",
    time: "10:00",
    endTime: "18:00",
    location: "Gymnase Principal",
    attendees: 120,
    maxAttendees: 200,
    club: "Club Basketball",
    category: "Sport",
    image: "/basketball-tournament-competition.png",
    featured: false,
  },
  {
    id: 7,
    title: "Conférence Écologie",
    description: "Discussion sur les enjeux environnementaux avec des experts.",
    date: "30 Janvier 2024",
    time: "15:00",
    endTime: "17:00",
    location: "Amphithéâtre B",
    attendees: 67,
    maxAttendees: 100,
    club: "Club Écologie",
    category: "Science",
    image: "/environmental-conference-talk.png",
    featured: false,
  },
  {
    id: 8,
    title: "Spectacle Théâtre",
    description: "Représentation de la nouvelle pièce du club théâtre.",
    date: "2 Février 2024",
    time: "20:00",
    endTime: "22:30",
    location: "Théâtre Campus",
    attendees: 88,
    maxAttendees: 120,
    club: "Club Théâtre",
    category: "Art",
    image: "/theater-performance-show.jpg",
    featured: false,
  },
]

export default function EventsPage() {
  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      <Navigation />

      <main className="container py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold tracking-tight md:text-4xl">Événements du campus</h1>
          <p className="text-muted-foreground">Participez aux événements organisés par les clubs et associations</p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Rechercher un événement..." className="pl-10" />
          </div>
          <Button variant="outline" className="gap-2 sm:w-auto bg-transparent">
            <Filter className="h-4 w-4" />
            Filtres
          </Button>
        </div>

        {/* Time Filters */}
        <Tabs defaultValue="all" className="mb-8">
          <TabsList className="w-full justify-start overflow-x-auto">
            {timeFilters.map((filter) => (
              <TabsTrigger key={filter.id} value={filter.id}>
                {filter.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {/* Featured Events */}
        <section className="mb-12">
          <div className="mb-6">
            <h2 className="text-2xl font-bold tracking-tight">Événements à la une</h2>
            <p className="text-sm text-muted-foreground">Les événements les plus populaires du moment</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {events
              .filter((event) => event.featured)
              .map((event) => {
                const attendancePercentage = (event.attendees / event.maxAttendees) * 100
                const isAlmostFull = attendancePercentage >= 80

                return (
                  <Card key={event.id} className="flex flex-col overflow-hidden transition-all hover:shadow-lg">
                    <div className="relative aspect-video w-full overflow-hidden bg-muted">
                      <img
                        src={event.image || "/placeholder.svg"}
                        alt={event.title}
                        className="h-full w-full object-cover transition-transform hover:scale-105"
                      />
                      {isAlmostFull && (
                        <Badge variant="destructive" className="absolute right-3 top-3">
                          Places limitées
                        </Badge>
                      )}
                      <Badge variant="secondary" className="absolute left-3 top-3">
                        {event.category}
                      </Badge>
                    </div>
                    <CardHeader className="flex-1">
                      <CardTitle className="text-lg mb-2">{event.title}</CardTitle>
                      <CardDescription className="leading-relaxed">{event.description}</CardDescription>
                      <div className="pt-3 space-y-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          <span>{event.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4" />
                          <span>
                            {event.time} - {event.endTime}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          <span>{event.location}</span>
                        </div>
                      </div>
                    </CardHeader>
                    <CardFooter className="flex items-center justify-between border-t pt-4">
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Users className="h-4 w-4" />
                        <span>
                          {event.attendees}/{event.maxAttendees}
                        </span>
                      </div>
                      <Button size="sm" asChild>
                        <Link href={`/events/${event.id}`}>S'inscrire</Link>
                      </Button>
                    </CardFooter>
                  </Card>
                )
              })}
          </div>
        </section>

        {/* All Events */}
        <section>
          <div className="mb-6">
            <h2 className="text-2xl font-bold tracking-tight">Tous les événements</h2>
            <p className="text-sm text-muted-foreground">Découvrez tous les événements à venir</p>
          </div>
          <div className="space-y-4">
            {events.map((event) => {
              const attendancePercentage = (event.attendees / event.maxAttendees) * 100
              const isAlmostFull = attendancePercentage >= 80

              return (
                <Card key={event.id} className="transition-all hover:shadow-md">
                  <div className="grid gap-4 md:grid-cols-[200px_1fr] p-6">
                    <div className="relative aspect-video md:aspect-square overflow-hidden rounded-lg bg-muted">
                      <img
                        src={event.image || "/placeholder.svg"}
                        alt={event.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex flex-col justify-between gap-4">
                      <div>
                        <div className="mb-2 flex flex-wrap items-center gap-2">
                          <Badge variant="secondary">{event.category}</Badge>
                          {isAlmostFull && <Badge variant="destructive">Places limitées</Badge>}
                        </div>
                        <h3 className="mb-2 text-xl font-bold">{event.title}</h3>
                        <p className="mb-3 text-sm leading-relaxed text-muted-foreground">{event.description}</p>
                        <p className="text-xs text-muted-foreground">Organisé par {event.club}</p>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            <span>{event.date}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            <span>
                              {event.time} - {event.endTime}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            <span>{event.location}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            <span>
                              {event.attendees}/{event.maxAttendees}
                            </span>
                          </div>
                        </div>
                        <Button size="sm" asChild>
                          <Link href={`/events/${event.id}`}>Détails</Link>
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        </section>
      </main>
    </div>
  )
}
