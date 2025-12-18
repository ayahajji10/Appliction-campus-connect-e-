import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Users, Calendar, MapPin, Mail, Globe, Instagram, Twitter, CheckCircle2, ArrowLeft } from "lucide-react"
import Link from "next/link"

const clubDetails = {
  id: 1,
  name: "Club Développement",
  category: "Tech",
  members: 142,
  image: "/coding-club.jpg",
  description:
    "Le Club Développement est une communauté passionnée de développeurs et de créateurs. Nous organisons des hackathons, des workshops et des projets collaboratifs pour apprendre et innover ensemble.",
  longDescription:
    "Que vous soyez débutant ou expert, notre club est ouvert à tous ceux qui veulent apprendre et partager leurs connaissances en programmation. Nous couvrons une large gamme de technologies incluant le développement web, mobile, l'intelligence artificielle, et bien plus encore.",
  founded: "2020",
  location: "Bâtiment Tech, Salle 301",
  email: "contact@clubdev.campus",
  website: "https://clubdev.campus",
  socials: {
    instagram: "@clubdev_campus",
    twitter: "@clubdev",
  },
  tags: ["Programmation", "Web", "AI", "Mobile", "Open Source"],
  president: {
    name: "Sarah Martin",
    role: "Présidente",
    avatar: "/professional-woman-diverse.png",
  },
  team: [
    {
      name: "Lucas Dubois",
      role: "Vice-Président",
      avatar: "/professional-man.jpg",
    },
    {
      name: "Emma Bernard",
      role: "Trésorière",
      avatar: "/professional-woman-2.png",
    },
    {
      name: "Thomas Petit",
      role: "Secrétaire",
      avatar: "/professional-man-2.png",
    },
  ],
  upcomingEvents: [
    {
      id: 1,
      title: "Hackathon 2024",
      date: "15 Janvier 2024",
      time: "09:00",
      location: "Amphithéâtre A",
    },
    {
      id: 2,
      title: "Workshop React",
      date: "20 Janvier 2024",
      time: "14:00",
      location: "Salle 301",
    },
    {
      id: 3,
      title: "Code Review Session",
      date: "25 Janvier 2024",
      time: "16:00",
      location: "Salle 301",
    },
  ],
  achievements: [
    "1er place Hackathon National 2023",
    "Projet Open Source avec 1k+ stars",
    "Partenariat avec Google Developer Group",
    "50+ workshops organisés",
  ],
  photos: [
    "/coding-hackathon.png",
    "/developer-workshop.png",
    "/tech-presentation.png",
    "/team-collaboration.png",
  ],
}

export default function ClubDetailPage() {
  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      <Navigation />

      <main className="container py-8">
        {/* Back Button */}
        <Button variant="ghost" className="mb-6 gap-2" asChild>
          <Link href="/clubs">
            <ArrowLeft className="h-4 w-4" />
            Retour aux clubs
          </Link>
        </Button>

        {/* Hero Section */}
        <div className="mb-8 grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="mb-6 aspect-video w-full overflow-hidden rounded-2xl bg-muted">
              <img
                src={clubDetails.image || "/placeholder.svg"}
                alt={clubDetails.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{clubDetails.name}</h1>
              <Badge variant="secondary" className="text-sm">
                {clubDetails.category}
              </Badge>
            </div>
            <p className="mb-4 text-lg leading-relaxed text-muted-foreground">{clubDetails.description}</p>
            <div className="flex flex-wrap gap-2">
              {clubDetails.tags.map((tag) => (
                <Badge key={tag} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Rejoindre le club</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="h-4 w-4" />
                  <span>{clubDetails.members} membres</span>
                </div>
                <Button className="w-full" size="lg">
                  Rejoindre
                </Button>
                <Separator />
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 mt-0.5 text-muted-foreground" />
                    <span>{clubDetails.location}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Mail className="h-4 w-4 mt-0.5 text-muted-foreground" />
                    <a href={`mailto:${clubDetails.email}`} className="text-primary hover:underline">
                      {clubDetails.email}
                    </a>
                  </div>
                  <div className="flex items-start gap-2">
                    <Globe className="h-4 w-4 mt-0.5 text-muted-foreground" />
                    <a
                      href={clubDetails.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      {clubDetails.website}
                    </a>
                  </div>
                </div>
                <Separator />
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" asChild>
                    <a
                      href={`https://instagram.com/${clubDetails.socials.instagram}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Instagram className="h-4 w-4" />
                    </a>
                  </Button>
                  <Button variant="outline" size="icon" asChild>
                    <a
                      href={`https://twitter.com/${clubDetails.socials.twitter}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Twitter className="h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Réalisations</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {clubDetails.achievements.map((achievement, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Tabs Section */}
        <Tabs defaultValue="about" className="space-y-6">
          <TabsList>
            <TabsTrigger value="about">À propos</TabsTrigger>
            <TabsTrigger value="events">Événements</TabsTrigger>
            <TabsTrigger value="team">Équipe</TabsTrigger>
            <TabsTrigger value="gallery">Galerie</TabsTrigger>
          </TabsList>

          <TabsContent value="about" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Description</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="leading-relaxed text-muted-foreground">{clubDetails.longDescription}</p>
                <Separator className="my-6" />
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <h3 className="mb-2 font-semibold">Fondation</h3>
                    <p className="text-sm text-muted-foreground">{clubDetails.founded}</p>
                  </div>
                  <div>
                    <h3 className="mb-2 font-semibold">Membres</h3>
                    <p className="text-sm text-muted-foreground">{clubDetails.members} étudiants actifs</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="events" className="space-y-4">
            {clubDetails.upcomingEvents.map((event) => (
              <Card key={event.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{event.title}</CardTitle>
                      <CardDescription className="mt-2 flex flex-wrap gap-4 text-sm">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {event.date} à {event.time}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {event.location}
                        </span>
                      </CardDescription>
                    </div>
                    <Button size="sm">S'inscrire</Button>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="team" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Président</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={clubDetails.president.avatar || "/placeholder.svg"} />
                    <AvatarFallback>{clubDetails.president.name.substring(0, 2)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">{clubDetails.president.name}</h3>
                    <p className="text-sm text-muted-foreground">{clubDetails.president.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Bureau</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6 sm:grid-cols-2">
                  {clubDetails.team.map((member, index) => (
                    <div key={index} className="flex items-center gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={member.avatar || "/placeholder.svg"} />
                        <AvatarFallback>{member.name.substring(0, 2)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-semibold">{member.name}</h3>
                        <p className="text-sm text-muted-foreground">{member.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="gallery">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {clubDetails.photos.map((photo, index) => (
                <div key={index} className="aspect-video overflow-hidden rounded-lg bg-muted">
                  <img
                    src={photo || "/placeholder.svg"}
                    alt={`Photo ${index + 1}`}
                    className="h-full w-full object-cover transition-transform hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
