"use client";

export default function AdventurePage() {
  return (
    <main className="bg-white text-gray-900">

      {/* HERO */}

      <section className="relative h-[55vh] sm:h-[65vh] lg:h-[70vh]">

        <img
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070&auto=format&fit=crop"
          alt="Adventure Tourism in India"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 flex items-center justify-center h-full">

          <div className="text-center text-white max-w-5xl px-6">

            <span className="uppercase tracking-[0.4em] text-cyan-300">
              Incredible India
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mt-6 leading-tight">
              Adventure Tourism in India
            </h1>

            <p className="mt-6 text-base sm:text-lg lg:text-xl text-gray-200 leading-7 sm:leading-8 lg:leading-9">
              Explore India's mountains, rivers, forests, deserts,
              islands, coastlines and skies through world-class
              adventure experiences.
            </p>

          </div>

        </div>

      </section>

      {/* CONTENT */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 overflow-hidden">

        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-10 lg:gap-16">

          {/* CONTENTS */}

          <aside className="hidden lg:block sticky top-28 self-start">

            <div className="border rounded-3xl p-8 bg-gray-50 max-h-[85vh] overflow-y-auto">

              <h2 className="text-2xl font-bold mb-6">
                Contents
              </h2>

              <ol className="space-y-3 text-blue-700">

  <li><a href="#intro">1. What is Adventure Tourism?</a></li>

  <li><a href="#whyindia">2. Why India is Famous for Adventure Tourism</a></li>

  <li><a href="#mountain">3. Mountain Adventures</a></li>

  <li><a href="#trekking">4. Trekking</a></li>

  <li><a href="#mountaineering">5. Mountaineering</a></li>

  <li><a href="#rafting">6. River Rafting</a></li>

  <li><a href="#camping">7. Camping</a></li>

  <li><a href="#wildlife">8. Wildlife Adventure</a></li>

  <li><a href="#desert">9. Desert Adventure</a></li>

  <li><a href="#watersports">10. Water Sports</a></li>

  <li><a href="#scuba">11. Scuba Diving</a></li>

  <li><a href="#snorkeling">12. Snorkeling</a></li>

  <li><a href="#surfing">13. Surfing</a></li>

  <li><a href="#kayaking">14. Kayaking and Canoeing</a></li>

  <li><a href="#air">15. Air Adventures</a></li>

  <li><a href="#paragliding">16. Paragliding</a></li>

  <li><a href="#skydiving">17. Skydiving</a></li>

  <li><a href="#balloon">18. Hot-Air Ballooning</a></li>

  <li><a href="#zipline">19. Ziplining</a></li>

  <li><a href="#bungee">20. Bungee Jumping</a></li>

  <li><a href="#cycling">21. Cycling and Mountain Biking</a></li>

  <li><a href="#caves">22. Cave Exploration (Spelunking)</a></li>

  <li><a href="#skiing">23. Skiing and Snowboarding</a></li>

  <li><a href="#forest">24. Adventure in Forests</a></li>

  <li><a href="#islands">25. Island Adventures</a></li>

  <li><a href="#safety">26. Adventure Safety</a></li>

  <li><a href="#eco">27. Eco-Adventure Tourism</a></li>

  <li><a href="#economy">28. Adventure Tourism and the Economy</a></li>

  <li><a href="#challenges">29. Challenges to Adventure Tourism</a></li>

  <li><a href="#regions">Region-wise Adventure Tourism in India</a></li>

  <li><a href="#glance">Adventure Tourism in India at a Glance</a></li>

  <li><a href="#conclusion">Conclusion</a></li>

</ol>

            </div>

          </aside>

          {/* ARTICLE */}

          <article className="space-y-24">

            {/* INTRO */}

            <section id="intro">

              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                1. What is Adventure Tourism?
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                Adventure tourism involves traveling to natural
                destinations to participate in physically challenging,
                exciting, and outdoor recreational activities.
                It combines exploration, thrill, physical fitness,
                and cultural experiences while encouraging
                responsible and sustainable tourism.
              </p>

              <p className="mt-6 text-lg leading-9 text-gray-700">
                Adventure tourism is generally classified into
                three categories: land-based, water-based,
                and air-based adventures.
              </p>

            </section>

            {/* WHY INDIA */}

            <section id="whyindia">

              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                2. Why India is Famous for Adventure Tourism
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                India possesses extraordinary geographical diversity,
                making it one of the world's leading adventure tourism
                destinations. From the Himalayan mountain ranges
                to tropical islands and vast deserts,
                almost every adventure activity can be experienced.
              </p>

              <ul className="list-disc pl-8 mt-8 space-y-3 text-lg">

                <li>The Himalayan Mountains</li>

                <li>7,500 km coastline</li>

                <li>Fast-flowing rivers</li>

                <li>Dense forests</li>

                <li>National Parks</li>

                <li>Deserts and sand dunes</li>

                <li>Snow-covered peaks</li>

                <li>Tropical islands</li>

                <li>Rich biodiversity</li>

              </ul>

            </section>

            {/* MOUNTAIN */}

            <section id="mountain">

              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                3. Mountain Adventures
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                The Himalayan region provides ideal conditions
                for mountain-based adventure sports and attracts
                millions of domestic and international tourists
                every year.
              </p>

              <div className="grid md:grid-cols-2 gap-6 mt-10">

                <div className="border rounded-2xl p-6">

                  <h3 className="text-2xl font-bold">
                    Popular Activities
                  </h3>

                  <ul className="list-disc pl-6 mt-4 space-y-2">

                    <li>Trekking</li>

                    <li>Mountaineering</li>

                    <li>Snow Camping</li>

                    <li>Ice Climbing</li>

                    <li>Skiing</li>

                    <li>Snowboarding</li>

                  </ul>

                </div>

                <div className="border rounded-2xl p-6">

                  <h3 className="text-2xl font-bold">
                    Major Regions
                  </h3>

                  <ul className="list-disc pl-6 mt-4 space-y-2">

                    <li>Ladakh</li>

                    <li>Jammu & Kashmir</li>

                    <li>Himachal Pradesh</li>

                    <li>Uttarakhand</li>

                    <li>Sikkim</li>

                    <li>Arunachal Pradesh</li>

                  </ul>

                </div>

              </div>

            </section>

            {/* TREKKING */}

            <section id="trekking">

              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                4. Trekking
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                Trekking is among India's most popular outdoor
                adventure activities. It allows travelers to
                explore forests, glaciers, mountains, valleys,
                and remote villages while enjoying breathtaking
                natural scenery.
              </p>

              <div className="grid md:grid-cols-2 gap-8 mt-10">

                <div>

                  <h3 className="text-2xl font-bold mb-4">
                    Types
                  </h3>

                  <ul className="list-disc pl-6 space-y-2">

                    <li>Easy Treks</li>

                    <li>Moderate Treks</li>

                    <li>Difficult Treks</li>

                    <li>High-altitude Treks</li>

                    <li>Glacier Treks</li>

                  </ul>

                </div>

                <div>

                  <h3 className="text-2xl font-bold mb-4">
                    Benefits
                  </h3>

                  <ul className="list-disc pl-6 space-y-2">

                    <li>Physical Fitness</li>

                    <li>Nature Exploration</li>

                    <li>Mental Wellness</li>

                    <li>Wildlife Observation</li>

                    <li>Cultural Interaction</li>

                  </ul>

                </div>

              </div>

            </section>

            {/* MOUNTAINEERING */}

            <section id="mountaineering">

              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                5. Mountaineering
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                Mountaineering involves climbing high mountains
                using specialized equipment and technical skills.
                India provides excellent opportunities for both
                beginners and experienced climbers.
              </p>

            </section>

            {/* RAFTING */}

            <section id="rafting">

              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                6. River Rafting
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                River rafting is one of India's most exciting
                water sports, conducted on fast-flowing rivers
                such as the Ganga, Teesta, Brahmaputra,
                Beas, Sutlej, and Zanskar.
              </p>

            </section>

            {/* CAMPING */}

            <section id="camping">

              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                7. Camping
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                Camping allows travelers to stay in natural
                surroundings while enjoying forests, deserts,
                riversides, mountains, beaches,
                and snow-covered landscapes.
              </p>

            </section>

            {/* WILDLIFE */}

            <section id="wildlife">

              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                8. Wildlife Adventure
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                Wildlife adventure combines jungle safaris,
                birdwatching, photography, eco-trails,
                and nature walks while promoting
                biodiversity conservation.
              </p>

            </section>

            {/* DESERT */}

            <section id="desert">

              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                9. Desert Adventure
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                India's western deserts provide camel safaris,
                jeep safaris, sandboarding,
                quad biking, desert camping,
                and traditional cultural performances.
              </p>

            </section>

            {/* WATER */}

            <section id="watersports">

              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                10. Water Sports
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                India's beaches, rivers, lakes,
                and islands provide outstanding
                opportunities for scuba diving,
                snorkeling, surfing, kayaking,
                sailing, parasailing,
                and many other aquatic adventures.
              </p>

            </section>

            {/* SCUBA DIVING */}

<section id="scuba">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    11. Scuba Diving
  </h2>

  <p className="text-lg leading-9 text-gray-700">
    Scuba diving allows visitors to explore India's vibrant
    underwater world using breathing equipment. Coral reefs,
    colorful marine life, underwater caves, and historic
    shipwrecks make scuba diving one of the most exciting
    adventure experiences in India.
  </p>

  <div className="grid md:grid-cols-2 gap-8 mt-10">

    <div className="border rounded-2xl p-6">

      <h3 className="text-2xl font-bold mb-4">
        Major Attractions
      </h3>

      <ul className="list-disc pl-6 space-y-2">

        <li>Coral Reefs</li>

        <li>Marine Life</li>

        <li>Shipwreck Exploration</li>

        <li>Underwater Photography</li>

      </ul>

    </div>

    <div className="border rounded-2xl p-6">

      <h3 className="text-2xl font-bold mb-4">
        Requirements
      </h3>

      <ul className="list-disc pl-6 space-y-2">

        <li>Certified Instructor</li>

        <li>Scuba Equipment</li>

        <li>Swimming Skills (Preferred)</li>

        <li>Safety Briefing</li>

      </ul>

    </div>

  </div>

</section>

{/* SNORKELING */}

<section id="snorkeling">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    12. Snorkeling
  </h2>

  <p className="text-lg leading-9 text-gray-700">
    Snorkeling enables visitors to observe colorful coral reefs,
    tropical fish, and shallow marine ecosystems while floating
    on the surface using a mask, snorkel, and fins. It is an
    excellent activity for beginners and families.
  </p>

</section>

{/* SURFING */}

<section id="surfing">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    13. Surfing
  </h2>

  <p className="text-lg leading-9 text-gray-700">
    Surfing involves riding ocean waves using a specially
    designed surfboard. India's eastern and western coastlines
    provide favorable wave conditions throughout much of the year,
    attracting both beginners and experienced surfers.
  </p>

  <ul className="list-disc pl-8 mt-8 text-lg leading-8">

    <li>Balance</li>

    <li>Swimming Ability</li>

    <li>Timing</li>

    <li>Ocean Awareness</li>

  </ul>

</section>

{/* KAYAKING */}

<section id="kayaking">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    14. Kayaking and Canoeing
  </h2>

  <p className="text-lg leading-9 text-gray-700">
    Kayaking and canoeing are paddle sports enjoyed on rivers,
    lakes, reservoirs, and coastal waters. These activities
    improve physical fitness, balance, navigation skills,
    and coordination while allowing participants to experience
    nature from a unique perspective.
  </p>

</section>

{/* AIR ADVENTURES */}

<section id="air">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    15. Air Adventures
  </h2>

  <p className="text-lg leading-9 text-gray-700">
    Air adventure sports provide breathtaking aerial views
    while offering unforgettable adrenaline-filled experiences.
    These activities combine excitement, professional training,
    and modern safety equipment.
  </p>

  <div className="grid md:grid-cols-2 gap-6 mt-10">

    {[
      "Paragliding",
      "Skydiving",
      "Hot-Air Ballooning",
      "Ziplining",
      "Paramotoring",
      "Microlight Flying",
    ].map((sport) => (

      <div
        key={sport}
        className="border rounded-2xl p-6 hover:shadow-lg transition"
      >
        <h3 className="text-2xl font-semibold">
          {sport}
        </h3>
      </div>

    ))}

  </div>

</section>

{/* PARAGLIDING */}

<section id="paragliding">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    16. Paragliding
  </h2>

  <p className="text-lg leading-9 text-gray-700">
    Paragliding allows participants to soar through the sky
    using a lightweight wing. India offers spectacular
    mountain landscapes and valleys, making it one of the
    most popular destinations for tandem and solo flights.
  </p>

</section>

{/* SKYDIVING */}

<section id="skydiving">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    17. Skydiving
  </h2>

  <p className="text-lg leading-9 text-gray-700">
    Skydiving involves jumping from an aircraft while wearing
    a parachute. After a thrilling freefall, the parachute is
    deployed for a safe descent. It is widely regarded as one
    of the most exciting adventure sports in the world.
  </p>

</section>

{/* HOT AIR BALLOON */}

<section id="balloon">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    18. Hot-Air Ballooning
  </h2>

  <p className="text-lg leading-9 text-gray-700">
    Hot-air ballooning provides peaceful panoramic views of
    mountains, deserts, forests, rivers, and historical
    monuments. Sunrise and sunset flights are especially
    popular among photographers and tourists.
  </p>

</section>

{/* ZIPLINE */}

<section id="zipline">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    19. Ziplining
  </h2>

  <p className="text-lg leading-9 text-gray-700">
    Ziplining involves traveling along a suspended steel cable
    using a pulley system. It combines speed, height,
    breathtaking scenery, and modern safety standards,
    making it a favorite adventure activity.
  </p>

</section>

{/* BUNGEE */}

<section id="bungee">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    20. Bungee Jumping
  </h2>

  <p className="text-lg leading-9 text-gray-700">
    Bungee jumping is one of the world's most thrilling
    adventure sports. Participants leap from a high platform
    while secured with an elastic cord, experiencing a
    controlled freefall before safely rebounding.
  </p>

  <div className="border rounded-2xl p-8 mt-10 bg-gray-50">

    <h3 className="text-2xl font-bold mb-4">
      Why People Love Bungee Jumping
    </h3>

    <ul className="list-disc pl-6 space-y-2 text-lg">

      <li>Extreme Adrenaline Rush</li>

      <li>High Safety Standards</li>

      <li>Professional Supervision</li>

      <li>Unforgettable Experience</li>

    </ul>

  </div>

</section>

{/* CYCLING */}

<section id="cycling">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    21. Cycling and Mountain Biking
  </h2>

  <p className="text-lg leading-9 text-gray-700">
    Cycling and mountain biking provide an exciting way to explore
    India's countryside, forests, deserts, and mountain regions.
    From smooth highways to rugged Himalayan trails, cyclists can
    experience breathtaking scenery while improving endurance,
    balance, and physical fitness.
  </p>

  <div className="grid md:grid-cols-2 gap-8 mt-10">

    <div className="border rounded-2xl p-6">

      <h3 className="text-2xl font-bold mb-4">
        Popular Types
      </h3>

      <ul className="list-disc pl-6 space-y-2">

        <li>Road Cycling</li>

        <li>Mountain Biking</li>

        <li>Forest Trails</li>

        <li>High-Altitude Cycling</li>

        <li>Desert Cycling</li>

      </ul>

    </div>

    <div className="border rounded-2xl p-6">

      <h3 className="text-2xl font-bold mb-4">
        Benefits
      </h3>

      <ul className="list-disc pl-6 space-y-2">

        <li>Cardiovascular Fitness</li>

        <li>Adventure Exploration</li>

        <li>Eco-Friendly Travel</li>

        <li>Improved Endurance</li>

      </ul>

    </div>

  </div>

</section>

{/* CAVES */}

<section id="caves">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    22. Cave Exploration (Spelunking)
  </h2>

  <p className="text-lg leading-9 text-gray-700">
    Cave exploration, also known as spelunking, involves discovering
    natural caves filled with unique geological formations,
    underground rivers, limestone structures, and fascinating
    ecosystems. It requires proper equipment and experienced guides
    to ensure safety.
  </p>

  <ul className="list-disc pl-8 mt-8 space-y-3 text-lg">

    <li>Rock Navigation</li>

    <li>Underground Trekking</li>

    <li>Cave Photography</li>

    <li>Geological Observation</li>

  </ul>

</section>

{/* SKIING */}

<section id="skiing">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    23. Skiing and Snowboarding
  </h2>

  <p className="text-lg leading-9 text-gray-700">
    India's snow-covered Himalayan regions provide excellent
    opportunities for skiing and snowboarding during winter.
    Modern ski resorts, trained instructors, and breathtaking
    alpine scenery attract both beginners and professionals.
  </p>

  <div className="grid md:grid-cols-2 gap-6 mt-10">

    <div className="border rounded-2xl p-6">

      <h3 className="text-2xl font-bold mb-4">
        Popular Activities
      </h3>

      <ul className="list-disc pl-6 space-y-2">

        <li>Alpine Skiing</li>

        <li>Snowboarding</li>

        <li>Snow Trekking</li>

        <li>Cross-Country Skiing</li>

      </ul>

    </div>

    <div className="border rounded-2xl p-6">

      <h3 className="text-2xl font-bold mb-4">
        Essentials
      </h3>

      <ul className="list-disc pl-6 space-y-2">

        <li>Winter Equipment</li>

        <li>Professional Training</li>

        <li>Safety Gear</li>

        <li>Weather Awareness</li>

      </ul>

    </div>

  </div>

</section>

{/* FORESTS */}

<section id="forest">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    24. Adventure in Forests
  </h2>

  <p className="text-lg leading-9 text-gray-700">
    India's forests provide unique opportunities for adventure
    enthusiasts through jungle trekking, river crossings,
    wildlife observation, camping, survival training,
    and nature photography.
  </p>

</section>

{/* ISLANDS */}

<section id="islands">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    25. Island Adventures
  </h2>

  <p className="text-lg leading-9 text-gray-700">
    India's tropical islands offer unforgettable marine adventures,
    crystal-clear waters, coral reefs, and untouched beaches,
    making them ideal for water sports and eco-tourism.
  </p>

  <ul className="list-disc pl-8 mt-8 space-y-3 text-lg">

    <li>Scuba Diving</li>

    <li>Sea Kayaking</li>

    <li>Snorkeling</li>

    <li>Sailing</li>

    <li>Beach Camping</li>

    <li>Dolphin Watching</li>

  </ul>

</section>

{/* SAFETY */}

<section id="safety">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    26. Adventure Safety
  </h2>

  <p className="text-lg leading-9 text-gray-700">
    Safety is the foundation of every successful adventure.
    Participants should always follow professional guidance,
    use certified equipment, and remain aware of environmental
    conditions before participating in any activity.
  </p>

</section>

{/* ECO */}

<section id="eco">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    27. Eco-Adventure Tourism
  </h2>

  <p className="text-lg leading-9 text-gray-700">
    Eco-adventure tourism promotes sustainable travel practices
    by protecting natural ecosystems, supporting local communities,
    reducing pollution, and encouraging responsible tourism.
  </p>

</section>

{/* ECONOMY */}

<section id="economy">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    28. Adventure Tourism and the Economy
  </h2>

  <p className="text-lg leading-9 text-gray-700">
    Adventure tourism contributes significantly to India's economy
    by generating employment, encouraging infrastructure
    development, supporting local businesses, attracting
    international visitors, and promoting sustainable tourism.
  </p>

</section>

{/* CHALLENGES */}

<section id="challenges">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    29. Challenges to Adventure Tourism
  </h2>

  <p className="text-lg leading-9 text-gray-700">
    Despite its enormous potential, adventure tourism faces
    challenges such as environmental degradation, climate change,
    overcrowding, inadequate infrastructure, waste management,
    and safety concerns. Sustainable planning and responsible
    tourism are essential for preserving these destinations.
  </p>

</section>

{/* REGION-WISE ADVENTURE */}

<section id="regions">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    Region-wise Adventure Tourism in India
  </h2>

  <div className="overflow-x-auto">

    <table className="w-full border border-gray-300">

      <thead className="bg-gray-100">

        <tr>

          <th className="border p-4 text-left">Region</th>

          <th className="border p-4 text-left">Major Adventure Activities</th>

        </tr>

      </thead>

      <tbody>

        <tr>

          <td className="border p-4 font-semibold">North India</td>

          <td className="border p-4">Trekking, Mountaineering, Skiing, River Rafting, Camping, Paragliding.</td>

        </tr>

        <tr>

          <td className="border p-4 font-semibold">South India</td>

          <td className="border p-4">Surfing, Scuba Diving, Kayaking, Wildlife Safari, Rock Climbing.</td>

        </tr>

        <tr>

          <td className="border p-4 font-semibold">East India</td>

          <td className="border p-4">River Rafting, Tea Garden Trekking, Wildlife Tourism, Cave Exploration.</td>

        </tr>

        <tr>

          <td className="border p-4 font-semibold">West India</td>

          <td className="border p-4">Desert Safari, Camel Ride, Sandboarding, Coastal Water Sports.</td>

        </tr>

        <tr>

          <td className="border p-4 font-semibold">Central India</td>

          <td className="border p-4">Jungle Safari, Camping, Wildlife Photography, Eco Tourism.</td>

        </tr>

        <tr>

          <td className="border p-4 font-semibold">North-East India</td>

          <td className="border p-4">Mountain Trekking, Bamboo Rafting, Ziplining, Bird Watching.</td>

        </tr>

      </tbody>

    </table>

  </div>

</section>

{/* AT A GLANCE */}

<section id="glance">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    Adventure Tourism in India at a Glance
  </h2>

  <div className="overflow-x-auto">

    <table className="w-full border border-gray-300">

      <thead className="bg-gray-100">

        <tr>

          <th className="border p-4 text-left">Category</th>

          <th className="border p-4 text-left">Examples</th>

        </tr>

      </thead>

      <tbody>

        <tr>

          <td className="border p-4 font-semibold">Mountain</td>

          <td className="border p-4">Trekking, Mountaineering, Skiing</td>

        </tr>

        <tr>

          <td className="border p-4 font-semibold">Water</td>

          <td className="border p-4">Rafting, Scuba Diving, Surfing</td>

        </tr>

        <tr>

          <td className="border p-4 font-semibold">Air</td>

          <td className="border p-4">Paragliding, Skydiving, Ballooning</td>

        </tr>

        <tr>

          <td className="border p-4 font-semibold">Forest</td>

          <td className="border p-4">Camping, Safari, Nature Trails</td>

        </tr>

        <tr>

          <td className="border p-4 font-semibold">Island</td>

          <td className="border p-4">Scuba Diving, Sailing, Beach Camping</td>

        </tr>

      </tbody>

    </table>

  </div>

</section>

{/* CONCLUSION */}

<section id="conclusion">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    Conclusion
  </h2>

  <p className="text-lg leading-9 text-gray-700">
    Adventure tourism in India offers an exceptional combination of
    thrill, natural beauty, cultural diversity, and environmental
    awareness. Whether exploring the Himalayas, rafting through
    powerful rivers, diving into coral reefs, or camping under
    star-filled skies, India provides unforgettable experiences
    for every type of adventurer. Responsible tourism, safety,
    and conservation remain essential to preserving these natural
    treasures for future generations.
  </p>

</section>

          </article>

        </div>

      </section>

    </main>
  );
}