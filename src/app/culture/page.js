"use client";

export default function CulturePage() {
  return (
    <main className="bg-white text-gray-900">

      {/* HERO SECTION */}

      <section className="relative h-[55vh] sm:h-[65vh] lg:h-[70vh]">

        <img
          src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=2070&auto=format&fit=crop"
          alt="Indian Culture"
          className="absolute inset-0 w-full h-full object-cover"
        />
``
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 flex items-center justify-center h-full">

          <div className="text-center text-white max-w-5xl px-6">

            <span className="uppercase tracking-[0.4em] text-yellow-300">
              Culture of India
            </span>

           <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mt-6 leading-tight">
              Indian Culture
            </h1>

            <p className="mt-6 text-base sm:text-lg lg:text-xl text-gray-200 leading-7 sm:leading-8 lg:leading-9">
              One of the world's oldest and most diverse civilizations,
              known for its rich traditions, religions, languages,
              architecture, festivals, philosophy, arts, and heritage.
            </p>

          </div>

        </div>

      </section>

      {/* CONTENT */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 overflow-hidden">

        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-10 lg:gap-16">

          {/* TABLE OF CONTENTS */}

          <aside className="hidden lg:block sticky top-28 self-start">

            <div className="border rounded-3xl p-8 bg-gray-50 sticky top-28 max-h-[85vh] overflow-y-auto">

              <h2 className="text-2xl font-bold mb-6">
                Contents
              </h2>

              <ol className="space-y-3 text-blue-700">

                <li><a href="#intro">1. Introduction</a></li>

<li><a href="#history">2. Historical Development</a></li>

<li><a href="#geography">3. Geography & Diversity</a></li>

<li><a href="#languages">4. Languages</a></li>

<li><a href="#religions">5. Religions</a></li>

<li><a href="#philosophy">6. Indian Philosophy</a></li>

<li><a href="#family">7. Family System</a></li>

<li><a href="#social">8. Social Structure</a></li>

<li><a href="#festivals">9. Festivals</a></li>

<li><a href="#food">10. Food Culture</a></li>

<li><a href="#clothing">11. Clothing & Textiles</a></li>

<li><a href="#architecture">12. Architecture</a></li>

<li><a href="#dance">13. Dance Forms</a></li>

<li><a href="#music">14. Music</a></li>

<li><a href="#theatre">15. Theatre</a></li>

<li><a href="#literature">16. Literature</a></li>

<li><a href="#painting">17. Painting & Sculpture</a></li>

<li><a href="#handicrafts">18. Handicrafts</a></li>

<li><a href="#martial">19. Martial Arts</a></li>

<li><a href="#science">20. Science & Mathematics</a></li>

<li><a href="#ayurveda">21. Ayurveda & Yoga</a></li>

<li><a href="#customs">22. Customs & Rituals</a></li>

<li><a href="#weddings">23. Indian Weddings</a></li>

<li><a href="#regional">24. Regional Cultures</a></li>

<li><a href="#tribal">25. Tribal Cultures</a></li>

<li><a href="#modern">26. Modern Indian Culture</a></li>

<li><a href="#unesco">27. UNESCO Heritage</a></li>

<li><a href="#challenges">28. Cultural Challenges</a></li>

<li><a href="#global">29. India's Global Influence</a></li>

<li><a href="#conclusion">Conclusion</a></li>

              </ol>

            </div>

          </aside>

          {/* ARTICLE */}

          <article className="space-y-24">

            {/* INTRODUCTION */}

            <section id="intro">

              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                1. Introduction to Indian Culture
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                Indian culture is one of the oldest continuous cultures in the world,
                with a history spanning more than five thousand years. It is recognized
                globally for its remarkable diversity, deep-rooted traditions, spiritual
                philosophies, artistic achievements, and cultural heritage. India has
                evolved through centuries while preserving its identity despite numerous
                social, political, and religious changes.
              </p>

              <p className="mt-6 text-lg leading-9 text-gray-700">
                The country is home to hundreds of languages, multiple religions,
                thousands of communities, and countless traditions. Every region has
                developed its own customs, cuisine, festivals, clothing, music, dance,
                and architecture. Despite these differences, India is united by the
                principle of <strong>"Unity in Diversity"</strong>.
              </p>

            </section>

            {/* HISTORY */}

            <section id="history">

              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                2. Historical Development
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                Indian culture has evolved continuously through different historical
                periods, each contributing to the country's traditions, knowledge,
                architecture, religion, literature, and governance.
              </p>

              <div className="mt-10 space-y-6">

                <div className="border-l-4 border-orange-500 pl-6">

                  <h3 className="text-2xl font-semibold">
                    Indus Valley Civilization
                  </h3>

                  <p className="text-gray-700 mt-2">
                    One of the world's earliest urban civilizations,
                    known for advanced city planning, drainage systems,
                    trade, and craftsmanship.
                  </p>

                </div>

                <div className="border-l-4 border-blue-500 pl-6">

                  <h3 className="text-2xl font-semibold">
                    Vedic Period
                  </h3>

                  <p className="text-gray-700 mt-2">
                    Development of the Vedas, Sanskrit literature,
                    philosophical thought, and religious traditions.
                  </p>

                </div>

                <div className="border-l-4 border-green-500 pl-6">

                  <h3 className="text-2xl font-semibold">
                    Maurya & Gupta Empires
                  </h3>

                  <p className="text-gray-700 mt-2">
                    Expansion of administration, science,
                    mathematics, medicine, literature, and art.
                  </p>

                </div>

                <div className="border-l-4 border-purple-500 pl-6">

                  <h3 className="text-2xl font-semibold">
                    Medieval India
                  </h3>

                  <p className="text-gray-700 mt-2">
                    Delhi Sultanate and Mughal Empire introduced
                    Indo-Islamic architecture, miniature paintings,
                    music, and cultural integration.
                  </p>

                </div>

                <div className="border-l-4 border-red-500 pl-6">

                  <h3 className="text-2xl font-semibold">
                    Modern India
                  </h3>

                  <p className="text-gray-700 mt-2">
                    British influence, freedom movement,
                    constitutional democracy, and modernization
                    shaped contemporary Indian society.
                  </p>

                </div>

              </div>

            </section>

            {/* GEOGRAPHY */}

            <section id="geography">

              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                3. Geography and Cultural Diversity
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                India's geography ranges from the Himalayas in the north
                to the Indian Ocean in the south, deserts in the west,
                fertile plains in the north, forests in central India,
                and tropical coasts in the east and west.
              </p>

              <p className="mt-6 text-lg leading-9 text-gray-700">
                Geography strongly influences food habits,
                occupations, architecture, clothing,
                festivals, and local traditions.
              </p>

            </section>

            {/* LANGUAGES */}

            <section id="languages">

              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                4. Languages
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                India is among the world's most linguistically diverse countries,
                with 22 scheduled languages and hundreds of regional languages
                spoken across different states.
              </p>

              <ul className="list-disc pl-8 mt-8 space-y-3 text-lg leading-8">

                <li>Hindi</li>

                <li>English</li>

                <li>Bengali</li>

                <li>Tamil</li>

                <li>Telugu</li>

                <li>Kannada</li>

                <li>Marathi</li>

                <li>Gujarati</li>

                <li>Punjabi</li>

                <li>Malayalam</li>

              </ul>

            </section>

            {/* RELIGIONS */}

            <section id="religions">

              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                5. Religions
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                India is the birthplace of Hinduism, Buddhism,
                Jainism, and Sikhism while also being home to
                Islam, Christianity, Judaism, Zoroastrianism,
                and the Baháʼí Faith.
              </p>

            </section>

            {/* PHILOSOPHY */}

            <section id="philosophy">

              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                6. Indian Philosophy
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                Indian philosophy focuses on understanding life,
                ethics, knowledge, spirituality, and liberation.
                Concepts such as Dharma, Karma, Moksha,
                Yoga, and Ahimsa have shaped Indian civilization
                for thousands of years.
              </p>

            </section>

            {/* FAMILY */}

            <section id="family">

              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                7. Family System
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                Family has always been the foundation of Indian society.
                Traditionally, joint families were common, emphasizing
                respect for elders, unity, hospitality,
                and collective responsibility.
              </p>

            </section>

            {/* SOCIAL */}

            <section id="social">

              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                8. Social Structure
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                Indian society consists of diverse communities,
                cultures, professions, and lifestyles.
                Urbanization and modernization continue to reshape
                society while preserving traditional values.
              </p>

            </section>

            {/* FESTIVALS */}

            <section id="festivals">

              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                9. Festivals
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                India celebrates hundreds of festivals throughout the year.
                These occasions strengthen social harmony,
                religious devotion, and cultural identity.
              </p>

            </section>

            {/* FOOD */}

            <section id="food">

              <h2 className="text-5xl font-bold border-b pb-4 mb-8">
                10. Food Culture
              </h2>

              <p className="text-lg leading-9 text-gray-700">
                Indian cuisine is famous for its rich spices,
                balanced flavors, and regional diversity.
                Every state has its own signature dishes,
                cooking methods, and traditional ingredients.
              </p>

            </section>

            {/* CLOTHING */}

<section id="clothing">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    11. Clothing and Textiles
  </h2>

  <p className="text-lg leading-9 text-gray-700">
    Indian clothing reflects the country's diverse climate, traditions,
    history, and regional identities. Traditional attire differs from one
    state to another, with every region having its own weaving techniques,
    embroidery styles, and fabrics. Clothing in India is not merely a means
    of covering the body but also represents cultural identity, social
    customs, religious beliefs, and artistic craftsmanship.
  </p>

  <p className="mt-6 text-lg leading-9 text-gray-700">
    Some of the most popular traditional garments include the Saree,
    Salwar Kameez, Dhoti, Kurta-Pajama, Sherwani, Lehenga, Lungi,
    Mundu, and Phiran. India is internationally recognized for its
    silk, cotton, Banarasi silk, Kanchipuram silk, Pashmina wool,
    Bandhani, Chikankari, Kalamkari, and numerous handloom traditions.
  </p>

</section>

{/* ARCHITECTURE */}

<section id="architecture">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    12. Architecture
  </h2>

  <p className="text-lg leading-9 text-gray-700">
    Indian architecture represents thousands of years of artistic,
    religious, and engineering excellence. Every dynasty contributed
    unique styles that continue to attract visitors from around the
    world. Temples, forts, palaces, caves, mosques, churches, and
    colonial buildings together showcase India's architectural diversity.
  </p>

  <div className="grid md:grid-cols-2 gap-6 mt-10">

    {[
      "Temple Architecture",
      "Buddhist Architecture",
      "Indo-Islamic Architecture",
      "Mughal Architecture",
      "Colonial Architecture",
      "Modern Indian Architecture",
    ].map((style) => (

      <div
        key={style}
        className="border rounded-2xl p-6 hover:shadow-lg transition"
      >
        <h3 className="text-2xl font-semibold">
          {style}
        </h3>
      </div>

    ))}

  </div>

</section>

{/* DANCE */}

<section id="dance">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    13. Dance Forms
  </h2>

  <p className="text-lg leading-9 text-gray-700">
    Dance has always played an important role in Indian culture.
    Classical dances are deeply connected with mythology,
    devotion, storytelling, and music, whereas folk dances
    celebrate harvests, festivals, marriages, and community life.
  </p>

  <ul className="grid md:grid-cols-2 gap-3 mt-8 text-lg list-disc pl-6">

    <li>Bharatanatyam</li>
    <li>Kathak</li>
    <li>Kathakali</li>
    <li>Odissi</li>
    <li>Kuchipudi</li>
    <li>Manipuri</li>
    <li>Mohiniyattam</li>
    <li>Sattriya</li>

  </ul>

</section>

{/* MUSIC */}

<section id="music">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    14. Music
  </h2>

  <p className="text-lg leading-9 text-gray-700">
    Indian music has evolved over thousands of years and is broadly
    classified into Hindustani Classical Music of North India and
    Carnatic Classical Music of South India. Music is an important
    part of religious ceremonies, festivals, theatre, films, and
    everyday life.
  </p>

  <div className="grid md:grid-cols-2 gap-8 mt-10">

    <div className="border rounded-2xl p-6">

      <h3 className="text-2xl font-bold mb-4">
        Hindustani Music
      </h3>

      <p className="text-gray-700 leading-8">
        Developed mainly in North India with influences from Persian
        traditions. Famous instruments include Sitar, Tabla,
        Santoor, Sarod, and Flute.
      </p>

    </div>

    <div className="border rounded-2xl p-6">

      <h3 className="text-2xl font-bold mb-4">
        Carnatic Music
      </h3>

      <p className="text-gray-700 leading-8">
        Originating in South India, Carnatic music focuses on
        devotional compositions accompanied by Veena,
        Mridangam, Violin, and Flute.
      </p>

    </div>

  </div>

</section>

{/* THEATRE */}

<section id="theatre">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    15. Theatre
  </h2>

  <p className="text-lg leading-9 text-gray-700">
    Traditional Indian theatre combines music, dance,
    storytelling, costumes, and mythology. Folk theatre
    continues to entertain audiences across villages and
    towns while preserving centuries-old traditions.
  </p>

  <ul className="list-disc pl-8 mt-8 text-lg leading-9">

    <li>Yakshagana</li>

    <li>Nautanki</li>

    <li>Jatra</li>

    <li>Tamasha</li>

    <li>Bhavai</li>

  </ul>

</section>

{/* LITERATURE */}

<section id="literature">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    16. Literature
  </h2>

  <p className="text-lg leading-9 text-gray-700">
    India possesses one of the richest literary traditions in the
    world. Ancient scriptures, epics, devotional poetry,
    philosophical writings, and modern literature have influenced
    generations of readers across the globe.
  </p>

  <ul className="list-disc pl-8 mt-8 text-lg leading-9">

    <li>Vedas</li>

    <li>Upanishads</li>

    <li>Ramayana</li>

    <li>Mahabharata</li>

    <li>Sangam Literature</li>

    <li>Bhakti Literature</li>

    <li>Modern Indian Novels</li>

  </ul>

</section>

{/* PAINTINGS */}

<section id="painting">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    17. Painting and Sculpture
  </h2>

  <p className="text-lg leading-9 text-gray-700">
    Indian painting and sculpture have flourished from prehistoric
    cave paintings to modern contemporary art. Every period has
    contributed unique artistic styles inspired by religion,
    mythology, royalty, and everyday life.
  </p>

  <div className="grid md:grid-cols-2 gap-6 mt-10">

    {[
      "Madhubani",
      "Warli",
      "Pattachitra",
      "Kalamkari",
      "Miniature Paintings",
      "Temple Sculptures",
    ].map((art) => (

      <div
        key={art}
        className="border rounded-2xl p-6"
      >
        <h3 className="text-2xl font-semibold">
          {art}
        </h3>
      </div>

    ))}

  </div>

</section>

{/* HANDICRAFTS */}

<section id="handicrafts">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    18. Handicrafts
  </h2>

  <p className="text-lg leading-9 text-gray-700">
    India is internationally famous for its handicrafts.
    Millions of artisans continue to preserve traditional
    skills passed down through generations.
  </p>

  <ul className="grid md:grid-cols-2 gap-4 mt-8 list-disc pl-6 text-lg">

    <li>Pottery</li>

    <li>Wood Carving</li>

    <li>Marble Work</li>

    <li>Brass Work</li>

    <li>Handloom Weaving</li>

    <li>Carpet Making</li>

    <li>Bamboo Crafts</li>

  </ul>

</section>

{/* MARTIAL ARTS */}

<section id="martial">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    19. Martial Arts
  </h2>

  <p className="text-lg leading-9 text-gray-700">
    India has several traditional martial arts that combine
    discipline, physical fitness, meditation, and self-defense.
    Many of these traditions continue to be practiced and taught
    today.
  </p>

  <ul className="list-disc pl-8 mt-8 text-lg leading-9">

    <li>Kalaripayattu</li>

    <li>Gatka</li>

    <li>Silambam</li>

    <li>Thang-Ta</li>

    <li>Mardani Khel</li>

  </ul>

</section>

{/* SCIENCE */}

<section id="science">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    20. Science and Mathematics
  </h2>

  <p className="text-lg leading-9 text-gray-700">
    Ancient India made remarkable contributions to science,
    astronomy, medicine, mathematics, metallurgy, and engineering.
    Scholars such as Aryabhata, Brahmagupta, Charaka, and
    Sushruta developed theories and discoveries that influenced
    civilizations across the world.
  </p>

  <ul className="list-disc pl-8 mt-8 text-lg leading-9">

    <li>Concept of Zero</li>

    <li>Decimal Number System</li>

    <li>Algebra</li>

    <li>Astronomy</li>

    <li>Surgery</li>

    <li>Ayurvedic Medicine</li>

    <li>Metallurgy</li>

  </ul>

</section>

{/* AYURVEDA */}

<section id="ayurveda">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    21. Ayurveda and Yoga
  </h2>

  <p className="text-lg leading-9 text-gray-700">
    Ayurveda, meaning "The Science of Life," is one of the world's
    oldest healthcare systems, originating in India over 3,000 years
    ago. It emphasizes maintaining balance between the body, mind,
    and spirit through natural remedies, nutrition, meditation, and
    healthy living. Ayurveda continues to influence modern wellness
    practices around the world.
  </p>

  <p className="mt-6 text-lg leading-9 text-gray-700">
    Yoga, another ancient Indian contribution, combines physical
    postures, breathing techniques, meditation, and mental discipline.
    Today, yoga is practiced globally for improving flexibility,
    physical fitness, emotional well-being, and spiritual growth.
  </p>

</section>

{/* CUSTOMS */}

<section id="customs">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    22. Customs and Rituals
  </h2>

  <p className="text-lg leading-9 text-gray-700">
    Customs and traditions form an integral part of Indian culture.
    Although practices vary across communities and regions, many
    rituals share common values such as respect, gratitude,
    spirituality, hospitality, and harmony with nature.
  </p>

  <ul className="list-disc pl-8 mt-8 space-y-3 text-lg leading-8">

    <li>Greeting people with "Namaste".</li>

    <li>Touching elders' feet to seek blessings.</li>

    <li>Lighting lamps during religious ceremonies.</li>

    <li>Seasonal fasting and festivals.</li>

    <li>Community meals and religious gatherings.</li>

    <li>Temple visits and daily prayers.</li>

  </ul>

</section>

{/* WEDDINGS */}

<section id="weddings">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    23. Indian Weddings
  </h2>

  <p className="text-lg leading-9 text-gray-700">
    Indian weddings are among the most colorful and elaborate
    celebrations in the world. They combine religious rituals,
    family traditions, music, dance, and grand feasts. Wedding
    ceremonies differ across religions and regions, but all
    emphasize family unity and lifelong commitment.
  </p>

  <div className="grid md:grid-cols-2 gap-6 mt-10">

    {[
      "Traditional Attire",
      "Religious Ceremonies",
      "Music & Dance",
      "Grand Feasts",
      "Family Participation",
      "Regional Customs",
    ].map((item) => (

      <div
        key={item}
        className="border rounded-2xl p-6"
      >
        <h3 className="text-2xl font-semibold">
          {item}
        </h3>
      </div>

    ))}

  </div>

</section>

{/* REGIONAL CULTURES */}

<section id="regional">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    24. Regional Cultures
  </h2>

  <p className="text-lg leading-9 text-gray-700">
    India's cultural diversity is best understood through its
    regions. Every region possesses unique languages, festivals,
    cuisines, architecture, music, and artistic traditions.
  </p>

  <div className="overflow-x-auto mt-10">

    <table className="w-full border border-gray-300">

      <thead className="bg-gray-100">

        <tr>

          <th className="border p-4 text-left">
            Region
          </th>

          <th className="border p-4 text-left">
            Cultural Highlights
          </th>

        </tr>

      </thead>

      <tbody>

        <tr>

          <td className="border p-4 font-semibold">
            North India
          </td>

          <td className="border p-4">
            Himalayan traditions, Mughal heritage,
            Sikh culture, wheat-based cuisine.
          </td>

        </tr>

        <tr>

          <td className="border p-4 font-semibold">
            South India
          </td>

          <td className="border p-4">
            Temple architecture, Carnatic music,
            Bharatanatyam, rice-based cuisine.
          </td>

        </tr>

        <tr>

          <td className="border p-4 font-semibold">
            East India
          </td>

          <td className="border p-4">
            Durga Puja, literature,
            tea gardens, river culture.
          </td>

        </tr>

        <tr>

          <td className="border p-4 font-semibold">
            West India
          </td>

          <td className="border p-4">
            Garba, colorful textiles,
            deserts, coastal traditions.
          </td>

        </tr>

        <tr>

          <td className="border p-4 font-semibold">
            Central India
          </td>

          <td className="border p-4">
            Tribal heritage, forests,
            wildlife and folk traditions.
          </td>

        </tr>

        <tr>

          <td className="border p-4 font-semibold">
            Northeast India
          </td>

          <td className="border p-4">
            Indigenous cultures,
            bamboo crafts,
            vibrant festivals.
          </td>

        </tr>

      </tbody>

    </table>

  </div>

</section>

{/* TRIBAL */}

<section id="tribal">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    25. Tribal Cultures
  </h2>

  <p className="text-lg leading-9 text-gray-700">
    India has over 700 recognized tribal communities, each with
    distinct languages, customs, art forms, festivals, music,
    traditional occupations, and spiritual beliefs. Tribal
    societies contribute significantly to India's cultural
    diversity and ecological knowledge.
  </p>

</section>

{/* MODERN */}

<section id="modern">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    26. Modern Indian Culture
  </h2>

  <p className="text-lg leading-9 text-gray-700">
    Modern India represents a unique blend of tradition and
    innovation. Rapid urbanization, education, technology,
    cinema, fashion, entrepreneurship, and digital media
    have transformed lifestyles while preserving traditional
    values and cultural identity.
  </p>

</section>

{/* UNESCO */}

<section id="unesco">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    27. UNESCO Heritage
  </h2>

  <p className="text-lg leading-9 text-gray-700">
    India is home to numerous UNESCO World Heritage Sites,
    including historical monuments, ancient temples,
    caves, forts, national parks, and living cultural
    traditions that preserve the country's rich heritage
    for future generations.
  </p>

</section>

{/* CHALLENGES */}

<section id="challenges">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    28. Cultural Challenges
  </h2>

  <p className="text-lg leading-9 text-gray-700">
    Indian culture faces several contemporary challenges,
    including globalization, urbanization, loss of
    traditional crafts, declining regional languages,
    environmental degradation, and commercialization
    of cultural heritage. Government initiatives and
    community efforts continue to preserve India's
    diverse traditions.
  </p>

</section>

{/* GLOBAL */}

<section id="global">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    29. India's Global Influence
  </h2>

  <p className="text-lg leading-9 text-gray-700">
    Indian culture has significantly influenced the world
    through Yoga, Ayurveda, cuisine, spirituality,
    philosophy, Bollywood cinema, classical music,
    dance, literature, science, and information
    technology. Indian festivals are celebrated globally,
    while millions of people continue to embrace Indian
    traditions and values.
  </p>

</section>

{/* CONCLUSION */}

<section id="conclusion">

  <h2 className="text-5xl font-bold border-b pb-4 mb-8">
    Conclusion
  </h2>

  <p className="text-lg leading-9 text-gray-700">
    Indian culture is a remarkable blend of ancient traditions,
    philosophical wisdom, artistic excellence, scientific
    achievements, and modern innovation. Its diversity is not
    merely reflected in languages, religions, festivals, or
    cuisine but also in the everyday lives of its people.
    Despite centuries of change, India continues to preserve
    its cultural identity while embracing progress and
    globalization. This unique balance between tradition
    and modernity makes Indian culture one of the richest
    and most influential civilizations in the world.
  </p>

</section>


          </article>

        </div>

      </section>

    </main>
  );
}