import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Progress } from "@/components/ui/progress"
import { Calendar, Clock, MapPin, Users, Share2, ArrowLeft, AlertCircle } from "lucide-react"
import Link from "next/link"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

const eventDetails = {
  id: 1,
  title: "Hackathon 2024",
  description:
    "Rejoignez-nous pour 48 heures de code intensif et de créativité. Travaillez en équipe pour développer des projets innovants qui résolvent des problèmes réels. Des mentors professionnels seront présents pour vous guider et des prix exceptionnels sont à gagner.",
  date: "15 Janvier 2024",
  time: "09:00",
  endTime: "18:00",
  endDate: "17 Janvier 2024",
  location: "Amphithéâtre A",
  attendees: 85,
  maxAttendees: 100,
  club: "Club Développement",
  category: "Tech",
  image: "/coding-hackathon.png",
  organizer: {
    name: "Sarah Martin",
    role: "Présidente du Club Développement",
    avatar: "/professional-woman-diverse.png",
  },
  schedule: [
    {
      day: "Jour 1 - 15 Janvier",
      activities: [
        { time: "09:00", title: "Accueil et petit-déjeuner" },
        { time: "10:00", title: "Présentation des challenges" },
        { time: "11:00", title: "Formation des équipes" },
        { time: "12:00", title: "Début du hackathon" },
        { time: "19:00", title: "Dîner" },
      ],
    },
    {
      day: "Jour 2 - 16 Janvier",
      activities: [
        { time: "00:00", title: "Session nocturne" },
        { time: "08:00", title: "Petit-déjeuner" },
        { time: "12:00", title: "Déjeuner" },
        { time: "18:00", title: "Soumission des projets" },
      ],
    },
    {
      day: "Jour 3 - 17 Janvier",
      activities: [
        { time: "10:00", title: "Présentations des projets" },
        { time: "15:00", title: "Délibération du jury" },
        { time: "17:00", title: "Remise des prix" },
      ],
    },
  ],
  prizes: [
    { place: "1ère place", prize: "2000€ + Formation gratuite", description: "Pour l'équipe gagnante" },
    { place: "2ème place", prize: "1000€", description: "Pour la deuxième équipe" },
    { place: "3ème place", prize: "500€", description: "Pour la troisième équipe" },
    { place: "Prix spécial", prize: "Matériel tech", description: "Meilleure innovation" },
  ],
  requirements: [
    "Être étudiant du campus",
    "Former une équipe de 3 à 5 personnes",
    "Avoir un ordinateur portable",
    "Être disponible pendant toute la durée du hackathon",
  ],
  sponsors: ["Google", "Microsoft", "AWS", "GitHub"],
  tags: ["Hackathon", "Code", "Innovation", "Compétition"],
}

