import { useEffect, useState } from "react";

function Events() {

    const [events, setEvents] = useState<any[]>([]);

    useEffect(() => {
        fetch("/events.json")
            .then(response => response.json())
            .then(data => setEvents(data));
    }, []);

    return (
        <div className="page">

            <h1>Etkinlikler</h1>

            {events.map(event => (

                <div className="card" key={event.id}>
                    <h2>{event.title}</h2>

                    <p>📅 {event.date}</p>

                    <p>📍 {event.location}</p>

                </div>

            ))}

        </div>
    );
}

export default Events;