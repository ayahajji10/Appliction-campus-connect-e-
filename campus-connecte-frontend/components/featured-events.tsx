"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Users, Clock } from "lucide-react"
import Link from "next/link"
import { EventService, Event } from "@/lib/services/event-service"
import { useToast } from "@/components/ui/use-toast"

export function FeaturedEvents() {
    const [events, setEvents] = useState<Event[]>([])
    const [loading, setLoading] = useState(true)
    const { toast } = useToast()

    useEffect(() => {
        loadEvents()
    }, [])

    const loadEvents = async () => {
        try {
            const data = await EventService.getAllEvents()
            // Map backend data to UI format
            const formattedEvents = data.map((event: any) => ({
                ...event,
                image: event.image || "/placeholder.svg",
                category: "Événement", // Placeholder if missing
                time: new Date(event.eventDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                date: new Date(event.eventDate).toLocaleDateString([], { day: 'numeric', month: 'long', year: 'numeric' }),
                attendees: event.participants ? event.participants.length : 0
            }))
            setEvents(formattedEvents)
        } catch (error) {
            console.error("Failed to load events", error)
        } finally {
            setLoading(false)
        }
    }

    const handleRegister = async (eventId: number) => {
        try {
            // Simulate user ID 1
            await EventService.registerToEvent(eventId, 1)
            toast({
                title: "Inscription réussie !",
                description: "Vous êtes inscrit à l'événement.",
            })
            // Refresh list to update count
            loadEvents()
        } catch (error) {
            toast({
                title: "Erreur",
                description: "Impossible de s'inscrire (ou déjà inscrit).",
                variant: "destructive",
            })
        }
    }

    if (loading) {
        return <div>Chargement des événements...</div>
    }

    if (events.length === 0) {
        return <div>Aucun événement à venir.</div>
    }

    return (
        <div className="space-y-4">
            {events.map((event) => (
                <Card key={event.id} className="overflow-hidden transition-all hover:shadow-md">
                    <div className="aspect-video w-full overflow-hidden bg-muted relative">
                        <img
                            src={event.image || "/placeholder.svg"} // Ensure image exists or fallback
                            alt={event.title}
                            className="h-full w-full object-cover transition-transform hover:scale-105"
                        />
                        <Badge className="absolute left-2 top-2" variant="secondary">
                            {event.category}
                        </Badge>
                    </div>
                    <CardHeader>
                        <div className="space-y-2">
                            <CardTitle className="text-xl">{event.title}</CardTitle>
                            <CardDescription className="line-clamp-2">{event.description}</CardDescription>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-2 text-sm text-muted-foreground">
                            <div className="flex items-center gap-2">
                                <Calendar className="h-4 w-4" />
                                <span>{event.date}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4" />
                                <span>{event.time}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <MapPin className="h-4 w-4" />
                                <span>{event.location}</span>
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter className="flex items-center justify-between border-t bg-muted/50 px-6 py-4">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Users className="h-4 w-4" />
                            <span>{event.attendees}/{event.maxParticipants || 100}</span>
                        </div>
                        <Button size="sm" onClick={() => handleRegister(event.id)}>S'inscrire</Button>
                    </CardFooter>
                </Card>
            ))}
        </div>
    )
}
