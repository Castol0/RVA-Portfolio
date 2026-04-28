const portfolioData = {
  cover: {
    name: "Castolo, Genesis Michael G.",
    course: "BSIT-2H",
    intro:
      "This portfolio presents my major outputs in Reading Visual Arts, showing how I explored observation, composition, digital media, storytelling, and creative development across each lesson.",
    contacts: [
      { label: "Course", value: "GE ELEC 3 - Reading Visual Arts" },
      { label: "Section", value: "BSIT-2H" },
      { label: "Email", value: "castologenesis@gmail.com" },
      { label: "Contact", value: "09276805924" }
    ]
  },
  tableOfContents: [
    { section: "01", title: "Cover Page", description: "Student information and portfolio introduction.", link: "#cover" },
    { section: "02", title: "Artist Statement", description: "A reflection about my learning and growth.", link: "#statement" },
    { section: "03", title: "Module 1", description: "Digital Visual World Collage.", link: "#module-01" },
    { section: "04", title: "Module 2", description: "Still Life Observational Drawing.", link: "#module-02" },
    { section: "05", title: "Module 3", description: "Abstract Composition.", link: "#module-03" },
    { section: "06", title: "Module 4", description: "Representation to Abstraction.", link: "#module-04" },
    { section: "07", title: "Module 5", description: "Filipino-Inspired Pattern Design.", link: "#module-05" },
    { section: "08", title: "Module 6-7", description: "Still Life Drawing with Shading.", link: "#module-06-07" },
    { section: "09", title: "Module 8", description: "Digital Poster.", link: "#module-08" },
    { section: "10", title: "Module 9", description: "Photo Narrative Series.", link: "#module-09" },
    { section: "11", title: "Module 10", description: "Infographic - IT Topic.", link: "#module-10" },
    { section: "12", title: "Module 11", description: "Meme Series Creation.", link: "#module-11" }
  ],
  artistStatement:
    "This portfolio represents my learning journey in the subject Reading Visual Arts and shows how I developed my creativity, observation, and design skills throughout the course. Each module allowed me to explore a different way of creating and understanding art, from drawing based on observation to producing digital designs, photo narratives, and visual compositions. Through these activities, I learned that art is not only about making something attractive, but also about communicating ideas, emotions, and meaning through careful choices in color, form, layout, texture, and symbolism. Some outputs were definitely a challenge and needed me to be more patient and detailed, while others encouraged me to experiment more confidently with style and concept. I also realized that every artwork has its own process, even when the final result looks simple. Overall, this portfolio shows the works I completed and the things I learned from each lesson. It has also reminded me that improvement happens through practice, effort, and trying again when something does not look right at first.",
  modules: [
    {
      number: "01",
      title: "My Visual World",
      medium: "Digital Collage",
      description:
        "You will create a digital collage that represents your daily digital visual environment using 8-12 visual elements.",
      takeaway: "This activity focuses on visual literacy and basic design principles.",
      reflection:
        "For this output, I chose images and symbols that show the things I usually see and enjoy in my digital world. I learned how different pictures, textures, and colors can work together to express personality. This activity helped me understand that a collage can tell a story even without long explanations.",
      image: "assets/portfolio-media/module-1.png"
    },
    {
      number: "02",
      title: "Still Life Observational Drawing",
      medium: "Traditional drawing",
      description:
        "You will create a still life observational drawing that demonstrates the 7 Elements of Art.",
      takeaway: "This activity focuses on observation and the application of the elements of art through drawing.",
      reflection:
        "This drawing helped me practice looking closely at objects before drawing them. I tried to show shape, form, line, and shading through the arrangement. It reminded me that careful observation is important when creating a more realistic artwork.",
      image: "assets/portfolio-media/module-2.jpg"
    },
    {
      number: "03",
      title: "Abstract Composition",
      medium: "Abstract design",
      description:
        "Create an abstract artwork that emphasizes ONE design principle while using multiple visual elements.",
      takeaway: "This activity focuses on applying a design principle through abstract composition and visual experimentation.",
      reflection:
        "In this activity, I focused on arranging shapes and colors in a balanced way. I learned that abstract art does not need to show a real object to create meaning. It allowed me to experiment more freely with repetition, contrast, and visual rhythm.",
      image: "assets/portfolio-media/module-3.png"
    },
    {
      number: "04",
      title: "Representation to Abstraction",
      medium: "Three-version study",
      description:
        "Create one subject in three different representation styles to understand how abstraction works and how the level of representation affects meaning and application.",
      takeaway: "This activity focuses on how a subject changes in meaning and visual effect as it moves from representation toward abstraction.",
      reflection:
        "This work showed me how one subject can change depending on how detailed or simplified it becomes. I started with a recognizable image and slowly reduced it into more abstract forms. It helped me understand that abstraction is a process of choosing what details to keep and what to remove.",
      image: "assets/portfolio-media/module-4.png"
    },
    {
      number: "05",
      title: "Filipino-Inspired Pattern Design",
      medium: "Pattern illustration",
      description:
        "Create an artwork on A4 bond paper with a decorative border inspired by a Philippine indigenous pattern and your full name written in Baybayin as the center design.",
      takeaway: "This activity focuses on cultural inspiration, pattern design, and the visual presentation of identity through Baybayin and indigenous motifs.",
      reflection:
        "For this design, I used Filipino-inspired patterns to make the artwork feel connected to culture. Writing my name in Baybayin made the output more personal and meaningful. I learned that traditional elements can be used creatively while still showing respect for their origin.",
      image: "assets/portfolio-media/module-5.png"
    },
    {
      number: "06-07",
      title: "Still Life Drawing with Shading",
      medium: "Traditional artwork",
      description:
        "Draw a simple still life arrangement from observation using at least two shading techniques such as hatching, cross-hatching, stippling, or blending. Use any drawing medium of your choice.",
      takeaway: "This activity focuses on observational drawing and the use of shading techniques to create form, depth, and value.",
      reflection:
        "This module helped me focus more on light, shadow, and value. I used shading to make the vase look more solid and realistic. It taught me that patience and gradual shading can make a simple object look more complete.",
      image: "assets/portfolio-media/module-6-7.png"
    },
    {
      number: "08",
      title: "Digital Poster",
      medium: "Graphic design",
      description:
        "Create one original digital poster using a free design tool such as Canva, Pixlr, or Photopea. Your poster must promote an event, advocacy, or IT-related campaign of your choice.",
      takeaway: "This activity helped me organize images, text, and decorative elements into a poster with clear theme and visual impact.",
      reflection:
        "Creating this poster helped me practice combining text and images in a clear layout. I wanted the design to look eye-catching while still being easy to understand. This activity showed me how poster design uses both creativity and organization.",
      image: "assets/portfolio-media/module-8.png"
    },
    {
      number: "09",
      title: "Photo Narrative Series",
      medium: "Photography",
      description:
        "Being an IT student is not only about academics, but also about the experiences and people that shape each day. The first image, Another Day of Learning, shows my surroundings before class starts, with empty chairs and quietness that reflect the calm beginning of the day before my classmates arrive. The second image, Reflecting on Our Effort and Progress, is a candid moment of my classmate checking grades with our teacher, which I see as the highlight of the day because it reveals whether our hard work has paid off and how much we have improved throughout the semester. The final image, Home, shows my friends going home, which to me is the most fulfilling part of the day, because not only do we leave with friends we trust and care for, but we also bring with us the learnings and experiences we gained together.",
      takeaway: "",
      reflection:
        "This photo series helped me tell a story using real moments from school life. Each image shows a different part of the day, from quiet preparation to reflection and going home. I learned that photos can communicate mood, memory, and connection when arranged in a meaningful sequence.",
      image: "assets/portfolio-media/module-9-1.jpg",
      series: [
        { label: "Another Day of Learning", image: "assets/portfolio-media/module-9-1.jpg" },
        { label: "Reflecting on Our Effort and Progress", image: "assets/portfolio-media/module-9-2.jpg" },
        { label: "Home", image: "assets/portfolio-media/module-9-3.jpg" }
      ]
    },
    {
      number: "10",
      title: "Infographic - IT Topic",
      medium: "Information design",
      description:
        "You will design one original educational infographic that explains, compares, or visualizes an IT-related topic for a general audience, so that even someone outside the IT field can understand the key message after reading it. The infographic must be created digitally using a free design tool such as Canva.",
      takeaway: "This activity focuses on presenting IT information clearly and visually for a general audience through digital infographic design.",
      reflection:
        "For this infographic, I chose an IT topic that many people can relate to. I organized the information so readers could compare Windows, Mac, and Linux more easily. This activity helped me practice making technical information simpler and more visual.",
      image: "assets/portfolio-media/module-10-1.png",
      series: [
        { label: "Infographic Part 1", image: "assets/portfolio-media/module-10-1.png" },
        { label: "Infographic Part 2", image: "assets/portfolio-media/module-10-2.png" }
      ]
    },
    {
      number: "11",
      title: "Meme Series Creation",
      medium: "Digital media",
      description:
        "In Social Media Visual Culture and Memes, you are tasked to create one original educational meme based on any academic or real-life topic.",
      takeaway: "Apply your understanding of how memes communicate meaning through the combination of image and text while ensuring accuracy, creativity, and relevance.",
      reflection:
        "This meme allowed me to connect humor with a topic related to coding. I used a familiar image format so the message could be understood quickly. It helped me see how memes can be funny while still sharing an educational idea.",
      image: "assets/portfolio-media/module-11.jpg"
    }
  ],
  processDocs: [
    {
      title: "Module 3 - Abstract Composition",
      stage: "Concept to final",
      summary:
        "This work started with shape experiments and color blocking before I chose the final arrangement that created stronger balance and movement.",
      steps: [
        { label: "Sketching", detail: "Made thumbnail layouts to test placement, scale, and contrast." },
        { label: "Revision", detail: "Adjusted the focal point after comparing which arrangement felt more dynamic." },
        { label: "Finalization", detail: "Refined textures and color relationships for a cleaner visual flow." }
      ]
    },
    {
      title: "Module 5 - Filipino-Inspired Pattern Design",
      stage: "Motif development",
      summary:
        "I explored local patterns and symbols, then simplified them into repeatable motifs that still felt connected to Filipino identity.",
      steps: [
        { label: "Research", detail: "Collected visual references from textiles, ornaments, and familiar cultural forms." },
        { label: "Drafting", detail: "Redrew the motifs several times to make them easier to repeat consistently." },
        { label: "Application", detail: "Tested the tile pattern and corrected spacing so the repetition looked seamless." }
      ]
    },
    {
      title: "Module 8 - Digital Poster",
      stage: "Layout refinement",
      summary:
        "The poster improved through several revisions focused on stronger hierarchy, better spacing, and clearer emphasis on the main message.",
      steps: [
        { label: "Wireframe", detail: "Blocked out major text and image areas before choosing final colors." },
        { label: "Adjustment", detail: "Reworked alignment and font sizes to improve readability." },
        { label: "Final export", detail: "Balanced contrast and spacing to make the design presentation-ready." }
      ]
    }
  ],
  footerNote:
    "Update script.js with your real name, section, artist statement, and artwork file paths. If you add images to assets/portfolio-media, they will automatically appear in the slide layouts."
};

