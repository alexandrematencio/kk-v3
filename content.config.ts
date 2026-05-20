import { defineContentConfig, defineCollection, z } from '@nuxt/content'

const menuItem = z.object({
  title: z.string(),                   // French name
  thai: z.string().optional(),         // Thai script name
  description: z.string(),
  price: z.number(),
  featured: z.boolean().default(false),
  spicy: z.number().min(0).max(3).default(0),
  veg: z.boolean().default(false),
  house: z.string().optional()         // "Maison", "Plat mardi", "Mai–juin", etc.
})

export default defineContentConfig({
  collections: {
    home: defineCollection({
      type: 'page',
      source: 'index.md',
      schema: z.object({
        hero: z.object({
          eyebrow: z.string(),               // "Maison familiale · Villejuif · depuis 2012"
          titleLine1: z.string(),            // "Khan"
          titleLine2: z.string(),            // "Kluay"
          thaiScript: z.string(),            // "— ขนมกล้วย — le petit gâteau de banane"
          lede: z.string(),                  // hero left paragraph
          stamp: z.string(),                 // "№ 01 — Bienvenue chez nous"
          quote: z.string(),                 // pull quote
          signatureName: z.string(),         // "— Maman Pranee"
          signatureRole: z.string()          // "Cheffe & fondatrice"
        }),
        ribbon: z.array(z.string()),         // marquee items, joined with dots in the component
        histoire: z.object({
          chapter: z.string(),               // "Chapitre I — L'histoire d'une maison"
          titleLines: z.array(z.string()),   // ["De Surin", "à Villejuif,", "en plat unique."] — em-wrap handled in component
          titleEmphasis: z.string(),         // "Villejuif," — substring to wrap in <em>
          timeline: z.array(z.object({       // 4 entries
            year: z.string(),
            label: z.string()
          })),
          paragraphs: z.array(z.string()),   // 2 paragraphs of prose
          photo1Caption: z.string(),
          photo2Caption: z.string()
        }),
        ardoise: z.object({
          chapter: z.string(),
          titleLines: z.array(z.string()),   // ["Ce qui", "mijote aujourd'hui."]
          titleEmphasis: z.string(),         // "aujourd'hui."
          date: z.string(),                  // "Jeudi 7 mai · service midi & soir"
          lede: z.string(),
          warning: z.string(),               // "↳ Le piment, à la thaïlandaise — on prévient"
          boardTitle: z.string(),            // "Le menu du jour"
          boardSubtitle: z.string(),         // "10,50 € · midi"
          tuesdaySpecial: z.string()         // "Plat unique le mardi : khao soi, …"
        }),
        carte: z.object({
          chapter: z.string(),
          subhead: z.string(),               // "— เมนู —"
          title: z.string(),                 // "La Carte."
          ornament: z.string(),              // "✦ · ✦ · ✦"
          footnote: z.string(),
          sections: z.array(z.object({       // metadata per menu subsection
            slug: z.string(),                // matches collection name: commencer, soupes, currys, wok, salades, final
            title: z.string(),               // "Pour commencer"
            thai: z.string(),                // "— ของว่าง —"
            blurb: z.string(),
            column: z.number().min(1).max(2) // which carte-cols column it appears in (1 or 2)
          }))
        }),
        pillars: z.object({
          // no chapter heading in the design — pillars is a band, not a numbered chapter
        }).optional(),
        avis: z.object({
          chapter: z.string(),
          titleLines: z.array(z.string()),
          stars: z.string()                  // "★ ★ ★ ★ ★"
        }),
        venez: z.object({
          chapter: z.string(),
          titleLines: z.array(z.string()),
          titleEmphasis: z.string(),         // "porte"
          lede: z.string(),
          address: z.string(),
          metro: z.string(),
          phone: z.string(),                 // "01 46 71 33 15"
          phoneHref: z.string(),             // "tel:+33146713315"
          email: z.string(),
          hours: z.array(z.object({
            label: z.string(),
            value: z.string(),
            closed: z.boolean().default(false),
            muted: z.boolean().default(false)
          })),
          actions: z.array(z.object({
            label: z.string(),
            href: z.string(),
            primary: z.boolean().default(false)
          })),
          ticketStub: z.string(),            // "Khan Kluay · Plan de salle"
          ticketNumber: z.string(),          // "№ 026"
          ticketTitleLines: z.array(z.string()),
          ticketBody: z.string(),
          ticketCourtyard: z.string()        // courtyard mention paragraph
        }),
        topbar: z.object({
          links: z.array(z.object({ label: z.string(), href: z.string() })),
          brand: z.string(),                 // "Khan Kluay"
          phoneLabel: z.string(),
          phoneHref: z.string(),
          ctaLabel: z.string(),              // "Réserver"
          ctaHref: z.string()
        }),
        footer: z.object({
          brandLine1: z.string(),            // "Khan"
          brandLine2: z.string(),            // "Kluay"
          tagline: z.string(),
          columns: z.array(z.object({
            heading: z.string(),
            links: z.array(z.object({ label: z.string(), href: z.string() }))
          })),
          farewell: z.string(),              // "À très vite !"
          farewellSign: z.string(),          // "— La famille Khan Kluay"
          legal: z.array(z.string())         // two lines of fine print
        })
      })
    }),

    // Menu — one collection per subsection
    commencer: defineCollection({ type: 'page', source: 'menu/commencer/*.md', schema: menuItem }),
    soupes:    defineCollection({ type: 'page', source: 'menu/soupes/*.md',    schema: menuItem }),
    currys:    defineCollection({ type: 'page', source: 'menu/currys/*.md',    schema: menuItem }),
    wok:       defineCollection({ type: 'page', source: 'menu/wok/*.md',       schema: menuItem }),
    salades:   defineCollection({ type: 'page', source: 'menu/salades/*.md',   schema: menuItem }),
    final:     defineCollection({ type: 'page', source: 'menu/final/*.md',     schema: menuItem }),

    // Today's specials (the blackboard rows)
    ardoise: defineCollection({
      type: 'page',
      source: 'ardoise/*.md',
      schema: z.object({
        title: z.string(),               // "Som tam — papaye verte pilée"
        subtitle: z.string().optional(), // "papaye, cacahuètes, citron vert, piment oiseau"
        price: z.string(),               // "en entrée" | "au plat" | "offert" | "en final" (free-form)
        order: z.number().default(0)
      })
    }),

    // Three pillars
    pillars: defineCollection({
      type: 'page',
      source: 'pillars/*.md',
      schema: z.object({
        roman: z.string(),               // "i.", "ii.", "iii."
        title: z.string(),
        body: z.string(),
        order: z.number().default(0)
      })
    }),

    // Reviews
    avis: defineCollection({
      type: 'page',
      source: 'avis/*.md',
      schema: z.object({
        quote: z.string(),
        author: z.string(),
        location: z.string(),            // "Paris 13e", "Vitry", "Cachan"
        source: z.string(),              // "Google", "TripAdvisor", "LaFourchette"
        order: z.number().default(0)
      })
    })
  }
})
