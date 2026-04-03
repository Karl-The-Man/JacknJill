import type { JobOpportunity, OpportunityTabId } from "./types";

export const opportunityTabOrder: OpportunityTabId[] = [
  "jack",
  "role",
  "location",
  "compensation",
  "skills",
  "culture",
  "team"
];

export const demoJobOpportunities: JobOpportunity[] = [
  {
    id: "uplane",
    company: "Uplane",
    roleTitle: "Founding AI Engineer",
    postedLabel: "Posted last month",
    logoSrc: "/uplane-logo.jpg",
    logoAlt: "Uplane logo",
    websiteHref: "https://uplane.com/",
    jobPostHref:
      "https://jobs.ashbyhq.com/uplane/4d643fab-1e42-4f07-b28a-d3a2ec181bc5?utm_source=jackandjill",
    tabs: {
      jack: {
        id: "jack",
        label: "Jack",
        panelTitle: "Summary",
        panel: {
          variant: "bullets",
          bullets: [
            "Uplane builds AI for marketing budget optimization and wants a founding engineer close to both product and growth.",
            "Your AI focus and early-stage bias line up with the leverage profile of the role.",
            "The open question is compensation clarity for San Francisco and how much true product ownership sits with the first engineering hire."
          ]
        }
      },
      role: {
        id: "role",
        label: "Role",
        panelTitle: "Excellent on role",
        panel: {
          variant: "body",
          body: "Founding AI Engineer scope and first-principles product work match the kind of early-stage leverage you want."
        }
      },
      location: {
        id: "location",
        label: "San Francisco · Onsite",
        panelTitle: "Excellent on location",
        panel: {
          variant: "body",
          body: "San Francisco is a top preference, and the role is fully in-person with relocation support mentioned."
        }
      },
      compensation: {
        id: "compensation",
        label: "est. $90k - $110k",
        panelTitle: "Good on compensation",
        panel: {
          variant: "body",
          body: "The package looks directionally right for a first engineer seat, but the public material still leaves real cash and equity questions unanswered."
        }
      },
      skills: {
        id: "skills",
        label: "Skills",
        panelTitle: "Excellent on skills",
        panel: {
          variant: "body",
          body: "AI, backend systems, TypeScript, and PostgreSQL all map well to your current stack and the kind of product work you want."
        }
      },
      culture: {
        id: "culture",
        label: "Culture",
        panelTitle: "Excellent on culture",
        panel: {
          variant: "body",
          body: "This reads like a compact, high-intensity team where speed matters and the founding engineer is expected to operate with broad agency."
        }
      },
      team: {
        id: "team",
        label: "Team",
        panelTitle: "Excellent on team",
        panel: {
          variant: "team",
          fitSummary:
            "The strongest part of Uplane is the founder mix: commercial sharpness on one side and deep technical judgment on the other.",
          founders: [
            {
              photoSrc: "/uplane-founder-a.jpg",
              name: "Julius Korfgen",
              title: "Co-Founder & CEO",
              credibility:
                "Managed 7-digit monthly ad spend as a marketing leader and helped scale a lead platform from zero to more than $10m monthly revenue in twelve weeks.",
              fitAngle:
                "This matches your preference for founders who have already seen what real customer acquisition pressure looks like.",
              linkedinHref: "https://www.linkedin.com/in/julius-koerfgen/"
            },
            {
              photoSrc: "/uplane-founder-c.jpg",
              name: "Lukas Vollmer",
              title: "Founder",
              credibility:
                "Fifteen years of full-stack experience and former Head of Engineering at two YC-backed companies.",
              fitAngle:
                "That is the kind of technical founder setup where you get strong product sparring and a real engineering bar from day one.",
              linkedinHref: "https://www.linkedin.com/in/lukasvollmer/"
            }
          ]
        }
      }
    }
  },
  {
    id: "plato",
    company: "Plato",
    roleTitle: "Full-Stack Typescript Product Engineer",
    postedLabel: "Posted last month",
    logoSrc: "/platoapp.jpeg",
    logoAlt: "Plato logo",
    websiteHref: "https://www.platoapp.ai/",
    jobPostHref: "https://jobs.ashbyhq.com/platoapp",
    tabs: {
      jack: {
        id: "jack",
        label: "Jack",
        panelTitle: "Summary",
        tone: "yellow",
        panel: {
          variant: "bullets",
          bullets: [
            "Plato is a founder-led AI wholesale platform with a strong product seat for a full-stack engineer.",
            "The upside is proximity to customer pain and a clear product problem. The downside is less explicit compensation and relocation detail.",
            "This looks more like a product craft bet than a pure technical moonshot."
          ]
        }
      },
      role: {
        id: "role",
        label: "Role",
        panelTitle: "Excellent on role",
        panel: {
          variant: "body",
          body: "A product-heavy TypeScript role with founder proximity still maps well to your profile, even if it is less AI-first than Uplane."
        }
      },
      location: {
        id: "location",
        label: "Berlin · Hybrid",
        panelTitle: "Good on location",
        tone: "yellow",
        panel: {
          variant: "body",
          body: "Berlin is still on your list, but it is a step down from London or San Francisco for in-person founder density."
        }
      },
      compensation: {
        id: "compensation",
        label: "est. £60k - £80k",
        panelTitle: "Borderline on compensation",
        tone: "yellow",
        panel: {
          variant: "body",
          body: "The package could still work with strong equity, but the public signal is softer than the other opportunities."
        }
      },
      skills: {
        id: "skills",
        label: "Skills",
        panelTitle: "Excellent on skills",
        panel: {
          variant: "body",
          body: "Full-stack TypeScript, product sense, and building for real operations teams all fit the things you already do well."
        }
      },
      culture: {
        id: "culture",
        label: "Culture",
        panelTitle: "Excellent on culture",
        panel: {
          variant: "body",
          body: "This looks like a demanding founder environment, but the energy is more operating-system-for-an-industry than frontier engineering."
        }
      },
      team: {
        id: "team",
        label: "Team",
        panelTitle: "Excellent on team",
        panel: {
          variant: "team",
          fitSummary:
            "Plato feels strongest if you value founders with domain understanding and direct exposure to the end customer workflow.",
          founders: [
            {
              photoSrc: "/plato-benedikt.webp",
              name: "Benedikt Nolte",
              title: "Founder & CEO",
              credibility:
                "Comes from a wholesale family business and has operating experience at McKinsey and Cherry Ventures.",
              fitAngle:
                "That is a strong signal for customer intuition and distribution empathy, which matters if you want to build into a real market pain point.",
              linkedinHref: "https://www.linkedin.com/in/benediktnolte/"
            },
            {
              photoSrc: "/plato-matthias.webp",
              name: "Matthias Heinrich",
              title: "Founder & CPO",
              credibility:
                "Built startups at Rocket Internet and advised digitization projects at Roland Berger.",
              fitAngle:
                "That profile fits your preference for product work driven by operational reality rather than a vague roadmap.",
              linkedinHref: "https://www.linkedin.com/in/matthiasheinrichmorales/"
            }
          ]
        }
      }
    }
  },
  {
    id: "jack-and-jill",
    company: "Jack & Jill",
    roleTitle: "Founding Engineer",
    postedLabel: "Posted recently",
    logoSrc: "/brand-logo.png",
    logoAlt: "Jack & Jill logo",
    websiteHref: "https://jackandjill.ai/",
    jobPostHref: "https://jackandjill.ai/",
    tabs: {
      jack: {
        id: "jack",
        label: "Jack",
        panelTitle: "Summary",
        panel: {
          variant: "bullets",
          bullets: [
            "Jack & Jill is building agents for both candidates and companies and is unusually explicit about speed, ambition, and founder access.",
            "The role lines up almost perfectly with your stack: Next.js, TypeScript, Python, FastAPI, and PostgreSQL.",
            "If the bar is to learn fast while building shoulder-to-shoulder with repeat founders, this is the clearest fit in the set."
          ]
        }
      },
      role: {
        id: "role",
        label: "Role",
        panelTitle: "Excellent on role",
        panel: {
          variant: "body",
          body: "The founding engineer brief is exactly the blend of product ownership, engineering depth, and founder proximity you want."
        }
      },
      location: {
        id: "location",
        label: "London · Onsite",
        panelTitle: "Excellent on location",
        panel: {
          variant: "body",
          body: "London and fully in-person is the cleanest match with your stated preference for being close to the decision-makers."
        }
      },
      compensation: {
        id: "compensation",
        label: "£240k+ total comp",
        panelTitle: "Excellent on compensation",
        panel: {
          variant: "body",
          body: "For an early founding engineer role, the stated upside is unusually strong and clearly aligned with your appetite for high-leverage bets."
        }
      },
      skills: {
        id: "skills",
        label: "Skills",
        panelTitle: "Excellent on skills",
        panel: {
          variant: "body",
          body: "This is almost a direct mirror of your preferred stack and operating style, from product iteration to backend systems and agent work."
        }
      },
      culture: {
        id: "culture",
        label: "Culture",
        panelTitle: "Excellent on culture",
        panel: {
          variant: "body",
          body: "The pace, standards, and ambition level read like a real builder environment, not a comfortable feature factory."
        }
      },
      team: {
        id: "team",
        label: "Team",
        panelTitle: "Excellent on team",
        panel: {
          variant: "team",
          fitSummary:
            "This is the cleanest founder-fit story in the demo: repeat builders, strong traction history, and direct access from day one.",
          founders: [
            {
              photoSrc: "/jnj-matthew.jpg",
              name: "Matthew Wilson",
              title: "Co-Founder",
              credibility:
                "Three-time founder and former co-CEO of Omnipresent, which scaled from zero to $600m in three years.",
              fitAngle:
                "That fits your preference for working next to founders who have already navigated very fast company-building before.",
              linkedinHref: "https://www.linkedin.com/in/matthew-wilson-671a757a/"
            },
            {
              photoSrc: "/jnj-saaras.jpg",
              name: "Saaras Mehan",
              title: "Co-Founder",
              credibility:
                "Two-time founder with YC, EF, Cambridge, and Microsoft Research background, plus a run from zero to $3m ARR in one year.",
              fitAngle:
                "This is the technical-founder profile you said you wanted: ambitious, fast, and strong enough to push hard on both product and engineering.",
              linkedinHref: "https://www.linkedin.com/in/saaras-mehan/"
            }
          ]
        }
      }
    }
  }
];

export const demoTotalJobCount = 36;