const themes = ["theme-dark", "theme-warm", "theme-paper"];

const studentName = document.getElementById("student-name");
const heroCourse = document.getElementById("hero-course");
const heroIntro = document.getElementById("hero-intro");
const heroGrid = document.getElementById("hero-grid");
const tocGrid = document.getElementById("toc-grid");
const moduleDeck = document.getElementById("modules");
const artistStatement = document.getElementById("artist-statement");

studentName.textContent = portfolioData.cover.name;
heroCourse.textContent = portfolioData.cover.course;
heroIntro.textContent = portfolioData.cover.intro;
artistStatement.textContent = portfolioData.artistStatement;

portfolioData.tableOfContents.forEach((item) => {
  const card = document.createElement("a");
  card.className = "toc-card";
  card.href = item.link;
  card.innerHTML = `
    <span>${item.section}</span>
    <strong>${item.title}</strong>
    <p>${item.description}</p>
  `;
  tocGrid.appendChild(card);
});

portfolioData.modules.slice(0, 3).forEach((module, index) => {
  const tile = document.createElement("div");
  tile.className = "hero-tile";

  if (module.image) {
    tile.innerHTML = `<img src="${module.image}" alt="${module.title} preview">`;
  } else {
    tile.innerHTML = `<div class="placeholder-art" aria-hidden="true"></div>`;
  }

  tile.setAttribute("aria-label", `${module.title} feature ${index + 1}`);
  heroGrid.appendChild(tile);
});

