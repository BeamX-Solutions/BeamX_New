// Client testimonials, approved for use (December 2026). Quotes and photos
// come from the previous site.
const QUOTES = [
  {
    quote: "Every route and every client has different economics. We could feel the business growing but could not tell which parts were truly profitable. BeamX showed us the numbers behind our trips and clients. We now make sharper decisions about who to grow with and how to protect our margins as we scale across Lagos and Abuja.",
    name: "Emmanuel Nwadinobi",
    role: "CEO, Perficient Logistics",
    photo: "/assets/people/emmanuel-nwadinobi.png",
  },
  {
    quote: "As a platform business, we had data coming from different tools but no single view of what was actually happening. BeamX built us an executive dashboard that brought everything into one place. We can now see our users, revenue, retention, and growth across cities in real time. It changed how we run the business day to day.",
    name: "Franklin Chigozie",
    role: "Co-founder, Affixdot",
    photo: "/assets/people/franklin-chigozie.jpg",
  },
  {
    quote: "Running a creative business, it is easy to get lost in the work and miss what the numbers are saying. BeamX helped us see exactly where we were making money, rethink how we attract clients, and choose better work. The result is we are now more focused, more selective with clients, and growing faster with real clarity.",
    name: "Emeka Dioha",
    role: "CEO, Maple Maven Designs",
    photo: "/assets/people/emeka-dioha.jpg",
  },
];

export function Testimonials() {
  return (
    <div className="quotes">
      {QUOTES.map((q) => (
        <figure key={q.name} className="quote">
          <blockquote>&ldquo;{q.quote}&rdquo;</blockquote>
          <figcaption>
            <img src={q.photo} alt="" width={48} height={48} loading="lazy" />
            <span><strong>{q.name}</strong>{q.role}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
