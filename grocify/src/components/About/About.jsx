import { Leaf, DollarSign, Recycle, Users } from "lucide-react";
function AboutUs() {
  return (
    <div className="max-w-[1200px] mx-auto px-10 mt-10">
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-6">
        <span className="text-orange-500">About</span> Us
      </h1>
      <p className="text-lg text-center text-gray-600 max-w-2xl mx-auto mb-12">
        Freshness Delivered to Your Doorstep
      </p>

      <div className="space-y-6 text-gray-700 leading-relaxed text-lg">
        <p>
          At <span className="font-semibold">[Your Website Name]</span>, we
          believe that healthy living starts with fresh and quality food. That’s
          why we are dedicated to bringing you the best selection of groceries –
          from farm-fresh fruits and vegetables to dairy, seafood, and pantry
          essentials – all in one place.
        </p>
        <p>
          We work directly with trusted farmers and suppliers to ensure every
          product meets our high standards of freshness, taste, and
          sustainability. Our goal is simple: to make grocery shopping easier,
          healthier, and more convenient for you and your family.
        </p>
        <p>
          With just a few clicks, your favorite groceries are delivered straight
          to your doorstep. No long queues, no compromises on quality – just
          fresh, affordable, and reliable grocery shopping the way it should be.
        </p>
      </div>

      <div className="mt-12 bg-orange-50 p-8 rounded-2xl shadow-md">
        <h2 className="text-2xl font-bold text-orange-500 mb-4">Our Mission</h2>
        <p className="text-gray-700 text-lg">
          To make healthy, fresh, and sustainable food accessible to every
          household, while supporting local farmers and promoting eco-friendly
          practices.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 text-center mb-32">
        <div className="p-6 rounded-2xl bg-gradient-to-br from-green-100 to-green-200 shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300">
          <Leaf className="mx-auto mb-3 text-green-600 w-10 h-10" />
          <h3 className="font-bold text-lg">Freshness Guaranteed</h3>
          <p className="text-sm text-gray-600 mt-1">
            Direct from farms to your table.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-gradient-to-br from-yellow-100 to-yellow-200 shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300">
          <DollarSign className="mx-auto mb-3 text-yellow-600 w-10 h-10" />
          <h3 className="font-bold text-lg">Affordable Prices</h3>
          <p className="text-sm text-gray-600 mt-1">
            Quality food without breaking the bank.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-100 to-blue-200 shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300">
          <Recycle className="mx-auto mb-3 text-blue-600 w-10 h-10" />
          <h3 className="font-bold text-lg">Eco-Friendly</h3>
          <p className="text-sm text-gray-600 mt-1">
            Sustainable practices for a better planet.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-gradient-to-br from-pink-100 to-pink-200 shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300">
          <Users className="mx-auto mb-3 text-pink-600 w-10 h-10" />
          <h3 className="font-bold text-lg">Customer First</h3>
          <p className="text-sm text-gray-600 mt-1">
            Your satisfaction is our top priority.
          </p>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
