import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, MapPin, Mail, Users, Award, Settings } from "lucide-react"
import Link from "next/link"

const userProfile = {
  name: "Emma Chevalier",
  username: "@emma.chevalier",
  email: "emma.chevalier@campus.fr",
  avatar: "/diverse-students-studying.png",
  coverImage: "/campus-students-outdoor.jpg",
  bio: "Étudiante en informatique passionnée par le développement web et l'intelligence artificielle. Membre actif de plusieurs clubs sur le campus.",
  location: "Casablanca, Maroc",
  joinedDate: "Septembre 2022",
  clubs: [
    { id: 1, name: "Club Développement", role: "Membre actif", image: "/coding-club.jpg" },
    { id: 2, name: "Club Photographie", role: "Membre", image: "/photography-club.png" },
    { id: 3, name: "Club Entrepreneuriat", role: "Trésorière", image: "/business-club.jpg" },
  ],
  upcomingEvents: [
    {
      id: 1,
      title: "Hackathon 2024",
      date: "15 Janvier 2024",
      time: "09:00",
      image: "/coding-hackathon.png",
    },
    {
      id: 2,
      title: "Workshop React",
      date: "20 Janvier 2024",
      time: "14:00",
      image: "/developer-workshop.png",
    },
  ],
  achievements: [
    {
      id: 1,
      title: "Membre Actif",
      description: "A participé à plus de 20 événements",
      icon: "🎯",
      earnedDate: "Décembre 2023",
    },
    {
      id: 2,
      title: "Leader",
      description: "Responsable d'un club étudiant",
      icon: "👑",
      earnedDate: "Novembre 2023",
    },
    {
      id: 3,
      title: "Collaborateur",
      description: "A participé à 5 projets en équipe",
      icon: "🤝",
      earnedDate: "Octobre 2023",
    },
  ],
  stats: {
    clubs: 3,
    eventsAttended: 24,
    eventsOrganized: 5,
    connections: 87,
  },
}

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      <Navigation />

      <main className="container py-8">
        {/* Cover Image */}
        <div className="relative mb-8 h-48 w-full overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-secondary to-accent md:h-64">
          <img
            src={userProfile.coverImage || "/placeholder.svg"}
            alt="Cover"
            className="h-full w-full object-cover opacity-40"
          />
        </div>

        {/* Profile Header */}
        <div className="mb-8 flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
            <Avatar className="h-32 w-32 border-4 border-background -mt-20 sm:-mt-24">
              <AvatarImage src={userProfile.avatar || "/placeholder.svg"} alt={userProfile.name} />
              <AvatarFallback className="text-3xl">{userProfile.name.substring(0, 2)}</AvatarFallback>
            </Avatar>
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tight">{userProfile.name}</h1>
              <p className="text-muted-foreground">{userProfile.username}</p>
              <p className="leading-relaxed text-muted-foreground max-w-2xl">{userProfile.bio}</p>
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  <span>{userProfile.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <span>Inscrit depuis {userProfile.joinedDate}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Mail className="h-4 w-4" />
                  <span>{userProfile.email}</span>
                </div>
              </div>
            </div>
          </div>
          <Button asChild className="gap-2">
            <Link href="/settings">
              <Settings className="h-4 w-4" />
              Modifier le profil
            </Link>
          </Button>
        </div>

        {/* Stats */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Clubs rejoints</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{userProfile.stats.clubs}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Événements participés</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-secondary">{userProfile.stats.eventsAttended}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Événements organisés</CardTitle>
              <Award className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-accent">{userProfile.stats.eventsOrganized}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Connexions</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{userProfile.stats.connections}</div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs Section */}
        <Tabs defaultValue="clubs" className="space-y-6">
          <TabsList>
            <TabsTrigger value="clubs">Mes clubs</TabsTrigger>
            <TabsTrigger value="events">Événements</TabsTrigger>
            <TabsTrigger value="achievements">Succès</TabsTrigger>
          </TabsList>

          <TabsContent value="clubs" className="space-y-4">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {userProfile.clubs.map((club) => (
                <Card key={club.id} className="overflow-hidden transition-all hover:shadow-lg">
                  <div className="aspect-video w-full overflow-hidden bg-muted">
                    <img
                      src={club.image || "/placeholder.svg"}
                      alt={club.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle className="text-lg">{club.name}</CardTitle>
                    <CardDescription>
                      <Badge variant="secondary">{club.role}</Badge>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="outline" size="sm" className="w-full bg-transparent" asChild>
                      <Link href={`/clubs/${club.id}`}>Voir le club</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="events" className="space-y-4">
            <div>
              <h3 className="mb-4 text-lg font-semibold">Événements à venir</h3>
              <div className="grid gap-4 md:grid-cols-2">
                {userProfile.upcomingEvents.map((event) => (
                  <Card key={event.id} className="overflow-hidden transition-all hover:shadow-md">
                    <div className="grid gap-4 md:grid-cols-[120px_1fr] p-4">
                      <div className="aspect-square overflow-hidden rounded-lg bg-muted">
                        <img
                          src={event.image || "/placeholder.svg"}
                          alt={event.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="flex flex-col justify-between gap-2">
                        <div>
                          <h4 className="font-semibold mb-1">{event.title}</h4>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            <span>
                              {event.date} à {event.time}
                            </span>
                          </div>
                        </div>
                        <Button size="sm" variant="outline" asChild className="w-full bg-transparent">
                          <Link href={`/events/${event.id}`}>Détails</Link>
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="achievements" className="space-y-4">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {userProfile.achievements.map((achievement) => (
                <Card key={achievement.id} className="transition-all hover:shadow-lg">
                  <CardHeader>
                    <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-muted text-3xl">
                      {achievement.icon}
                    </div>
                    <CardTitle className="text-lg">{achievement.title}</CardTitle>
                    <CardDescription>{achievement.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">Obtenu en {achievement.earnedDate}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
