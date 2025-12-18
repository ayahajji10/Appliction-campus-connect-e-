import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, Heart, MessageSquare, Share2, Calendar, Eye, Bookmark } from "lucide-react"
import Link from "next/link"

const announcementDetails = {
  id: 2,
  title: "Nouvelle cafétéria ouverte au bâtiment B",
  content: `Nous sommes heureux d'annoncer l'ouverture de notre nouvelle cafétéria au bâtiment B, inaugurée ce lundi 13 janvier 2024.

Cette nouvelle installation répond aux besoins croissants de la communauté étudiante et offre un espace moderne et convivial pour se restaurer et se détendre entre les cours.

## Ce que vous trouverez

La cafétéria propose une large gamme de plats pour tous les goûts :
- Menu du jour avec des plats chauds variés
- Corner salade avec des options personnalisables
- Espace sandwich et snacking
- Options végétariennes et véganes
- Desserts et pâtisseries
- Boissons chaudes et froides

## Horaires d'ouverture

- Lundi à Vendredi : 7h30 - 19h00
- Samedi : 9h00 - 15h00
- Fermé le dimanche

## Tarifs étudiants

Tous les étudiants bénéficient de tarifs préférentiels sur présentation de leur carte étudiante. Des formules complètes sont disponibles à partir de 4,50€.

## Espace détente

Au-delà de la restauration, la cafétéria dispose d'un grand espace lounge avec :
- Prises électriques pour ordinateurs
- Wi-Fi haut débit
- Tables de travail en groupe
- Espace de lecture

Venez découvrir ce nouvel espace dès aujourd'hui !`,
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
  bookmarks: 67,
  relatedAnnouncements: [
    {
      id: 5,
      title: "Bibliothèque - Horaires étendus pendant les examens",
      category: "Études",
      time: "Il y a 2 jours",
    },
    {
      id: 7,
      title: "Travaux de rénovation - Parking temporairement fermé",
      category: "Administration",
      time: "Il y a 4 jours",
    },
  ],
  commentsData: [
    {
      id: 1,
      author: "Marie Durand",
      content: "Super nouvelle ! J'ai hâte d'aller tester les nouveaux plats.",
      time: "Il y a 1h",
      likes: 12,
    },
    {
      id: 2,
      author: "Thomas Martin",
      content: "Les tarifs sont très abordables, c'est top pour les étudiants !",
      time: "Il y a 30min",
      likes: 8,
    },
    {
      id: 3,
      author: "Sophie Bernard",
      content: "L'espace détente a l'air vraiment bien aménagé. Parfait pour travailler entre les cours.",
      time: "Il y a 15min",
      likes: 5,
    },
  ],
}

export default function AnnouncementDetailPage() {
  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      <Navigation />

      <main className="container py-8 max-w-4xl">
        {/* Back Button */}
        <Button variant="ghost" className="mb-6 gap-2" asChild>
          <Link href="/announcements">
            <ArrowLeft className="h-4 w-4" />
            Retour aux annonces
          </Link>
        </Button>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header */}
            <div>
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <Badge variant="secondary">{announcementDetails.category}</Badge>
                {announcementDetails.pinned && (
                  <Badge variant="outline" className="gap-1">
                    <Bookmark className="h-3 w-3" />
                    Épinglé
                  </Badge>
                )}
                {announcementDetails.urgent && <Badge variant="destructive">Urgent</Badge>}
              </div>
              <h1 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">{announcementDetails.title}</h1>

              {/* Author and Meta */}
              <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback>{announcementDetails.author.substring(0, 2).toUpperCase()}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{announcementDetails.author}</p>
                    <p className="text-sm text-muted-foreground">{announcementDetails.authorRole}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>{announcementDetails.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Eye className="h-4 w-4" />
                    <span>{announcementDetails.views}</span>
                  </div>
                </div>
              </div>

              <Separator className="mb-6" />

              {/* Content */}
              <div className="prose prose-slate max-w-none">
                {announcementDetails.content.split("\n\n").map((paragraph, index) => {
                  if (paragraph.startsWith("## ")) {
                    return (
                      <h2 key={index} className="text-xl font-bold mt-6 mb-3">
                        {paragraph.replace("## ", "")}
                      </h2>
                    )
                  }
                  if (paragraph.startsWith("- ")) {
                    const items = paragraph.split("\n")
                    return (
                      <ul key={index} className="list-disc list-inside space-y-1 mb-4 text-muted-foreground">
                        {items.map((item, i) => (
                          <li key={i}>{item.replace("- ", "")}</li>
                        ))}
                      </ul>
                    )
                  }
                  return (
                    <p key={index} className="mb-4 leading-relaxed text-muted-foreground">
                      {paragraph}
                    </p>
                  )
                })}
              </div>
            </div>

            {/* Engagement Actions */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Button variant="ghost" size="sm" className="gap-2">
                      <Heart className="h-4 w-4" />
                      <span>{announcementDetails.likes}</span>
                    </Button>
                    <Button variant="ghost" size="sm" className="gap-2">
                      <MessageSquare className="h-4 w-4" />
                      <span>{announcementDetails.comments}</span>
                    </Button>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                      <Bookmark className="h-4 w-4" />
                      Sauvegarder
                    </Button>
                    <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                      <Share2 className="h-4 w-4" />
                      Partager
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Comments Section */}
            <Card>
              <CardHeader>
                <CardTitle>Commentaires ({announcementDetails.commentsData.length})</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Add Comment */}
                <div className="space-y-3">
                  <Textarea placeholder="Ajouter un commentaire..." className="min-h-[100px]" />
                  <div className="flex justify-end">
                    <Button>Publier</Button>
                  </div>
                </div>

                <Separator />

                {/* Comments List */}
                <div className="space-y-6">
                  {announcementDetails.commentsData.map((comment) => (
                    <div key={comment.id} className="space-y-2">
                      <div className="flex items-start gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="text-xs">
                            {comment.author.substring(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="font-semibold text-sm">{comment.author}</p>
                            <span className="text-xs text-muted-foreground">{comment.time}</span>
                          </div>
                          <p className="text-sm leading-relaxed text-muted-foreground">{comment.content}</p>
                          <Button variant="ghost" size="sm" className="mt-2 h-auto p-0 text-xs gap-1">
                            <Heart className="h-3 w-3" />
                            {comment.likes}
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Author Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Publié par</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3 mb-4">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback>{announcementDetails.author.substring(0, 2).toUpperCase()}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{announcementDetails.author}</p>
                    <p className="text-xs text-muted-foreground">{announcementDetails.authorRole}</p>
                  </div>
                </div>
                <Button variant="outline" className="w-full bg-transparent" size="sm">
                  Suivre
                </Button>
              </CardContent>
            </Card>

            {/* Related Announcements */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Annonces similaires</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {announcementDetails.relatedAnnouncements.map((related) => (
                  <Link
                    key={related.id}
                    href={`/announcements/${related.id}`}
                    className="block space-y-1 hover:bg-muted/50 p-2 rounded-lg transition-colors"
                  >
                    <p className="text-sm font-medium line-clamp-2">{related.title}</p>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="text-xs">
                        {related.category}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{related.time}</span>
                    </div>
                  </Link>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
