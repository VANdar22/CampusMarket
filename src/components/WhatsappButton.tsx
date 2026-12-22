
import whatsapp from "../images/Whatsapp.png";

export default function WhatsAppButton() {
  const phoneNumber = "233537435123";

  const message =
    "Hello SMS HomeFinder, I would like to make an enquiry.";

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-[999] group"
    >

      {/* WhatsApp button */}
      <div className="relative flex items-center gap-3 rounded-full bg-green-500/40 backdrop-blur-xl  p-2 pr-5  transition-all duration-300 hover:scale-110">
        <img
          src={whatsapp}
          alt="WhatsApp"
          className="w-6 h-6 object-contain"
        />

        <span className="font-medium text-gray-800 text-sm whitespace-nowrap">
          Chat with us
        </span>

      </div>
    </a>
  );
}
