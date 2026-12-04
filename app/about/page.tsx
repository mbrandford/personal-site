export default function About() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">About</h1>
      <div className="prose prose-lg">
        <p className="text-gray-700 leading-relaxed">
          I'm Marcus Brandford, a staff researcher at Figma. I lead research into user needs
          and the competitive landscape to shape decisions on what to build and how to bring
          it to market.
        </p>
        <p className="text-gray-700 leading-relaxed mt-4">
          I turn audience and market research into direction for executive investment
          decisions, product roadmaps, and go-to-market strategy. My work combines
          qualitative research, large-scale surveys, and competitive analysis to clarify
          where to compete, what to build, and which audiences to prioritize.
        </p>
        <p className="text-gray-700 leading-relaxed mt-4">
          At Figma, I lead ongoing market intelligence, defined an investment playbook for
          Make, and developed marketing and sales strategy for Weave. My work also spans
          launch positioning for Slides and Dev Mode, cross-functional leadership at Nike,
          and research informing international expansion and competitive strategy for
          Waze, Google Assistant, and Google Cloud.
        </p>
        <p className="text-gray-700 leading-relaxed mt-4">
          <a href="mailto:brandford.m@gmail.com" className="underline underline-offset-2">Get in touch</a>
          {" or "}
          <a href="https://www.linkedin.com/in/marcusbrandford/" className="underline underline-offset-2" target="_blank" rel="noreferrer">connect on LinkedIn</a>.
        </p>
      </div>
    </div>
  );
}
