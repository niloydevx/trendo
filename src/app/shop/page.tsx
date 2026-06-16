"use client";

export default function EditorialPage() {
  const articles = [
    {
      id: 1,
      desc: "Every video is instantly shoppable.",
      image: "/shop/1.jpeg",
    },
    {
      id: 2,
      desc: "​From curated edits to beauty routines.",
      image: "/shop/2.jpeg",
    },
    {
      id: 3,
      desc: "creators share looks you can buy directly from the feed.",
      image: "/shop/3.jpeg",
    },
    {
      id: 4,
      desc: "No redirects. No endless searching.",
      image: "/shop/4.jpeg",
    },
    {
      id: 5,
      desc: "​See it. Tap it. Own it.",
      image: "/shop/5.jpeg",
    },
  ];

  return (
    <div className="editorial">

      {/* HEADER */}
      <div className="header">
        <span className="page-hero-head">Shop the look</span>
      </div>

      {/* ARTICLES */}
      {articles.map((item) => (
        <div className="row" key={item.id}>

          {/* IMAGE */}
          <div className="image">
            <img src={item.image} />
          </div>

          {/* CONTENT */}
          <div className="content">
            <p>{item.desc}</p>
          </div>
        </div>
      ))}
      <p
        style={{
          fontFamily: 'Arial, sans-serif',
          fontSize: 'clamp(16px, 4vw, 24px)', // responsive font
          color: '#fff',
          marginBottom: '24px',
          marginTop: '20px',
          textAlign: 'center',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis', // overflow hole "..." dibe
        }}
      >
        The new era of fashion discovery
      </p>
    </div>
  );
}