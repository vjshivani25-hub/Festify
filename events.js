const events = [

{
name: "Coding Hackathon",
date: "March 20, 2026",
venue: "Computer Lab",
category: "Technical"
},

{
name: "Dance Competition",
date: "March 22, 2026",
venue: "Auditorium",
category: "Cultural"
},

{
name: "Art Exhibition",
date: "March 25, 2026",
venue: "Art Gallery",
category: "Creative"
},

{
name: "Technical Quiz",
date: "March 27, 2026",
venue: "Seminar Hall",
category: "Technical"
},

{
name: "Music Fest",
date: "March 29, 2026",
venue: "Open Stage",
category: "Cultural"
},

{
name: "Photography Contest",
date: "April 2, 2026",
venue: "Media Lab",
category: "Creative"
}

];


// Display events in console
events.forEach(event => {
    console.log(event.name + " - " + event.date);
});