portfolioData.modules.forEach((module, index) => {
  const section = document.createElement("section");
  const theme = themes[index % themes.length];
  const reverseClass = index % 2 === 1 ? "reverse" : "";
  const hasSeries = Array.isArray(module.series) && module.series.length;
  const mainImage = module.image
    ? `<img src="${module.image}" alt="${module.title} main output">`
    : `<div class="placeholder-art" aria-hidden="true"></div>`;
  const visualClass = module.image ? "module-main-visual has-image" : "module-main-visual";
  const seriesClass = module.number === "10" ? "module-series infographic-series" : "module-series";
  const showSeriesLabels = module.number !== "10";
  const seriesMarkup = Array.isArray(module.series) && module.series.length
    ? `
      <div class="${seriesClass}">
        ${module.series.map((item) => `
          <figure class="series-card">
            <div class="series-image-wrap">
              <img src="${item.image}" alt="${module.title} - ${item.label}">
            </div>
            ${showSeriesLabels ? `<figcaption>${item.label}</figcaption>` : ""}
          </figure>
        `).join("")}
      </div>
    `
    : "";
  const takeawayMarkup = module.takeaway
    ? `<p class="module-takeaway"><strong>Learning Focus:</strong> ${module.takeaway}</p>`
    : "";
  const reflectionMarkup = module.reflection
    ? `<p class="module-reflection"><strong>Reflection:</strong> ${module.reflection}</p>`
    : "";

  section.className = `module-slide ${theme} ${reverseClass}`.trim();
  section.id = `module-${module.number.toLowerCase()}`;
  section.innerHTML = `
    <div class="module-copy">
      <p class="module-index">Module ${module.number}</p>
      <p class="module-kicker">${module.medium}</p>
      <h2>${module.title}</h2>
      <p class="module-description">${module.description}</p>
      ${takeawayMarkup}
      ${reflectionMarkup}
    </div>
    <div class="module-visual">
      ${hasSeries ? "" : `<div class="${visualClass}">${mainImage}</div>`}
      ${seriesMarkup}
    </div>
  `;
  moduleDeck.appendChild(section);
});

const revealTargets = [
  document.querySelector(".site-header"),
  document.querySelector(".hero-slide"),
  document.querySelector(".toc-slide"),
  document.querySelector(".statement-slide"),
  ...document.querySelectorAll(".module-slide")
].filter(Boolean);

const enableRevealAnimations = () => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealTargets.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  document.body.classList.add("is-ready");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.16,
      rootMargin: "0px 0px -8% 0px"
    }
  );

  revealTargets.forEach((element, index) => {
    element.style.transitionDelay = `${Math.min(index * 18, 70)}ms`;
    observer.observe(element);
  });
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", enableRevealAnimations, { once: true });
} else {
  enableRevealAnimations();
}
