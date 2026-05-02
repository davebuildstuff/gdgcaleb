import React from "react";
import { Calendar, Clock, MapPin, User } from "lucide-react";
import { Link } from "react-router-dom";
import career from "../assets/images/career.png";
import meetup from "../assets/images/meetup.webp";
import tensorflow from "../assets/images/tensorflow.png";
import hackathon from "../assets/images/hackathon.webp";
const Events = () => {
  const events = [
    {
      id: 1,
      title: "GDG Caleb Monthly Meetup",
      date: "2026-01-22",
      time: "6:00 PM - 8:00 PM",
      location: "Virtual (Zoom)",
      description:
        "Join us for our monthly meetup where community members share their latest projects and learnings. Networking and pizza included!",
      speaker: "Community Speakers",
      speakerBio: "GDG Caleb Members",
      type: "Meetup",
      image: meetup,
      rsvpLink: "#",
    },
    {
      id: 2,
      title: "Machine Learning with TensorFlow",
      date: "2026-02-05",
      time: "2:00 PM - 5:00 PM",
      location: "Caleb University Computer Lab",
      description:
        "Dive into machine learning basics using TensorFlow. We'll build a simple neural network and discuss real-world applications.",
      speaker: "Harmony Abayomi",
      speakerBio: "Founder at Valor AI & SPAWN Initiative",
      type: "Workshop",
      image: tensorflow,
      rsvpLink: "#",
    },
    {
      id: 4,
      title: "Hackathon: Build for Good",
      date: "2026-02-20",
      time: "9:00 AM - 9:00 PM",
      location: "Caleb University Campus",
      description:
        "A 12-hour hackathon focused on solving local community problems. Teams will compete for prizes and mentorship opportunities.",
      speaker: "GDG Community Leads",
      speakerBio: "GDG Caleb Organizers and Sponsors",
      type: "Hackathon",
      image: hackathon,
      rsvpLink: "#",
    },
    {
      id: 5,
      title: "Career in Tech Panel Discussion",
      date: "2026-03-10",
      time: "4:00 PM - 6:00 PM",
      location: "Caleb University Lecture Hall",
      description:
        "Hear from industry professionals about career paths in technology. Q&A session included.",
      speaker: "Okoh David | George Ukoh",
      speakerBio: "Frontend Lead | Backend Lead",
      type: "Panel",
      image: career,
      rsvpLink: "#",
    },
  ];

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="w-full bg- px-4 py-16 md:px-8 lg:px-16 text-wht ">
      <div
        style={{ letterSpacing: -3 }}
        className="font-bold text-5xl md:text-6xl lg:text-7xl mb-16"
      >
        Upcoming{" "}
        <span className="und relative">
          <span className="relative">Events</span>
        </span>
      </div>

      <div className="events-grid hover:*:not-hover:opacity-60 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 gap-y-8">
        {events.map((event) => (
          <div
            key={event.id}
            style={{overflow: 'hidden',}}
            className="event-card bg-gry/10 relative rounded-3xl overflow-hidden duration-300"
          >
            <div className="glow-edge w-40 h-40 bg-blue  absolute -bottom-15 -right-8 blur-2xl opacity-0 duration-750 ease-out "></div>
            <div
              style={{ backgroundImage: `url("${event.image}")` }}
              className="event-image bg-cover bg-center h-48 bg-gry/10 flex items-center text-center justify-center"
            >
            </div>
            <div className="p-6 relative">
              <h3 className="text-xl font-semibold mb-2">{event.title}</h3>
              <div className="event-details space-y-2 text-sm text-gray-500/80 mb-4">
                <div className="flex items-center gap-2">
                  <Calendar size={16} />
                  <span>{formatDate(event.date)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={16} />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={16} />
                  <span>{event.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <User size={16} />
                  <span>{event.speaker}</span>
                </div>
              </div>
              <p className="text-wht relative mb-4 leading-relaxed">
                {event.description}
              </p>
              <div className="speaker-info relative mb-4">
                <p className="text-sm font-medium">{event.speaker}</p>
                <p className="text-xs text-gray-500/80">{event.speakerBio}</p>
              </div>
              <div className="rsvp-btn duration-300 ease-out origin-bottom w-full relative flex justify-end">
                <Link
                  to={event.rsvpLink}
                  className=" bg-wht hover:opacity-100 opacity-90 text-blk px-4 py-2 rounded-lg text-sm font-medium duration-200"
                >
                  RSVP Now
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <p className="text-gray-600 mb-4">
          Want to stay updated on our events?
        </p>
        <a
          href="#"
          className="inline-block border border-gry/20 text-white px-6 py-3 rounded-full font-medium hover:bg-blue/10 transition-colors duration-200"
        >
          Subscribe to Newsletter
        </a>
      </div>
    </div>
  );
};

export default Events;
