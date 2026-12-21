/*
  The video list. Edit this file to change what the Video page shows.

  Each group (a series) has:
    heading, blurb           text shown above its videos
    stats                    [{ value: "200k+", label: "views on Instagram" }] for the whole series

  Each video has:
    slug      file name in video/media/ (slug.mp4, slug-preview.mp4, slug.jpg)
    youtube   YouTube video id, used instead of slug for videos hosted on YouTube
    wide      true for a widescreen (16:9) video file
    title     shown on the card and in the player
    series    short label above the title
    client    who it was made for
    date      e.g. "March 2026" (leave "" to hide)
    status    optional tag shown on the card
    why       a sentence or two on why it was made
    role      optional; your role is stated once in the hero, so leave blank unless a video differs
    results   [{ value: "44k+", label: "views in the first 24 hours" }]
              leave as [] to hide "How it performed" for that video
    instagram link to the reel on Instagram
    thumb     optional custom thumbnail, e.g. "video/thumbs/neem.jpg"

  Set SHOW_PLACEHOLDERS to true to see "To add" notes for every unfilled field.
*/
window.SHOW_PLACEHOLDERS = false;

(function () {
  var CLIENT = "Mesa School of Business";

  var WHY_TYFT = "Part of Too Young For This, an original series about builders aged 18 to 20. Each episode follows one of them: their ambition, their hustle and what sets them apart from their peers.";
  var WHY_SPOTTED = "Part of Spotted at Mesa, a series that treats campus like a nature documentary, profiling the personas you meet there and the moments worth catching.";
  var WHY_CUTDOWN = "A cutdown of a long-form Deconstructed episode on YouTube, made to carry the story to Instagram and widen its reach.";
  var WHY_DECON = "An episode of Deconstructed, the long-form explainer series that breaks down how a brand was built.";
  var WHY_SAAD = "Made with Saad Khaja (Saad Sells) when he came to campus for a masterclass with students, turning his cold-calling lessons into short, usable frameworks.";

  function v(o) {
    o.client = o.client || CLIENT; o.role = o.role || "";
    o.date = o.date || ""; o.results = o.results || []; o.instagram = o.instagram || "";
    return o;
  }

  window.VIDEO_GROUPS = [
    {
      id: "too-young-for-this",
      heading: "Too Young For This",
      blurb: "An original eight-part series on builders aged 18 to 20: their ambition, their hustle and how far they stand from the conventional path.",
      stats: [
        { value: "200k+", label: "views on Instagram" },
        { value: "75%+", label: "increase in engagement rate" }
      ],
      videos: [
        v({ slug: "neem-hook-1", title: "Neem", series: "Too Young For This", why: WHY_TYFT }),
        v({ slug: "pp-x-mesa-tarun", title: "Tarun, Enrai Studios", series: "Too Young For This", why: WHY_TYFT }),
        v({ slug: "muffi-hook-1", title: "Muffi", series: "Too Young For This", why: WHY_TYFT }),
        v({ slug: "angel-hook-2", title: "Angel", series: "Too Young For This", why: WHY_TYFT }),
        v({ slug: "kartikay-hook-1", title: "Kartikay", series: "Too Young For This", why: WHY_TYFT }),
        v({ slug: "eshan-hook-1", title: "Eshan", series: "Too Young For This", why: WHY_TYFT }),
        v({ slug: "mannat", title: "Mannat", series: "Too Young For This", why: WHY_TYFT }),
        v({ slug: "ishika-samaira", title: "Ishika and Samaira", series: "Too Young For This", why: WHY_TYFT })
      ]
    },
    {
      id: "spotted-at-mesa",
      heading: "Spotted at Mesa",
      blurb: "A field guide to campus. Each episode profiles a persona, like the student who networks with everyone in sight, or catches a moment, like a well-known guest walking in.",
      videos: [
        v({ slug: "spotted-the-networker", title: "The Networker", series: "Spotted at Mesa", why: WHY_SPOTTED + " This one follows the student who networks anywhere and everywhere." }),
        v({ slug: "spotted-ai-native", title: "The AI Native", series: "Spotted at Mesa", why: WHY_SPOTTED + " This one follows the student who reaches for AI before anything else." }),
        v({ slug: "food-pharmer", title: "The NutriHacker, with FoodPharmer", series: "Spotted at Mesa", why: WHY_SPOTTED + " FoodPharmer came to campus for a masterclass, so we built a student persona, the NutriHacker, to tie the episode to his visit." }),
        v({ slug: "spotted-samdish", title: "Samdish Bhatia on campus", series: "Spotted at Mesa", why: WHY_SPOTTED + " This one catches Samdish Bhatia on campus." })
      ]
    },
    {
      id: "deconstructed",
      heading: "Deconstructed",
      blurb: "Long-form YouTube explainers on how brands get built, and the reels cut from them to carry each story to Instagram.",
      videos: [
        v({ youtube: "7NmzY4a1tE4", title: "Can Ranveer Singh and Aman Gupta build a successful brand?", series: "Deconstructed, on YouTube", why: WHY_DECON }),
        v({ youtube: "1hIMZ-dDC4Y", title: "From ₹65 crore to ₹203 crore: the Let's Try growth story", series: "Deconstructed, on YouTube", why: WHY_DECON }),
        v({ youtube: "vyST-j4eorM", title: "How Jensen Huang built an AI empire", series: "Deconstructed, on YouTube", why: WHY_DECON }),
        v({ slug: "him-r1-revised", title: "H.I.M: Handsome Indian Man", series: "Reel cutdown", why: WHY_CUTDOWN, results: [{ value: "44k+", label: "views in the first 24 hours" }] }),
        v({ slug: "zepto-diwali-breakdown", title: "Zepto's Soan Papdi Diwali campaign", series: "Campaign breakdown", why: "A breakdown of how Zepto turned the internet's favourite festival meme into a Diwali campaign.", results: [{ value: "115k+", label: "views on Instagram" }] }),
        v({ slug: "lets-try", title: "Let's Try", series: "Reel cutdown", why: WHY_CUTDOWN }),
        v({ slug: "nvidia-r1", title: "NVIDIA, part 1", series: "Reel cutdown", why: WHY_CUTDOWN }),
        v({ slug: "nvidia-r2", title: "NVIDIA, part 2", series: "Reel cutdown", why: WHY_CUTDOWN }),
        v({ slug: "nvidia-r3", title: "NVIDIA, part 3", series: "Reel cutdown", why: WHY_CUTDOWN })
      ]
    },
    {
      id: "creators",
      heading: "With creators",
      blurb: "Videos made with the creators and founders who came to campus, including Ashneer Grover, Samdish Bhatia, FoodPharmer and Saad Khaja.",
      videos: [
        v({ youtube: "XQdf94qdS9I", title: "Ashneer Grover vs. a ₹10 caffeine startup: will it work?", series: "Ashneer Grover, on YouTube", why: "A one-to-one mentorship session where a student founder puts a ₹10 caffeine sachet startup in front of Ashneer Grover.", results: [{ value: "1M+", label: "views on YouTube" }, { value: "450k+", label: "views in the first 24 hours" }] }),
        v({ youtube: "mJPe8TMZQZI", title: "Ashneer Grover vs Students: Who Has the Better Business Sense?", series: "Ashneer Grover, on YouTube", why: "The second episode from the Ashneer Grover campus day: students take on Ashneer in a test of business sense.", results: [{ value: "180k+", label: "views in 24 hours on YouTube" }] }),
        v({ slug: "ashneer-mentorship", title: "Is India ready for caffeine sachets?", series: "Ashneer Grover", why: "A reel cut from the Ashneer Grover mentorship episode, made to send Instagram viewers to the full video on YouTube." }),
        v({ slug: "business-terms-with-samdish", title: "Business Terms Gone Wrong", series: "Samdish Bhatia", why: "A quick-fire game filmed with Samdish Bhatia on campus: guess the business term before the clock runs out." }),
        v({ slug: "cold-calling-r1", title: "Why cold calls die at a no", series: "Saad Khaja", why: WHY_SAAD }),
        v({ slug: "cold-calling-r2", title: "The gates of hell in cold calling", series: "Saad Khaja", why: WHY_SAAD }),
        v({ slug: "cold-calling-r3", title: "Cold calls fail without this question", series: "Saad Khaja", why: WHY_SAAD }),
        v({ slug: "cold-call-final", wide: true, title: "Cold Call: the full session", series: "Saad Khaja, long-form", why: WHY_SAAD + " This is the full 12-minute cut." })
      ]
    },
    {
      id: "more",
      heading: "More from campus",
      blurb: "One-off formats and founder features.",
      videos: [
        v({ slug: "mystery-box-challenge", title: "Mystery Box Challenge", series: "Challenge", why: "" }),
        v({ slug: "msl-whisperwave", title: "Whisperwave", series: "Founder feature", why: "" })
      ]
    }
  ];

  /* Which videos fan out in the hero, left to right. */
  window.HERO_SLUGS = [
    "spotted-the-networker", "muffi-hook-1", "zepto-diwali-breakdown", "neem-hook-1",
    "him-r1-revised", "cold-calling-r1", "pp-x-mesa-tarun"
  ];
})();
