"use client";

export default function NaturePage() {
  return (
    <main className="bg-white text-gray-900">
      {/* HERO */}

      <section className="relative h-[55vh] sm:h-[65vh] lg:h-[70vh]">
        <img
          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=2070&auto=format&fit=crop"
          alt="Nature & Wildlife"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 flex items-center justify-center h-full">
          <div className="text-center text-white max-w-5xl px-6">
            <span className="uppercase tracking-[0.4em] text-green-300">
              Incredible India
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mt-6 leading-tight">
              Nature & Wildlife
            </h1>

            <p className="mt-6 text-base sm:text-lg lg:text-xl text-gray-200 leading-7 sm:leading-8 lg:leading-9">
              Explore India's magnificent mountains, forests, rivers, deserts,
              islands, biodiversity, wildlife and protected ecosystems.
            </p>
          </div>
        </div>
      </section>

      {/* CONTENT */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-10 lg:gap-16">
          {/* SIDEBAR */}

          <aside className="hidden lg:block sticky top-28 self-start">
            <div className="border rounded-3xl p-8 bg-gray-50 max-h-[85vh] overflow-y-auto">
              <h2 className="text-2xl font-bold mb-6">Contents</h2>

              <ol className="space-y-3 text-blue-700">
                <li>
                  <a href="#intro">1. Introduction to Nature & Wildlife</a>
                </li>

                <li>
                  <a href="#geography">2. Geographical Diversity</a>
                </li>

                <li>
                  <a href="#climate">3. Climate and Ecosystems</a>
                </li>

                <li>
                  <a href="#mountains">4. Mountains</a>
                </li>

                <li>
                  <a href="#rivers">5. Rivers and Wetlands</a>
                </li>

                <li>
                  <a href="#forests">6. Forests</a>
                </li>

                <li>
                  <a href="#grasslands">7. Grasslands</a>
                </li>

                <li>
                  <a href="#deserts">8. Deserts</a>
                </li>

                <li>
                  <a href="#coastal">9. Coastal Ecosystems</a>
                </li>

                <li>
                  <a href="#islands">10. Islands</a>
                </li>

                <li>
                  <a href="#biodiversity">11. Biodiversity</a>
                </li>

                <li>
                  <a href="#mammals">12. Mammals</a>
                </li>

                <li>
                  <a href="#birds">13. Birds</a>
                </li>

                <li>
                  <a href="#reptiles">14. Reptiles & Amphibians</a>
                </li>

                <li>
                  <a href="#marine">15. Marine Life</a>
                </li>

                <li>
                  <a href="#flora">16. Flora (Plant Life)</a>
                </li>

                <li>
                  <a href="#endangered">17. Endangered Species</a>
                </li>

                <li>
                  <a href="#parks">18. National Parks</a>
                </li>

                <li>
                  <a href="#sanctuaries">19. Wildlife Sanctuaries</a>
                </li>

                <li>
                  <a href="#biosphere">20. Biosphere Reserves</a>
                </li>

                <li>
                  <a href="#conservation">21. Conservation Projects</a>
                </li>

                <li>
                  <a href="#ecotourism">22. Eco-Tourism</a>
                </li>

                <li>
                  <a href="#photography">23. Wildlife Photography</a>
                </li>

                <li>
                  <a href="#birdwatching">24. Birdwatching</a>
                </li>

                <li>
                  <a href="#relationship">25. Human–Wildlife Relationship</a>
                </li>

                <li>
                  <a href="#environment">26. Environmental Challenges</a>
                </li>

                <li>
                  <a href="#sustainable">27. Sustainable Conservation</a>
                </li>

                <li>
                  <a href="#regions">Region-wise Nature & Wildlife</a>
                </li>

                <li>
                  <a href="#glance">Nature & Wildlife at a Glance</a>
                </li>

                <li>
                  <a href="#conclusion">Conclusion</a>
                </li>
              </ol>
            </div>
          </aside>

          {/* ARTICLE */}

          <article className="space-y-24">
            {/* INTRO */}

            <section id="intro">
              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                1. Introduction to Nature & Wildlife
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                India is one of the world's most biodiverse countries,
                possessing an extraordinary variety of landscapes, ecosystems,
                climates, and wildlife. From the snow-covered Himalayas in the
                north to tropical rainforests, deserts, wetlands, mangroves,
                coral reefs, and islands, India supports thousands of unique
                plant and animal species.
              </p>

              <p className="mt-6 text-lg leading-9 text-gray-700">
                Nature and wildlife are deeply connected with India's culture,
                economy, tourism, and environmental sustainability. The country
                is recognized as one of the world's 17 megadiverse nations.
              </p>
            </section>

            {/* GEOGRAPHY */}

            <section id="geography">
              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                2. Geographical Diversity
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                India's geographical diversity creates numerous habitats
                supporting remarkable biodiversity. Every physical region has
                its own climate, vegetation, wildlife, and ecological
                importance.
              </p>

              <div className="grid md:grid-cols-2 gap-6 mt-10">
                {[
                  "Himalayan Mountains",
                  "Indo-Gangetic Plains",
                  "Peninsular Plateau",
                  "Western Ghats",
                  "Eastern Ghats",
                  "Thar Desert",
                  "Coastal Plains",
                  "Islands",
                ].map((item) => (
                  <div key={item} className="border rounded-2xl p-6">
                    <h3 className="text-2xl font-semibold">{item}</h3>
                  </div>
                ))}
              </div>
            </section>

            {/* CLIMATE */}

            <section id="climate">
              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                3. Climate and Ecosystems
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                India's varied climate ranges from tropical to alpine, creating
                ecosystems that include glaciers, forests, grasslands, deserts,
                wetlands, mangroves, rivers, coral reefs, and coastal habitats.
              </p>

              <ul className="list-disc pl-8 mt-8 space-y-3 text-lg">
                <li>Tropical</li>

                <li>Subtropical</li>

                <li>Temperate</li>

                <li>Alpine</li>

                <li>Desert</li>

                <li>Coastal</li>
              </ul>
            </section>

            {/* MOUNTAINS */}

            <section id="mountains">
              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                4. Mountains
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                India's mountain ecosystems are rich in biodiversity and serve
                as important water sources, climate regulators, and habitats for
                rare wildlife species.
              </p>

              <div className="grid md:grid-cols-2 gap-8 mt-10">
                <div>
                  <h3 className="text-2xl font-bold mb-4">
                    Major Mountain Ranges
                  </h3>

                  <ul className="list-disc pl-6 space-y-2">
                    <li>Himalayas</li>

                    <li>Western Ghats</li>

                    <li>Eastern Ghats</li>

                    <li>Aravalli Range</li>

                    <li>Vindhya Range</li>

                    <li>Satpura Range</li>

                    <li>Nilgiri Hills</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-4">Importance</h3>

                  <ul className="list-disc pl-6 space-y-2">
                    <li>Source of Rivers</li>

                    <li>Wildlife Habitat</li>

                    <li>Climate Regulation</li>

                    <li>Adventure Tourism</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* RIVERS */}

            <section id="rivers">
              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                5. Rivers and Wetlands
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                Rivers and wetlands are lifelines for both wildlife and human
                populations. They provide freshwater, fertile soil, fish
                resources, and habitats for migratory birds and aquatic species.
              </p>
            </section>

            {/* FORESTS */}

            <section id="forests">
              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                6. Forests
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                Forests occupy a significant portion of India's land area and
                support an immense variety of wildlife, plants, and ecological
                services.
              </p>
            </section>

            {/* GRASSLANDS */}

            <section id="grasslands">
              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                7. Grasslands
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                Grasslands are open ecosystems supporting herbivores, predators,
                migratory birds, and numerous endemic plant species.
              </p>
            </section>

            {/* DESERT */}

            <section id="deserts">
              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                8. Deserts
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                India's deserts contain specially adapted plants and animals
                capable of surviving harsh temperatures and scarce water.
              </p>
            </section>

            {/* COAST */}

            <section id="coastal">
              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                9. Coastal Ecosystems
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                India's coastline includes beaches, estuaries, mangroves,
                lagoons, rocky shores, and coral reefs, supporting fisheries and
                marine biodiversity.
              </p>
            </section>

            {/* ISLANDS */}

            <section id="islands">
              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                10. Islands
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                The Andaman & Nicobar Islands and Lakshadweep Islands possess
                unique ecosystems containing coral reefs, tropical forests,
                endemic wildlife, and rich marine biodiversity.
              </p>
            </section>

            {/* BIODIVERSITY */}

            <section id="biodiversity">
              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                11. Biodiversity
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                India is one of the world's richest countries in terms of
                biodiversity. It supports thousands of species of plants,
                animals, birds, reptiles, amphibians, fishes, insects, and
                microorganisms. Many species are endemic, meaning they are found
                nowhere else in the world.
              </p>

              <div className="grid md:grid-cols-2 gap-8 mt-10">
                <div className="border rounded-2xl p-6">
                  <h3 className="text-2xl font-bold mb-4">Includes</h3>

                  <ul className="list-disc pl-6 space-y-2">
                    <li>Flowering Plants</li>
                    <li>Mammals</li>
                    <li>Birds</li>
                    <li>Reptiles</li>
                    <li>Amphibians</li>
                    <li>Fish</li>
                    <li>Marine Organisms</li>
                  </ul>
                </div>

                <div className="border rounded-2xl p-6">
                  <h3 className="text-2xl font-bold mb-4">Importance</h3>

                  <ul className="list-disc pl-6 space-y-2">
                    <li>Ecological Balance</li>
                    <li>Medicinal Resources</li>
                    <li>Food Security</li>
                    <li>Scientific Research</li>
                    <li>Tourism</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* MAMMALS */}

            <section id="mammals">
              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                12. Mammals
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                India is home to some of the world's most iconic mammals,
                ranging from the Bengal Tiger to the Asiatic Lion and Asian
                Elephant. These species occupy forests, mountains, grasslands,
                wetlands, and deserts.
              </p>

              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 mt-10">
                {[
                  "Bengal Tiger",
                  "Asiatic Lion",
                  "Asian Elephant",
                  "Snow Leopard",
                  "Indian Rhinoceros",
                  "Red Panda",
                  "Sloth Bear",
                  "Gaur",
                  "Wild Buffalo",
                ].map((animal) => (
                  <div key={animal} className="border rounded-2xl p-5">
                    {animal}
                  </div>
                ))}
              </div>
            </section>

            {/* BIRDS */}

            <section id="birds">
              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                13. Birds
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                India is a paradise for birdwatchers, hosting over a thousand
                species of resident and migratory birds. Wetlands, forests,
                mountains, grasslands, and coastal ecosystems provide habitats
                for a remarkable diversity of bird life.
              </p>
            </section>

            {/* REPTILES */}

            <section id="reptiles">
              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                14. Reptiles and Amphibians
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                India supports a wide range of reptiles and amphibians that
                contribute to ecosystem balance by controlling pests and
                maintaining healthy food chains.
              </p>

              <ul className="list-disc pl-8 mt-8 space-y-3 text-lg">
                <li>Crocodiles</li>

                <li>Snakes</li>

                <li>Lizards</li>

                <li>Turtles</li>

                <li>Frogs</li>

                <li>Toads</li>

                <li>Salamanders</li>
              </ul>
            </section>

            {/* MARINE */}

            <section id="marine">
              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                15. Marine Life
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                India's seas support dolphins, whales, sharks, rays, coral
                reefs, sea turtles, colorful reef fishes, crustaceans, and
                countless marine organisms that are essential for healthy
                oceans.
              </p>
            </section>

            {/* FLORA */}

            <section id="flora">
              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                16. Flora (Plant Life)
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                India's plant diversity ranges from tropical rainforests to
                alpine vegetation. Forests contain medicinal plants, orchids,
                bamboo, mangroves, flowering trees, shrubs, grasses, and
                economically valuable timber species.
              </p>
            </section>

            {/* ENDANGERED */}

            <section id="endangered">
              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                17. Endangered Species
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                Many species are threatened due to habitat destruction,
                poaching, pollution, invasive species, and climate change.
                Conservation efforts aim to protect these endangered animals and
                restore their natural habitats.
              </p>

              <div className="border rounded-2xl p-8 mt-8 bg-gray-50">
                <h3 className="text-2xl font-bold mb-5">Major Threats</h3>

                <ul className="list-disc pl-6 space-y-2">
                  <li>Habitat Destruction</li>

                  <li>Poaching</li>

                  <li>Pollution</li>

                  <li>Climate Change</li>

                  <li>Invasive Species</li>
                </ul>
              </div>
            </section>

            {/* NATIONAL PARKS */}

            <section id="parks">
              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                18. National Parks
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                India has more than one hundred national parks dedicated to
                conserving wildlife, protecting ecosystems, supporting research,
                and encouraging responsible eco-tourism.
              </p>
            </section>

            {/* SANCTUARIES */}

            <section id="sanctuaries">
              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                19. Wildlife Sanctuaries
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                Wildlife sanctuaries provide protected habitats for animals and
                birds while promoting scientific research, habitat restoration,
                conservation, and nature tourism.
              </p>
            </section>

            {/* BIOSPHERE */}

            <section id="biosphere">
              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                20. Biosphere Reserves
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                Biosphere reserves protect entire ecosystems, balancing
                biodiversity conservation with sustainable development,
                education, research, and community participation.
              </p>
            </section>

            {/* CONSERVATION PROJECTS */}

            <section id="conservation">
              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                21. Conservation Projects
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                India has launched numerous wildlife conservation projects to
                protect endangered species, restore natural habitats, reduce
                human-wildlife conflict, and encourage scientific monitoring.
                These initiatives involve government agencies, researchers,
                local communities, and conservation organizations working
                together to safeguard biodiversity.
              </p>

              <div className="grid md:grid-cols-2 gap-8 mt-10">
                <div className="border rounded-2xl p-6">
                  <h3 className="text-2xl font-bold mb-4">Major Objectives</h3>

                  <ul className="list-disc pl-6 space-y-2">
                    <li>Protect Endangered Species</li>

                    <li>Restore Natural Habitats</li>

                    <li>Reduce Human–Wildlife Conflict</li>

                    <li>Scientific Monitoring</li>

                    <li>Public Awareness</li>
                  </ul>
                </div>

                <div className="border rounded-2xl p-6">
                  <h3 className="text-2xl font-bold mb-4">Famous Projects</h3>

                  <ul className="list-disc pl-6 space-y-2">
                    <li>Project Tiger</li>

                    <li>Project Elephant</li>

                    <li>Project Snow Leopard</li>

                    <li>Crocodile Conservation Project</li>

                    <li>Project Dolphin</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* ECO TOURISM */}

            <section id="ecotourism">
              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                22. Eco-Tourism
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                Eco-tourism encourages responsible travel to natural
                destinations while protecting biodiversity and supporting local
                communities. Visitors are encouraged to respect wildlife, reduce
                waste, and contribute to conservation efforts.
              </p>

              <div className="border rounded-2xl p-8 mt-10 bg-gray-50">
                <h3 className="text-2xl font-bold mb-5">
                  Benefits of Eco-Tourism
                </h3>

                <ul className="list-disc pl-6 space-y-3">
                  <li>Supports Wildlife Conservation</li>

                  <li>Creates Local Employment</li>

                  <li>Promotes Sustainable Tourism</li>

                  <li>Educates Visitors</li>

                  <li>Encourages Environmental Protection</li>
                </ul>
              </div>
            </section>

            {/* PHOTOGRAPHY */}

            <section id="photography">
              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                23. Wildlife Photography
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                Wildlife photography documents biodiversity and spreads
                awareness about conservation. Ethical photography ensures that
                animals are never disturbed while capturing their natural
                behavior.
              </p>

              <div className="grid md:grid-cols-2 gap-8 mt-10">
                <div className="border rounded-2xl p-6">
                  <h3 className="text-2xl font-bold mb-4">Important Skills</h3>

                  <ul className="list-disc pl-6 space-y-2">
                    <li>Patience</li>

                    <li>Camera Knowledge</li>

                    <li>Understanding Animal Behavior</li>

                    <li>Ethical Practices</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* BIRDWATCHING */}

            <section id="birdwatching">
              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                24. Birdwatching
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                Birdwatching is one of India's fastest-growing nature
                activities. The country's wetlands, forests, mountains,
                grasslands, and coastal regions attract thousands of migratory
                and resident birds every year.
              </p>
            </section>

            {/* RELATIONSHIP */}

            <section id="relationship">
              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                25. Human–Wildlife Relationship
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                Wildlife has been deeply connected with Indian civilization for
                thousands of years. Animals appear in mythology, religious
                beliefs, folklore, traditional conservation practices, and rural
                livelihoods. Maintaining peaceful coexistence remains a major
                conservation goal.
              </p>
            </section>

            {/* ENVIRONMENT */}

            <section id="environment">
              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                26. Environmental Challenges
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                India's ecosystems face increasing pressure due to population
                growth, urbanization, industrialization, pollution, and climate
                change. These factors threaten biodiversity and natural
                habitats.
              </p>

              <div className="border rounded-2xl p-8 mt-10">
                <h3 className="text-2xl font-bold mb-5">Major Challenges</h3>

                <ul className="list-disc pl-6 space-y-3">
                  <li>Deforestation</li>

                  <li>Habitat Fragmentation</li>

                  <li>Pollution</li>

                  <li>Climate Change</li>

                  <li>Illegal Wildlife Trade</li>

                  <li>Urban Expansion</li>

                  <li>Overexploitation of Resources</li>
                </ul>
              </div>
            </section>

            {/* SUSTAINABLE */}

            <section id="sustainable">
              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                27. Sustainable Conservation
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                Sustainable conservation combines scientific research, habitat
                protection, afforestation, environmental education, responsible
                tourism, and community participation to preserve India's
                extraordinary biodiversity for future generations.
              </p>
            </section>

            {/* REGION TABLE */}

            <section id="regions">
              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                Region-wise Nature & Wildlife
              </h2>

              <div className="overflow-x-auto">
                <table className="min-w-full border border-gray-300">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="border p-4 text-left">Region</th>

                      <th className="border p-4 text-left">Nature</th>

                      <th className="border p-4 text-left">Wildlife</th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr>
                      <td className="border p-4 font-semibold">North India</td>
                      <td className="border p-4">
                        Himalayas, Glaciers, Alpine Meadows
                      </td>
                      <td className="border p-4">
                        Snow Leopard, Himalayan Monal, Musk Deer
                      </td>
                    </tr>

                    <tr>
                      <td className="border p-4 font-semibold">South India</td>
                      <td className="border p-4">
                        Western Ghats, Beaches, Rainforests
                      </td>
                      <td className="border p-4">
                        Asian Elephant, Nilgiri Tahr, King Cobra
                      </td>
                    </tr>

                    <tr>
                      <td className="border p-4 font-semibold">East India</td>
                      <td className="border p-4">
                        Mangroves, Wetlands, Tea Gardens
                      </td>
                      <td className="border p-4">
                        Indian Rhinoceros, Bengal Tiger
                      </td>
                    </tr>

                    <tr>
                      <td className="border p-4 font-semibold">West India</td>
                      <td className="border p-4">
                        Thar Desert, Salt Marshes, Coast
                      </td>
                      <td className="border p-4">
                        Asiatic Lion, Flamingos, Desert Fox
                      </td>
                    </tr>

                    <tr>
                      <td className="border p-4 font-semibold">
                        Central India
                      </td>
                      <td className="border p-4">
                        Dense Forests, Plateaus, Grasslands
                      </td>
                      <td className="border p-4">
                        Tiger, Leopard, Sloth Bear, Gaur
                      </td>
                    </tr>

                    <tr>
                      <td className="border p-4 font-semibold">
                        North-East India
                      </td>
                      <td className="border p-4">
                        Rainforests, Hills, Bamboo Forests
                      </td>
                      <td className="border p-4">
                        Red Panda, Hornbills, Hoolock Gibbon
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* GLANCE */}

            <section id="glance">
              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                Nature & Wildlife at a Glance
              </h2>

              <div className="overflow-x-auto">
                <table className="min-w-full border border-gray-300">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="border p-4 text-left">Category</th>

                      <th className="border p-4 text-left">Highlights</th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr>
                      <td className="border p-4 font-semibold">
                        Natural Features
                      </td>
                      <td className="border p-4">
                        Mountains, Rivers, Forests, Deserts, Coasts, Islands,
                        Wetlands
                      </td>
                    </tr>

                    <tr>
                      <td className="border p-4 font-semibold">Wildlife</td>
                      <td className="border p-4">
                        Mammals, Birds, Reptiles, Amphibians, Marine Life
                      </td>
                    </tr>

                    <tr>
                      <td className="border p-4 font-semibold">
                        Protected Areas
                      </td>
                      <td className="border p-4">
                        National Parks, Wildlife Sanctuaries, Biosphere Reserves
                      </td>
                    </tr>

                    <tr>
                      <td className="border p-4 font-semibold">Conservation</td>
                      <td className="border p-4">
                        Species Protection, Habitat Restoration, Eco-Tourism
                      </td>
                    </tr>

                    <tr>
                      <td className="border p-4 font-semibold">
                        Major Challenges
                      </td>
                      <td className="border p-4">
                        Climate Change, Pollution, Habitat Loss, Poaching
                      </td>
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
                India's nature and wildlife represent one of the greatest
                natural treasures on Earth. Its mountains, forests, rivers,
                deserts, islands, and marine ecosystems support an extraordinary
                diversity of life. Through conservation, sustainable
                development, scientific research, and public participation,
                India continues working toward preserving this invaluable
                natural heritage for future generations.
              </p>
            </section>
          </article>
        </div>
      </section>
    </main>
  );
}
