import { MapPin, Phone, Mail } from "lucide-react";

function Contact() {
  return (
    <section className="max-w-[1000px] mx-auto px-6 py-16 text-center w-screen h-[65vh]">
      <h2 className="text-3xl md:text-5xl font-bold mb-6">
        <span className="text-orange-500">Contact</span> Us
      </h2>
      <p className="text-gray-600 max-w-[700px] mx-auto mb-10">
        Have questions, feedback, or need help with your grocery shopping? Our
        team is here to assist you. Reach out anytime, and we’ll get back to you
        as soon as possible!
      </p>

      <div className="space-y-5 text-gray-700">
        <p className="flex items-center justify-center gap-3">
          <MapPin className="w-5 h-5 text-orange-500" />
          <span>
            <span className="font-semibold">Address:</span> 123 Fresh Street,
            Lahore, Pakistan
          </span>
        </p>
        <p className="flex items-center justify-center gap-3">
          <Phone className="w-5 h-5 text-orange-500" />
          <span>
            <span className="font-semibold">Phone:</span> +92 300 1234567
          </span>
        </p>
        <p className="flex items-center justify-center gap-3">
          <Mail className="w-5 h-5 text-orange-500" />
          <span>
            <span className="font-semibold">Email:</span>{" "}
            support@grocerystore.com
          </span>
        </p>
      </div>
    </section>
  );
}

export default Contact;
