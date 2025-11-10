import Head from "next/head";

const sections = [
  {
    title: "Years of Dust",
    paragraphs: [
      "Ravi's village of Dhanipur sat between two stubborn hills that trapped the heat and stole the clouds. His father had left him three acres of cracked laterite soil, two tired oxen, and a ledger full of debts to the local trader. Each summer, the river shrank to a trickle. Each monsoon, the runoff slid off the naked fields like water off a clay roof. By the time Ravi turned twenty-six, his mother whispered that perhaps it was time to sell the land and move to the city.",
      "But Ravi remembered how his father used to run his hand through the soil and say, “There is patience in this ground.” He could not let that patience be wasted. Still, the numbers were brutal: the yield from his paddy field had halved in five years, and the pest-chewed okra patch barely paid for seed. He rationed lentils, skipped meals, and postponed repairs to the thatched roof while the village moneylender waited with an impatient ledger."
    ]
  },
  {
    title: "Learning Beyond the Fields",
    paragraphs: [
      "A visiting agricultural officer announced a night-school program run by the district cooperative. Out of pride, most farmers stayed away; the language of nutrient cycles and drip irrigation sounded like gossip from another world. Ravi, driven by empty grain sacks, walked six kilometers each evening to the block development office. In a dim classroom lit by a flickering solar lamp, he learned about soil testing kits, mulching techniques, and the mysteries of vermicomposting.",
      "The class facilitator, Meera, showed him how to mix cow dung, dried leaves, and kitchen scraps to create a raised vermi-bed. She lent him a booklet on System of Rice Intensification (SRI) that emphasized wider spacing, younger seedlings, and alternate wetting and drying of fields. Ravi scribbled notes, filling the margins with questions and village-specific tweaks. He returned home each night exhausted but electrified, the new vocabulary of microbes and capillary action humming in his mind like a fresh monsoon wind."
    ]
  },
  {
    title: "Experimenting in the Backyard",
    paragraphs: [
      "Ravi started small. Beside his cow shed, he built a raised platform from old bricks and bamboo slats, lined it with jute sacks, and layered it with leaves and manure. He introduced a kilogram of red wigglers that Meera sourced from a cooperative in the neighboring district. The bed steamed gently each morning, and within weeks, he harvested rich, dark vermicompost that smelled of rain-soaked earth.",
      "He spread this compost over a narrow experimental plot, planting a trial crop of groundnut intercropped with marigold to deter nematodes. Instead of flood irrigation, he fashioned a crude drip system using perforated plastic bottles buried beside the plants. Ravi tracked soil moisture with a commercial tensiometer borrowed from the cooperative and recorded observations in a notebook: leaf color, pod size, insect visits, even the timing of the village well’s receding waterline."
    ]
  },
  {
    title: "Harvest of Change",
    paragraphs: [
      "The results stunned the village. Ravi's groundnuts developed larger kernels, and the marigolds fetched a small but steady income in the weekly haat. Encouraged, he transplanted rice seedlings using the SRI method, spacing them in a grid with a simple string marker he crafted himself. He irrigated in short pulses, allowing the field to dry before the next watering, trusting the science that roots breathe better in alternating moisture.",
      "That season, his paddy yield increased by sixty percent while his water use dropped nearly by half. With the savings, he repaired the well’s pulley, bought a secondhand solar pump, and paid the first installment of his debt. When a rare pest outbreak hit neighboring farms, Ravi brewed a botanical pesticide with neem leaves, cow urine, and chili paste—another recipe from his training sessions—and shared it freely. The solution curbed the infestation within days."
    ]
  },
  {
    title: "Lighting the Village",
    paragraphs: [
      "Success drew attention. The village headman asked Ravi to speak at the gram sabha. Instead of boasting, he organized a demonstration: rows of seedlings planted the traditional way on one side, SRI spacing on the other. He documented everything on sheets he pinned beneath the banyan tree—input costs, water usage, labor hours. The numbers spoke more convincingly than any speech.",
      "Ravi then negotiated with the bank manager for a group loan to build a community vermicompost shed, arguing that pooled resources would reduce individual risk. He convinced skeptical elders by committing his own savings first. Within months, fifteen families contributed kitchen waste to the shed and shared the compost. He persuaded the block office to install a digital soil health kiosk in the village school, training older students to assist their parents in interpreting the reports."
    ]
  },
  {
    title: "Ripples of Impact",
    paragraphs: [
      "The cooperative recognized Dhanipur as a pilot village. Women from the self-help group began packaging surplus vermicompost under the label “Dhanipur Black Gold” and selling it in nearby markets. Younger farmers experimented with millet varieties that Ravi sourced through agricultural university trials. The solar pump powered a night-time drip schedule for the communal vegetable plot, allowing them to cultivate spinach year-round.",
      "Ravi’s own home transformed. The thatched roof gave way to eco-friendly clay tiles. He installed a bookshelf for his growing stack of agricultural journals and trained his niece to maintain meticulous farm records on a donated tablet. The once-silent courtyard now hosted evening study circles where elders swapped folk wisdom with new research findings, bridging generations of knowledge."
    ]
  },
  {
    title: "Perseverance and Growth",
    paragraphs: [
      "Years after that first night class, Ravi stood beside the revived riverbank as schoolchildren planted vetiver grass to prevent erosion. The village now hosted seasonal innovation fairs, inviting experts to speak and celebrate local experiments. Dhanipur no longer waited helplessly for rain; it planned, conserved, and collaborated.",
      "Ravi still rose before dawn, touching the soil with gratitude, aware that not every crop succeeded and not every idea bore fruit. Yet he embraced setbacks as lessons, not verdicts. His story echoed through Dhanipur: perseverance is not simply enduring hardship, but learning relentlessly, adapting boldly, and lifting others while you climb. In the patient ground he once feared would fail him, Ravi discovered that resilience grows deeper roots than any drought could reach."
    ]
  }
];

export default function Home() {
  return (
    <>
      <Head>
        <title>Seeds of Perseverance</title>
        <meta
          name="description"
          content="A motivational story about Ravi, a farmer from Dhanipur, who transformed his village through innovation and perseverance."
        />
      </Head>
      <main className="page">
        <header className="hero">
          <h1>Seeds of Perseverance</h1>
          <p>
            The journey of Ravi, a farmer from Dhanipur, who turned dust-laden fields into a thriving community through
            curiosity, innovation, and unwavering resilience.
          </p>
        </header>
        <article className="story">
          {sections.map((section) => (
            <section key={section.title} className="story-section">
              <h2>{section.title}</h2>
              {section.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </section>
          ))}
        </article>
        <footer className="footer">
          <p>
            “Perseverance is not simply enduring hardship, but learning relentlessly, adapting boldly, and lifting others
            while you climb.”
          </p>
        </footer>
      </main>
    </>
  );
}
