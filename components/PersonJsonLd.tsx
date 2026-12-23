export default function PersonJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Harsh Mhatre",
    url: "https://harshmhatre.vercel.app",
    email: "mailto:harshnmhatre143@gmail.com",
    telephone: "+91-7304055603",
    jobTitle: "Full-Stack Developer",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Navi Mumbai",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    sameAs: [
      "https://github.com/harshnmhatre143",
      "https://www.linkedin.com/in/harshnmhatre/",
    ],
    knowsAbout: [
      "JavaScript",
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "JWT",
      "NextAuth",
      "Razorpay",
      "Groq API",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}