export default function EventDetailPage() {
  const attendancePercentage = (eventDetails.attendees / eventDetails.maxAttendees) * 100
  const isAlmostFull = attendancePercentage >= 80

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      <Navigation />

      <main className="container py-8">
        {/* Back Button */}
        <Button variant="ghost" className="mb-6 gap-2" asChild>
          <Link href="/events">
            <ArrowLeft className="h-4 w-4" />
            Retour aux événements
          </Link>
        </Button>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Hero Image */}
            <div className="aspect-video w-full overflow-hidden rounded-2xl bg-muted">
              <img
                src={eventDetails.image || "/placeholder.svg"}
                alt={eventDetails.title}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Title and Info */}
            <div>
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{eventDetails.title}</h1>
                <Badge variant="secondary" className="text-sm">
                  {eventDetails.category}
                </Badge>
              </div>
              <div className="flex flex-wrap gap-2 mb-4">
                {eventDetails.tags.map((tag) => (
                  <Badge key={tag} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>
              <p className="text-lg leading-relaxed text-muted-foreground">{eventDetails.description}</p>
            </div>

            {isAlmostFull && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Places limitées</AlertTitle>
                <AlertDescription>
                  Il ne reste que {eventDetails.maxAttendees - eventDetails.attendees} places disponibles.
                  Inscrivez-vous rapidement !
                </AlertDescription>
              </Alert>
            )}

            {/* Schedule */}
            <Card>
              <CardHeader>
                <CardTitle>Programme</CardTitle>
                <CardDescription>Déroulement détaillé de l'événement</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {eventDetails.schedule.map((day, index) => (
                  <div key={index}>
                    <h3 className="mb-3 font-semibold text-primary">{day.day}</h3>
                    <div className="space-y-3">
                      {day.activities.map((activity, actIndex) => (
                        <div key={actIndex} className="flex gap-4">
                          <div className="flex h-6 w-16 shrink-0 items-center justify-center rounded bg-muted text-xs font-medium">
                            {activity.time}
                          </div>
                          <p className="text-sm">{activity.title}</p>
                        </div>
                      ))}
                    </div>
                    {index < eventDetails.schedule.length - 1 && <Separator className="mt-6" />}
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Prizes */}
            <Card>
              <CardHeader>
                <CardTitle>Prix et récompenses</CardTitle>
                <CardDescription>Les prix à gagner lors de cet événement</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 sm:grid-cols-2">
                  {eventDetails.prizes.map((prize, index) => (
                    <div
                      key={index}
                      className="rounded-lg border border-border p-4 transition-colors hover:bg-muted/50"
                    >
                      <h3 className="mb-1 font-semibold text-primary">{prize.place}</h3>
                      <p className="mb-2 text-lg font-bold">{prize.prize}</p>
                      <p className="text-xs text-muted-foreground">{prize.description}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Requirements */}
            <Card>
              <CardHeader>
                <CardTitle>Conditions de participation</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {eventDetails.requirements.map((req, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <div className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Organizer */}
            <Card>
              <CardHeader>
                <CardTitle>Organisateur</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16">
                    <AvatarFallback>{eventDetails.organizer.name.substring(0, 2)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">{eventDetails.organizer.name}</h3>
                    <p className="text-sm text-muted-foreground">{eventDetails.organizer.role}</p>
                    <Button variant="link" className="h-auto p-0 text-sm" asChild>
                      <Link href="/clubs/1">Voir le profil du club</Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Registration Card */}
            <Card>
              <CardHeader>
                <CardTitle>Inscription</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Places disponibles</span>
                    <span className="font-semibold">
                      {eventDetails.attendees}/{eventDetails.maxAttendees}
                    </span>
                  </div>
                  <Progress value={attendancePercentage} className="h-2" />
                </div>
                <Button className="w-full" size="lg">
                  S'inscrire maintenant
                </Button>
                <Button variant="outline" className="w-full gap-2 bg-transparent">
                  <Share2 className="h-4 w-4" />
                  Partager
                </Button>
              </CardContent>
            </Card>

            {/* Event Info Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Informations</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Calendar className="h-5 w-5 mt-0.5 text-muted-foreground shrink-0" />
                  <div>
                    <p className="font-medium">Date</p>
                    <p className="text-muted-foreground">
                      {eventDetails.date} - {eventDetails.endDate}
                    </p>
                  </div>
                </div>
                <Separator />
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 mt-0.5 text-muted-foreground shrink-0" />
                  <div>
                    <p className="font-medium">Horaires</p>
                    <p className="text-muted-foreground">
                      {eventDetails.time} - {eventDetails.endTime}
                    </p>
                  </div>
                </div>
                <Separator />
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 mt-0.5 text-muted-foreground shrink-0" />
                  <div>
                    <p className="font-medium">Lieu</p>
                    <p className="text-muted-foreground">{eventDetails.location}</p>
                  </div>
                </div>
                <Separator />
                <div className="flex items-start gap-3">
                  <Users className="h-5 w-5 mt-0.5 text-muted-foreground shrink-0" />
                  <div>
                    <p className="font-medium">Organisé par</p>
                    <Button variant="link" className="h-auto p-0 text-muted-foreground" asChild>
                      <Link href="/clubs/1">{eventDetails.club}</Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Sponsors */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Sponsors</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  {eventDetails.sponsors.map((sponsor) => (
                    <Badge key={sponsor} variant="secondary" className="text-sm">
                      {sponsor}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
