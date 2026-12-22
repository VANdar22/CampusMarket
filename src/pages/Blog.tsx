
import ScrollHighlightText from "@/components/ScrollHighlightText";
import RevealImage from "@/components/RevealImage";
import GradualBlur from "@/components/GradualBlur";

const blogs = [
  {
    id: 1,
    title: "A Heartfelt Message of Appreciation from SMS HomeFinder",
    date: "December 22, 2026",
    image:
      "https://plus.unsplash.com/premium_photo-1733259823567-9b681f9dd76e?q=80&w=1170&auto=format&fit=crop",
    content:
      "As the year draws to a close, SMS HomeFinder wishes to express its heartfelt appreciation to everyone who has supported us, worked with us and believed in our brand. Every client, referral, recommendation, inspection and business relationship has contributed to our growth. We recognise that no organisation is perfect, and where we may have fallen short of expectations, we sincerely apologise. Your patience, understanding and continued trust mean everything to us. We are grateful to everyone who has been part of our journey and look forward to building even stronger relationships in the coming year. Thank you for being part of the SMS HomeFinder story."
  },
  {
    id: 2,
    title: "Celebrating Our Valued Clients and Business Partners: A Special Thank You",
    date: "December 22, 2026",
    image:
      "https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=2070&auto=format&fit=crop",
    content:
      "At SMS HomeFinder, we understand that successful real estate relationships are built on trust, professionalism and mutual respect. We would like to specially acknowledge our valued clients and business partners for being part of our journey. Your trust, partnerships, referrals and continued support have been invaluable to us. Thank you for believing in us. Your Next Home. Your Best Move."
  },
  {
    id: 3,
    title: "Luxury Apartments Lead Urban Growth",
    date: "February 10, 2026",
    image:
      "https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=1600&auto=format&fit=crop",
    content:
      "Luxury apartment developments continue expanding across major cities as demand for premium amenities, rooftop spaces, and co-working environments grows steadily."
  }
];

export default function BlogPage() {
  return (
    <div className="relative">

      {/* BLOG CONTENT */}
      <div className="max-w-7xl mx-auto px-4 py-10 md:py-20 grid gap-16 md:gap-24">

        {blogs.map((blog, index) => (
          <div
            key={blog.id}
            className="grid grid-cols-1 lg:grid-cols-2 gap-y-3 lg:gap-y-12 gap-x-12 items-start"          >

            {/* IMAGE */}
            <div
  className={`overflow-hidden w-full leading-none ${
    index % 2 !== 0 ? "lg:order-2" : ""
  }`}
>
              <RevealImage
                src={blog.image}
                alt={blog.title}
              />
            </div>

            {/* CONTENT */}
            <div
  className={`max-w-2xl w-full mt-0 pt-0 ${
    index % 2 !== 0 ? "lg:order-1" : ""
  }`}
>
              {/* DATE */}
              <ScrollHighlightText
                variant="background-blue"
                className="text-sm text-muted-foreground mb-4 md:mb-10 p-3"
              >
                {blog.date}
              </ScrollHighlightText>

              {/* TITLE */}
              <ScrollHighlightText
                variant="background"
                className="text-xl md:text-3xl font-[quicksand] font-medium leading-tight mb-4 md:mb-6"
              >
                {blog.title}
              </ScrollHighlightText>

              {/* DESCRIPTION */}
              <p className="text-muted-foreground leading-7 md:leading-8 text-base md:text-lg font-[quicksand]">
                {blog.content}
              </p>

            </div>

          </div>
        ))}

      </div>

      {/* GRADUAL BLUR */}
      <GradualBlur
        position="bottom"
        height="3rem"
        strength={1}
        layers={8}
        curve="linear"
        exponential
        tint="rgba(255, 255, 255, 0.6)"
        opacity={1}
        saturation={1}
        hoverIntensity={1}
        target="page"
      />

    </div>
  );
}
