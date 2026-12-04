"use client";

import { useEffect, useRef, useState } from "react";

function mediaPosterUrl(mediaSrc: string) {
  return mediaSrc.replace(/\.mp4$/i, ".jpg");
}

export default function Home() {
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [isFooterVisible, setIsFooterVisible] = useState(false);
  const projectRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const mobileVideoRefs = useRef<Map<string, HTMLVideoElement>>(new Map());
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const footerRef = useRef<HTMLDivElement | null>(null);
  const mobileScrollRef = useRef<HTMLDivElement | null>(null);
  const lastActiveProjectRef = useRef<{
    id: string;
    title: string;
    description: string;
    mediaSrc: string;
  } | null>(null);

  const projectsData = [
    {
      year: "2026",
      items: [
        {
          id: "2026-market-intelligence-tracker",
          title: "Market intelligence tracker",
          description:
            "I lead Figma's market intelligence tracker, providing a company-wide assessment of where Figma stands in the market. By tracking how audience needs, brand perceptions, and competitors evolve over time, I give executives an ongoing evidence base for decisions about where to invest next.",
          mediaSrc: "/projects/web/figma-brand.mp4",
        },
        {
          id: "2026-figma-weave",
          title: "Figma Weave",
          description:
            "I mapped the rapidly shifting landscape of image generation tools and defined the audience profiles and market opportunities for Weave. I translated that research into a marketing strategy and sales playbook to steer its next chapter of growth as a Figma company.",
          mediaSrc: "/projects/web/figma-weave.mp4",
        },
      ],
    },
    {
      year: "2025",
      items: [
        {
          id: "2025-figma-make",
          title: "Figma Make",
          description:
            "I established an early understanding of the rapidly evolving, technically complex market for AI prototyping tools, identifying Figma's position, strengths, and competitive gaps. I turned that research into a playbook for where to invest and what to build next to keep Figma Make competitive.",
          mediaSrc: "/projects/web/figma-make.mp4",
        },
        {
          id: "2025-figma-sites",
          title: "Figma Sites",
          description:
            "I led market analysis and concept testing to define how Figma Sites could expand beyond experienced designers. By identifying unmet audience needs and gaps in competing products, I translated opportunities for differentiation into direction for product strategy and roadmap investment.",
          mediaSrc: "/projects/web/figma-sites.mp4",
        },
      ],
    },
    {
      year: "2024",
      items: [
        {
          id: "2024-figma-slides",
          title: "Figma Slides",
          description:
            "I led product strategy and positioning for Figma Slides' launch in a category dominated by established competitors. I combined audience research and competitive analysis to define where the product could win, how to position it, and where to focus the team's resources.",
          mediaSrc: "/projects/web/figma-slides.mp4",
        },
        {
          id: "2024-figjam",
          title: "FigJam",
          description:
            "I led research into enterprise workflows, buyer priorities, and purchasing behavior as the whiteboard software market reset after COVID. I translated that market understanding into recommendations for FigJam's product direction, sales enablement, and team investment priorities.",
          mediaSrc: "/projects/web/figjam.mp4",
        },
      ],
    },
    {
      year: "2023",
      items: [
        {
          id: "2023-dev-mode",
          title: "Dev Mode",
          description:
            "I led concept testing with designers and developers to shape the launch of Figma's first developer product. The research informed Dev Mode's positioning for a new audience and gave the team an evidence base for launch planning and adoption expectations.",
          mediaSrc: "/projects/web/dev-mode.mp4",
        },
      ],
    },
    {
      year: "2022",
      items: [
        {
          id: "2022-figma-com",
          title: "Figma.com",
          description:
            "I brought audience research into the Figma.com rebuild to shape how the company communicates its value to prospective users. My research informed the site's information hierarchy, messaging, and page flows, connecting audience needs to the experience of discovering and evaluating Figma.",
          mediaSrc: "/projects/web/figmadotcom.mp4",
        },
      ],
    },
    {
      year: "2021",
      items: [
        {
          id: "2021-nike",
          title: "Nike.com search",
          description:
            "I led a cross-functional team across engineering, design, and data science to set the roadmap and ship improvements to Nike.com search. We focused on shoppers' most common search intents, translating their needs into priorities for the search experience and the results it delivers.",
          mediaSrc: "/projects/web/nike-search.mp4",
        },
      ],
    },
    {
      year: "2020",
      items: [
        {
          id: "2020-waze",
          title: "Waze",
          description:
            "I developed global audience segmentation and go-to-market strategy for Waze's international carpool launch. Drawing on interviews across three countries and a 12,000-person survey, I quantified the market opportunity and identified the audience needs that should guide expansion.",
          mediaSrc: "/projects/web/waze.mp4",
        },
      ],
    },
    {
      year: "2019",
      items: [
        {
          id: "2019-google-assistant",
          title: "Google Assistant",
          description:
            "I identified how Google Assistant could differentiate from Alexa and Siri through more than 30 creative focus groups across the US. I translated research on audience needs, use cases, and messaging into competitive positioning and value propositions for the product.",
          mediaSrc: "/projects/web/google-assistant.mp4",
        },
      ],
    },
    {
      year: "2018",
      items: [
        {
          id: "2018-google-cloud",
          title: "Google Cloud",
          description:
            "I developed international sales enablement strategy and competitive positioning for Google Cloud against Microsoft Azure and AWS. Drawing on around 80 customer interviews, I created a sales narrative adopted by teams across North America and EMEA.",
          mediaSrc: "/projects/web/google-cloud.mp4",
        },
      ],
    },
  ];

  useEffect(() => {
    const findActiveProject = () => {
      const scrollY = window.scrollY;
      
      // Check if we should hide based on scroll position
      if (scrollY < 100) {
        setHasScrolled(false);
        setActiveProjectId(null);
        return;
      }
      
      // Enable highlighting once scrolled past 150px
      if (scrollY > 150 && !hasScrolled) {
        setHasScrolled(true);
      }
      
      // Don't find active project until we've scrolled enough
      if (!hasScrolled && scrollY <= 150) {
        return;
      }

      // Define the "active zone" in the center of the viewport
      const viewportHeight = window.innerHeight;
      const zoneTop = viewportHeight * 0.3; // Zone starts 30% down from top
      const zoneBottom = viewportHeight * 0.7; // Zone ends 70% down from top
      const zoneCenter = (zoneTop + zoneBottom) / 2;

      let closestProjectId: string | null = null;
      let closestDistance = Infinity;
      let anyProjectInView = false;

      // Check each project to see which one is closest to the zone center
      projectRefs.current.forEach((element, id) => {
        const rect = element.getBoundingClientRect();
        const elementCenter = rect.top + rect.height / 2;
        
        // Calculate distance from element center to zone center
        const distance = Math.abs(elementCenter - zoneCenter);
        
        // Check if the element is at least partially in the zone
        const isInZone = rect.bottom > zoneTop && rect.top < zoneBottom;
        
        // Check if any project is still visible above the fold
        if (rect.bottom > 0) {
          anyProjectInView = true;
        }
        
        if (isInZone && distance < closestDistance) {
          closestDistance = distance;
          closestProjectId = id;
        }
      });

      // Check if the last project has scrolled above the viewport center
      const lastProjectElement = Array.from(projectRefs.current.values()).pop();
      if (lastProjectElement) {
        const lastRect = lastProjectElement.getBoundingClientRect();
        const viewportCenter = viewportHeight / 2;
        
        // Hide video when the last project's bottom edge goes above viewport center
        if (lastRect.bottom < viewportCenter) {
          setActiveProjectId(null);
          return;
        }
      }

      if (closestProjectId && closestProjectId !== activeProjectId) {
        setActiveProjectId(closestProjectId);
      } else if (!closestProjectId && activeProjectId !== null) {
        // Hide video if no project is in the active zone
        setActiveProjectId(null);
      }
    };

    const handleScroll = () => {
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }

      scrollTimeoutRef.current = setTimeout(() => {
        findActiveProject();
      }, 100);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    
    // Run once on mount in case user refreshes mid-scroll
    findActiveProject();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, [activeProjectId, hasScrolled]);

  // Mobile footer observer to hide sticky headers when footer is visible
  useEffect(() => {
    if (!footerRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsFooterVisible(entry.isIntersecting);
        });
      },
      {
        threshold: 0.1, // Trigger when 10% of footer is visible
      }
    );

    observer.observe(footerRef.current);

    return () => {
      observer.disconnect();
    };
  }, []);

  // Mobile video lazy loading - only play videos that are in viewport
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    // Only run on mobile
    if (window.innerWidth >= 1024) return;

    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.5, // Video must be 50% visible
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const videoElement = entry.target as HTMLVideoElement;
        const videoId = videoElement.dataset.videoId;

        if (entry.isIntersecting && videoId) {
          // Video is visible - play
          videoElement.play().catch(() => {
            // Ignore play errors
          });
        } else {
          // Video is not visible - pause it
          videoElement.pause();
        }
      });
    }, observerOptions);

    // Observe all mobile video elements
    mobileVideoRefs.current.forEach((video) => {
      if (video) {
        observer.observe(video);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  // Force mobile scroll to top on mount (Safari fix)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    // Only run on mobile
    if (window.innerWidth >= 1024) return;

    if (mobileScrollRef.current) {
      // Force immediate scroll to top
      mobileScrollRef.current.scrollTop = 0;
      
      // Also force after a short delay to override Safari's scroll restoration
      setTimeout(() => {
        if (mobileScrollRef.current) {
          mobileScrollRef.current.scrollTop = 0;
        }
      }, 0);
      
      setTimeout(() => {
        if (mobileScrollRef.current) {
          mobileScrollRef.current.scrollTop = 0;
        }
      }, 100);
    }
  }, []);

  const setMobileVideoRef = (id: string) => (el: HTMLVideoElement | null) => {
    if (el) {
      mobileVideoRefs.current.set(id, el);
    } else {
      mobileVideoRefs.current.delete(id);
    }
  };

  const setProjectRef = (id: string) => (el: HTMLDivElement | null) => {
    if (el) {
      projectRefs.current.set(id, el);
    } else {
      projectRefs.current.delete(id);
    }
  };

  const activeProject = projectsData
    .flatMap((group) => group.items)
    .find((item) => item.id === activeProjectId);

  // Update lastActiveProjectRef whenever we have an active project
  if (activeProject) {
    lastActiveProjectRef.current = activeProject;
  }

  // Use the last active project for display to allow fade-out animation
  const displayProject = activeProject || lastActiveProjectRef.current;

  return (
    <main className="min-h-screen w-full bg-white lg:bg-[linear-gradient(to_bottom,white_0%,white_75%,#fef7f7_85%,#fce7f3_92%,#f9a8d4_100%)] text-neutral-900">
      {/* Desktop Layout */}
      <div className="hidden lg:block relative max-w-[1600px] mx-auto w-full">
        <div className="max-w-xl px-6 pt-16 pb-12 space-y-12 flex-grow" style={{ marginLeft: 'clamp(10px, 12vw, 200px)' }}>
          {/* Name */}
          <header className="space-y-2">
            <h1 className="text-sm font-medium tracking-tight">Marcus Brandford</h1>
          </header>

          {/* About */}
          <section className="space-y-2">
            <h2 className="text-sm font-medium uppercase tracking-[0.18em] text-neutral-500">
              About
            </h2>
            <p className="text-lg md:text-xl leading-relaxed text-neutral-800">
              Hey, I'm Marcus. I lead research into user needs and the competitive landscape to shape decisions on what products to build and how to bring them to market.
            </p>
            <p className="text-lg md:text-xl leading-relaxed text-neutral-800 pt-2">
              I’m most interested in what happens when a new technology makes contact with the people it’s meant to serve. My work explores these intersections, and I partner across teams to shape technological breakthroughs into products that make an impact and stories that strike a chord.
            </p>
            <p className="text-sm leading-relaxed text-neutral-500 pt-2">
               Currently: staff researcher at <a href="https://figma.com" target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-neutral-700">Figma</a>
               <br />
               Previously: <a href="https://nike.com" target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-neutral-700">Nike</a>, <a href="https://haas.berkeley.edu" target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-neutral-700">Berkeley Haas</a>, <a href="https://known.is" target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-neutral-700">Known</a>
            </p>
          </section>

          {/* Social Links */}
          <div className="flex gap-4 text-sm text-neutral-500 -mt-6">
            <a
              href="mailto:brandford.m@gmail.com"
              className="underline underline-offset-2 hover:text-neutral-700"
            >
              Get in touch
            </a>
            <a
              href="https://www.linkedin.com/in/marcusbrandford/"
              className="underline underline-offset-2 hover:text-neutral-700"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a
              href="https://x.com/marcusxcb"
              className="underline underline-offset-2 hover:text-neutral-700"
              target="_blank"
              rel="noreferrer"
            >
              X / Twitter
            </a>
          </div>

          {/* Divider */}
          <div className="py-8 text-neutral-500 text-sm">
            ////////////////
          </div>

          {/* Projects */}
          <section className="space-y-3 mt-8">
            <h2 className="text-sm font-medium uppercase tracking-[0.18em] text-neutral-500">
              Selected work
            </h2>

            <div className="space-y-10">
              {projectsData.map((group) => (
                <div
                  key={group.year}
                  className="grid grid-cols-[76px_1fr] gap-6"
                >
                  {/* Sticky year */}
                  <div className="sticky top-6 self-start">
                    <div className="text-sm font-medium text-neutral-500">
                      {group.year}
                    </div>
                  </div>

                  {/* Entries */}
                  <div className="space-y-8">
                    {group.items.map((p) => {
                      const isActive = activeProjectId === p.id;
                      return (
                        <div
                          key={p.id}
                          ref={setProjectRef(p.id)}
                          data-project-id={p.id}
                          className="space-y-1"
                        >
                          <div
                            className={`text-sm font-medium transition-colors duration-300 ease-out ${
                              isActive ? "text-black" : "text-neutral-500"
                            }`}
                          >
                            {p.title}
                          </div>
                          <p
                            className={`text-sm leading-relaxed transition-colors duration-300 ease-out ${
                              isActive ? "text-black" : "text-neutral-500"
                            }`}
                          >
                            {p.description}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Bottom spacer for scrolling */}
          <div className="h-[40rem]"></div>
        </div>

        {/* Sticky video panel for desktop */}
        <div className={`fixed top-[35vh] w-[280px] lg:w-[320px] xl:w-[400px] transition-opacity duration-500 ease-in-out pointer-events-none ${activeProject ? 'opacity-100' : 'opacity-0'}`} style={{ left: 'clamp(650px, 50% + 150px, calc(50% + 250px))' }}>
          {displayProject && (
            <div className="rounded-lg overflow-hidden shadow-sm">
              <video
                key={displayProject.id}
                src={displayProject.mediaSrc}
                poster={mediaPosterUrl(displayProject.mediaSrc)}
                className="w-full h-auto"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
              />
            </div>
          )}
        </div>
      </div>

      {/* Mobile Layout with Single Scroll */}
      <div ref={mobileScrollRef} className="lg:hidden overflow-y-scroll bg-white" style={{ height: '100dvh', overscrollBehavior: 'none' }}>
        {/* Top Spacer to push content down initially */}
        <div className="h-20 bg-white"></div>
        
        {/* Sticky Name Header - sticks at top throughout scroll */}
        <div className={`sticky top-0 z-20 bg-white px-6 py-2 transition-opacity duration-300 ${isFooterVisible ? 'opacity-0' : 'opacity-100'}`}>
          <h1 className="text-sm font-medium tracking-tight">Marcus Brandford</h1>
        </div>

        {/* Header Section Content */}
        <div className="px-6 pt-6 pb-4 space-y-10 bg-white">
            {/* About */}
            <section className="space-y-2">
            <h2 className="text-sm font-medium uppercase tracking-[0.18em] text-neutral-500">
              About
            </h2>
            <p className="text-lg leading-relaxed text-neutral-800">
              Hey, I'm Marcus. I lead research into user needs and the competitive landscape to shape decisions on what products to build and how to bring them to market.
            </p>
            <p className="text-lg leading-relaxed text-neutral-800 pt-2">
              I’m most interested in what happens when a new technology makes contact with the people it’s meant to serve. My work explores these intersections, and I partner across teams to shape technological breakthroughs into products that make an impact and stories that strike a chord.
            </p>
            <p className="text-sm leading-relaxed text-neutral-500 pt-2">
               Currently: staff researcher at <a href="https://figma.com" target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-neutral-700">Figma</a>
               <br />
               Previously: <a href="https://nike.com" target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-neutral-700">Nike</a>, <a href="https://haas.berkeley.edu" target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-neutral-700">Berkeley Haas</a>, <a href="https://known.is" target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-neutral-700">Known</a>
            </p>
          </section>

          {/* Social Links */}
          <div className="flex gap-4 text-sm text-neutral-500">
            <a
              href="mailto:brandford.m@gmail.com"
              className="underline underline-offset-2 hover:text-neutral-700"
            >
              Get in touch
            </a>
            <a
              href="https://www.linkedin.com/in/marcusbrandford/"
              className="underline underline-offset-2 hover:text-neutral-700"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a
              href="https://x.com/marcusxcb"
              className="underline underline-offset-2 hover:text-neutral-700"
              target="_blank"
              rel="noreferrer"
            >
              X / Twitter
            </a>
          </div>

          {/* Divider */}
          <div className="text-neutral-500 text-sm">
            ////////////////
          </div>

          {/* Down Arrow - Mobile Only */}
          <div className="text-left">
            <div className="text-neutral-400 text-2xl animate-bounce">
              ↓
            </div>
          </div>
        </div>

        {/* Sticky Projects Header */}
        <div className={`sticky top-[34px] z-10 bg-white px-6 py-2 transition-opacity duration-300 ${isFooterVisible ? 'opacity-0' : 'opacity-100'}`}>
          <div className="text-sm font-medium uppercase tracking-[0.18em] text-neutral-500">
            Selected work
          </div>
        </div>

        {/* Spacer between Projects and first year */}
        <div className="h-[15vh] bg-white"></div>

        {/* Projects by Year */}
        {projectsData.map((group) => (
          <div key={group.year}>
            {/* Sticky Year Header */}
            <div className={`sticky top-[68px] z-[5] bg-white px-6 py-2 transition-opacity duration-300 ${isFooterVisible ? 'opacity-0' : 'opacity-100'}`}>
              <div className="text-sm font-medium text-neutral-500">
                {group.year}
              </div>
            </div>
            
            {/* Year's Projects */}
            {group.items.map((project) => (
              <div
                key={project.id}
                className="min-h-[100dvh] flex flex-col justify-center py-8 bg-white"
              >
                {/* Title Section */}
                <div className="px-6 mb-4">
                  <h3 className="text-xl font-medium text-black">
                    {project.title}
                  </h3>
                </div>

                {/* Video Section */}
                <div className="px-6 mb-4">
                  <video
                    ref={setMobileVideoRef(project.id)}
                    data-video-id={project.id}
                    src={project.mediaSrc}
                    poster={mediaPosterUrl(project.mediaSrc)}
                    className="w-[90%] h-auto rounded-lg shadow-lg"
                    loop
                    muted
                    playsInline
                    preload="metadata"
                  />
                </div>

                {/* Description Section */}
                <div className="px-6 space-y-3">
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ))}
        
        {/* Large white spacer on mobile - no gradient */}
        <div ref={footerRef} className="h-[300vh] bg-white"></div>
      </div>
    </main>
  );
}
