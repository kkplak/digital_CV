// Editorial copy grounded in each project's existing details, role and focus areas.
// Use names as keys: the original project data contains duplicate numeric IDs.
export const projectStories = {
  'Enact Intelligence': {
    layout: 'feature',
    lead: 'In January 2027, I’ll join Enact Intelligence in Zürich as a Robot Operator. My job will be to capture the movements a robot can learn from, down to how the gripper makes contact with a part and when it lets go.',
    sections: [{
      heading: 'From a human demonstration to a robot trajectory',
      paragraphs: [
        'I’ll prepare the workbench, fit the end effector and use motion capture to guide the robot through repeated tasks. The work ranges from sorting rigid parts to routing flexible cables.',
        'Consider the block above. The gripper has to approach at the right angle, hold the block steady through the lift and align it with the fixture before releasing it. A cable adds another variable. Picking it up at a different point changes how the free end swings.',
      ],
      images: [{
        url: '/project-assets/enact/pick-and-place.svg',
        caption: 'A simplified pick-and-place trajectory, from first contact to release.',
      }],
    }, {
      heading: 'Did the gripper open, or did the part slip?',
      paragraphs: [
        'I’ll monitor the incoming data, label the recorded trajectories and flag unusual behaviour for engineers and AI researchers. A useful report needs to pinpoint where a run started to go wrong.',
        'In this example, the part starts falling while the command still says “hold”. I’d flag that interval and check the measured jaw opening against the video. The command alone can’t tell us whether the fingers actually stayed closed.',
      ],
      images: [{
        url: '/project-assets/enact/grasp-replay.svg',
        caption: 'Illustrative data. The part falls at 1.2 seconds, before the release command at 1.8 seconds.',
      }],
    }, {
      heading: 'Learning how to train and evaluate a policy',
      paragraphs: [
        'I’m taking the Hugging Face Robotics Course to prepare for Enact. With LeRobot, I want to inspect a demonstration frame by frame and see how camera images and joint positions pair with the action taken at each step.',
        'My first experiment would be to train a policy on pick-and-place demonstrations, then move or rotate the part between trials. I’d track grasp success and placement accuracy separately. That would tell me whether a change in pose affects the initial pickup or the final alignment.',
      ],
    }, {
      heading: 'From one robot to a fleet',
      paragraphs: [
        'I want to learn how to inspect robot logs in Linux and build tools that replay video, joint states and force readings on a common timeline. Comparing the same task on several robots could help narrow a fault down to one machine’s calibration or a fault shared by the whole fleet.',
      ],
    }],
  },
  'Mo-chan Desk Robot': {
    layout: 'feature',
    lead: 'I’m planning to build Mo-chan, a desk robot designed by Huy Vector. If I send both motors the same command, how straight will the robot actually drive?',
    sections: [{
      heading: 'First experiment I’d try',
      paragraphs: [
        'I’d start with Huy Vector’s original design and firmware. I’d mark a straight path, line the robot up at the same starting point for ten runs and measure how far it ends up to the left or right after each forward command.',
        'If it consistently veers to one side, I’d adjust the speed of one motor and repeat the test. I’d compare both the average drift and the spread of the results to see whether the adjustment helps.',
      ],
    }],
  },
  'Martina Motor Club': {
    layout: 'feature',
    lead: 'I’m designing and building the website for Martina Motor Club, a car detailing studio. Drivers can request a quote for removing fine scratches without having to know the term “paint correction”.',
    sections: [{
      heading: 'A handbook for car care',
      paragraphs: [
        'I use deep green, cream paper and fine gold lines to give the site the feel of a classic car handbook. Each of the seven services pairs a close-up of the work with a short description. Drivers can switch between them by tapping a tab or swiping on mobile.',
      ],
      images: [{
        url: '/project-assets/martina-motor-club/services.jpg',
        caption: 'The service catalogue showing the body and wheel wash.',
        isWide: true,
      }],
    }, {
      heading: 'An interactive care plan',
      paragraphs: [
        'Drivers can mark issues on an illustrated Porsche 911 or use a checklist. I built both controls around the same set of selections in React. A driver can tap the headlights on the car, add fine scratches from the list and see both treatments in one plan.',
      ],
      images: [{
        url: '/project-assets/martina-motor-club/planner.jpg',
        caption: 'The diagram and checklist stay in sync as the driver selects treatments.',
        isWide: true,
      }],
    }, {
      heading: 'Sending the plan to the studio',
      paragraphs: [
        'Drivers can download the plan as an image or send it to the studio for a quote. I linked the planner to the form so the selected treatments carry over automatically. A Vercel Function validates each enquiry and saves it as a private JSON file in Vercel Blob.',
      ],
    }],
  },
  'Travel Notes': {
    layout: 'feature',
    lead: 'I built W drodze, a private travel journal for two, to replace a long list in Apple Notes. I wanted to find our next bus in seconds and still be able to look up a favourite restaurant months later.',
    sections: [{
      heading: 'Planning a day on the road',
      paragraphs: [
        'The next departure sits just below the route. One tap opens the entry and its ticket. I kept the rest of the day in collapsible sections so we can quickly find a hotel address or a dinner reservation on a small screen.',
      ],
    }, {
      heading: 'Splitting expenses',
      layout: 'screens',
      paragraphs: [
        'In the example below, Ola paid €204 and Marek paid €120. Their share comes to €162 each, so Marek owes Ola €42. The app works in whole cents and also lets us split a bill unevenly.',
      ],
      images: [{
        url: '/project-assets/travel-notes/day.jpg',
        isVertical: true,
        caption: 'The next bus and daily plan.',
      }, {
        url: '/project-assets/travel-notes/expenses.jpg',
        isVertical: true,
        caption: 'Shared expenses and balance.',
      }],
    }, {
      heading: 'Keeping edits in sync',
      paragraphs: [
        'Both travellers can edit the same journal. Each save checks the version in Supabase. If the other person has made a change, the app offers a backup of the unsaved edits before reloading.',
      ],
    }, {
      heading: 'Working with coding agents',
      paragraphs: [
        'I wrote the product brief and used coding agents to build and refine the app. I used Vitest to check who gets the extra cent when a bill won’t divide evenly. In Playwright, I checked that moving a restaurant booking to a different day leaves only one entry in the itinerary.',
      ],
    }],
  },
  'AI Asset Generation': {
    layout: 'feature',
    openingImageCount: 0,
    lead: 'I explored a business idea for reliving memories through short, AI-generated stories. This study follows two recurring characters, Person A and Person B, through a first meeting on a snowy street and a second scene at a train platform.',
    sections: [{
      heading: 'Scene previews',
      paragraphs: [],
      videos: [{
        url: '/project-assets/ai-asset-generation/first-meeting-preview.mp4',
        poster: '/project-assets/ai-asset-generation/first-meeting-poster.webp',
        caption: 'First meeting on the winter street · 5-second excerpt',
      }, {
        url: '/project-assets/ai-asset-generation/train-scene-preview.mp4',
        poster: '/project-assets/ai-asset-generation/train-scene-poster.webp',
        caption: 'Person A and Person B at the train platform · 5-second excerpt',
      }],
    }, {
      heading: 'Character references',
      paragraphs: [
        'The two figures have distinct silhouettes. Person A wears a black puffer jacket, while Person B wears a long charcoal coat and scarf. These choices help tell the characters apart as their poses and camera angles change.',
      ],
      images: [{
        url: '/project-assets/ai-asset-generation/person-a.webp',
        caption: 'Person A · full-body character reference',
        isVertical: true,
      }, {
        url: '/project-assets/ai-asset-generation/person-b.webp',
        caption: 'Person B · full-body character reference',
        isVertical: true,
      }],
    }, {
      heading: 'From stills to scenes',
      paragraphs: [
        'I used ChatGPT and GPT image generation to develop character and setting references, then explored different Higgsfield video models for the interactions. I looked at whether faces, clothing and silhouettes stayed recognisable as the characters moved from the street scene to the train platform.',
      ],
      images: [{
        url: '/project-assets/ai-asset-generation/person-b-turnaround.webp',
        caption: 'Person B · turnaround with full-body angles and facial close-ups',
      }],
    }, {
      heading: 'Location reference',
      paragraphs: [
        'The winter street study set the look for the first meeting, with blue evening light, snow and warm shop windows.',
      ],
    }],
  },
  'Personal Logo': {
    layout: 'identity',
    openingSectionCount: 1,
    openingImageCount: 0,
    lead: 'I designed these logos for my sole proprietorship, registered as kkplak development in Poland (2023–2024) and later as Codeline in Switzerland (2024–2026).',
    sections: [{
      heading: 'The two marks',
      paragraphs: [
        'For kkplak development, I drew the second K as a less-than sign (<), bringing the shape of a code bracket into the monogram. For Codeline, I extended the lower stroke of the C to echo the line in the name.',
      ],
      images: [{
        url: '/project-assets/personal-logo/monogram-construction.svg',
        caption: 'Reconstructed monogram study. The violet shape highlights the second K.',
      }, {
        url: '/project-assets/personal-logo/codeline-construction.svg',
        caption: 'Reconstructed Codeline study. The violet area highlights the extended lower stroke.',
      }],
    }, {
      heading: 'Research and inspiration',
      layout: 'reference',
      paragraphs: [
        'Paul Nicholson’s Aphex Twin logo was my starting point. I was interested in how its curved silhouette turns a single letter into a symbol. That gave me a way to think about my own initials and the C in Codeline as shapes that could stand on their own.',
      ],
      images: [{
        url: 'https://www.logodesignlove.com/wp-content/uploads/2021/11/aphex-twin-logo-construction-01.jpg',
        caption: 'Aphex Twin logo construction by Paul Nicholson.',
        credit: 'Aphex Twin logo and construction drawing by Paul Nicholson. Reproduced by Logo Design Love.',
        sourceLabel: 'Logo Design Love · Aphex Twin',
        sourceUrl: 'https://www.logodesignlove.com/aphex-twin',
        isVertical: true,
      }],
    }, {
      heading: 'Light and dark studies',
      paragraphs: [
        'The original boards compare black-on-white and white-on-black versions. They show how the double K works inside a circle and as a small standalone mark, and how the Codeline symbol pairs with its wordmark.',
      ],
    }],
  },
  'Pokémon 30': {
    layout: 'feature',
    gallery: 'portrait',
    lead: "I led engineering and technical delivery for Pokémon 30, a browser game for the McDonald’s Happy Meal campaign.",
    sections: [{
      heading: 'From Happy Meal box to Pokémon search',
      paragraphs: ["The campaign takes players from a QR code on their Happy Meal box into a digital search for 15 Pokémon toys hidden around a virtual classroom and playground. The game extends the collect-and-discover idea behind the physical collaboration into an interactive experience."],
    }, {
      heading: 'Engineering the browser game',
      paragraphs: ["I built the game with React and TypeScript, the same core stack I used for Super Mario Galaxy. I used Zustand for game state, Framer Motion and Lottie for animation, and Tone.js for audio."],
    }, {
      heading: 'Public release',
      paragraphs: ["The U.S. Happy Meal campaign launched on 10 November 2026. The browser game is listed on IGDB as Pokémon Happy Meal Digital Experience, and launch coverage describes the digital search activity reached through the QR code on the packaging."],
    }],
  },
  Beform: {
    layout: 'report',
    lead: 'I built Beform for a friend who works in insurance and uses it in every client meeting to fill out paperwork. It began as a PDF editor with linked fields and grew into a workspace for preparing a whole set of meeting documents from one intake.',
    sections: [{
      heading: 'One intake for the client meeting',
      paragraphs: [
        'The Polish-language Spotkanie screen shows the inputs for the documents selected for that meeting. Details entered once can fill a cancellation letter, application protocol, broker mandate or Helsana authorisation. A local Swiss postcode lookup helps fill in the address.',
        'The adviser can review the completed PDFs before saving them individually or together as a ZIP. Dates, document selection and export sit in the same workflow so there is less to switch between during a meeting.',
      ],
    }, {
      heading: 'A PDF editor for other workflows',
      paragraphs: [
        'I kept the original editor as a separate workspace. The simple mode can fill existing PDFs, add text, checkbox or date fields and save layouts as reusable templates.',
        'The advanced mode connects one input to multiple locations across pages or documents. Its visual rules can set values, update checkboxes and control which fields are visible or required. In the sample template, selecting a salutation sets the German greeting and updates the related English and Polish fields.',
      ],
    }, {
      heading: 'Processing documents in the browser',
      paragraphs: [
        'Beform processes and exports documents in the browser without an account. Saved templates stay in that browser, and client details entered during a meeting stay in the current session. After the production app has cached its files, the meeting workflow and PDF export can run offline.',
      ],
    }],
  },
  'Nintendo Super Mario Galaxy': {
    layout: 'feature',
    gallery: 'spread',
    lead: 'I led engineering and technical delivery for the Super Mario Galaxy Happy Meal game, from the first campaign requirements through the global launch.',
    sections: [{
      heading: 'Making it work across markets',
      paragraphs: ['My work covered the game engine, accessibility and internationalisation. Alongside programming, I handled quality assurance and worked with the wider team on delivery, with performance, stability and consistency across markets as priorities.'],
    }],
  },
  'Web Accessibility Research': {
    layout: 'report',
    gallery: 'pair',
    imagePosition: 'top',
    lead: 'I investigate how web interfaces behave when people use screen readers, eye tracking, voice control and other accessibility features. The work moves between real devices, browser behaviour and the code behind the interface.',
    sections: [{
      heading: 'Testing beyond the usual inputs',
      paragraphs: ['I tested on Android and iOS, including developer betas ahead of public release. VoiceOver, TalkBack, closed captions and eye-tracking systems were part of that work, alongside keyboard navigation and voice control.'],
    }, {
      heading: 'Following the focus',
      paragraphs: ['I identified edge cases where browser focus and a screen reader’s virtual cursor behave differently. I used those findings to improve keyboard navigation, semantic structure and ARIA usage, then checked compatibility across assistive technologies.'],
    }, {
      heading: 'Turning findings into practice',
      paragraphs: ['I documented the results and translated them into development patterns that other interfaces could use. The playground linked above brings this research together.'],
    }],
  },
  'TinyTAN BTS': {
    layout: 'feature',
    gallery: 'pair',
    lead: 'I delivered the web game behind the TinyTAN Happy Meal collaboration, with a focus on performance, stability and a consistent experience across markets.',
    sections: [{
      heading: 'The work behind the campaign',
      paragraphs: ['I translated campaign requirements into changes to the game engine and worked with the team on accessibility and quality assurance through the global launch.'],
    }],
  },
  Playmobil: {
    layout: 'split',
    lead: 'I coordinated implementation of the Playmobil Happy Meal experience across regions, keeping the work aligned with the campaign requirements.',
    sections: [{
      heading: 'From requirements to a 3D experience',
      paragraphs: ['I used PlayCanvas to build the 3D experience and integrated it into the React app. I worked with the team on accessibility and quality assurance across regions.'],
    }],
  },
  'Jurassic World: Chaos Theory': {
    layout: 'split',
    lead: 'I developed interactive experiences in 3D, virtual reality and augmented reality for the Jurassic World: Chaos Theory Happy Meal campaign.',
    sections: [{
      heading: 'Taking the campaign into AR and VR',
      paragraphs: ['I used React and 8th Wall to bring the 3D encounters into the browser. I worked with the team to turn campaign requirements into interactions and check accessibility and quality ahead of release.'],
    }],
  },
'Movie Nights': {
  layout: 'report',
  lead: 'Movie Nights started with a personal frustration: keeping track of films, series and anime across scattered notes was becoming difficult. I turned that problem into a full-stack web application designed around how I actually discover, watch and remember content.',
  sections: [{
    heading: 'Identifying the problem',
    paragraphs: [
      'My original tracking system lived in Apple Notes. It worked initially, but became difficult to maintain as my lists grew. I wanted a single place to manage what I was watching, track episode progress, save ratings and discover upcoming releases.',
      'Rather than simply digitising my notes, I focused on making everyday interactions faster and more intuitive. I organised the experience around the actions I use most frequently, reducing unnecessary navigation and keeping the interface focused on the content.'
    ],
  }, {
    heading: 'Designing and building the product',
    paragraphs: [
      'I built the application using React and TypeScript, integrating TMDB for title information, artwork and discovery, and Supabase for authentication and persistent data. Cloud synchronisation allows me to maintain the same library across devices.',
      'The product evolved to include personalised watchlists, episode tracking, ratings, notes, a release calendar and richer media previews. I paid particular attention to mobile usability, visual hierarchy and making large amounts of information feel manageable.'
    ],
  }, {
    heading: 'Iterating through real usage',
    paragraphs: [
      'Using the application regularly became an important part of the development process. I identified friction in navigation, reconsidered how viewing statuses were organised and simplified screens that had become unnecessarily complex.',
      'I used AI coding agents to prototype changes. I defined what each change needed to do, reviewed the implementation and tested it against the way I use my library.'
    ],
  }],
},

'Galactic Jumpers': {
  layout: 'feature',
  lead: 'Galactic Jumpers began as a small JavaScript platformer prototype in 2024. I revisited the concept in 2026 with a bigger goal: turn the original mechanics into a complete, accessible browser adventure with distinct characters, meaningful progression and a consistent player experience.',
  sections: [{
    heading: 'Building the technical foundation',
    paragraphs: [
      'The original prototype was an opportunity to explore game mechanics through JavaScript and object-oriented programming. I implemented movement, collision detection using axis-aligned bounding boxes and the foundations of level design.',
      'Revisiting the project meant thinking beyond individual mechanics. I needed to consider how the systems would work together, how players would learn new abilities and what would make the experience enjoyable from beginning to end.'
    ],
  }, {
    heading: 'Turning a prototype into a product',
    paragraphs: [
      'I expanded the concept into an 18-chapter adventure featuring three playable characters, each with different movement abilities and gameplay interactions. I designed progression systems, checkpoints, collectibles and saved progress to create continuity across play sessions.',
      'A major part of the work involved balancing functionality with usability. I refined controls for desktop and touch devices, adjusted level pacing, improved visual feedback and considered how to introduce mechanics without overwhelming the player.'
    ],
  }, {
    heading: 'Development, testing and iteration',
    paragraphs: [
      'I worked with AI coding agents to explore different implementations of the game mechanics. I chose which changes to keep based on how the game felt during playtesting.',
      'Playtesting exposed issues with movement, collision behaviour, difficulty and level transitions. I worked through these problems iteratively, prioritising changes based on their impact on gameplay rather than simply adding more features. The project demonstrates how I approach evolving an early technical experiment into a complete interactive product, with both the original prototype and finished game available to explore.'
    ],
  }],
},
  'Warner Bros. MultiVersus': {
    layout: 'feature',
    gallery: 'spread',
    lead: 'I led technical delivery for the MultiVersus Happy Meal game, a collaboration between Warner Bros. and McDonald’s.',
    sections: [{
      heading: 'Owning the implementation',
      paragraphs: ['My responsibilities covered the game engine, translating requirements into code, accessibility and quality assurance. I worked across disciplines to carry the technical work through delivery.'],
    }],
  },
  'Captain America: Brave New World': {
    layout: 'feature',
    gallery: 'portrait',
    lead: 'I led technical delivery for the Captain America: Brave New World Happy Meal campaign and built its video-based web game.',
    sections: [{
      heading: 'A video-led game, delivered for the web',
      paragraphs: ['I worked on the game engine and translated campaign requirements into implementation. Technical ownership also meant working through accessibility and quality assurance with the wider team.'],
    }],
  },
  MyHealth: {
    layout: 'feature',
    gallery: 'mosaic',
    imagePosition: 'top',
    lead: 'I redesigned and rebuilt the MyHealth website, then carried the same visual direction into business cards and digital marketing materials.',
    sections: [{
      heading: 'One direction, across web and print',
      paragraphs: ['I designed the website interfaces and brand collateral around the health business’s new direction. The work included business cards, supporting marketing materials and the frontend implementation.'],
    }, {
      heading: 'From design through launch',
      paragraphs: ['I led the work through design and development to launch, combining UI design and React development with print production.'],
    }],
  },
  FAMA: {
    layout: 'split',
    imagePosition: 'top',
    lead: 'I worked with the owners of FAMA to define their digital strategy, then designed and built a multilingual website for the film production company.',
    sections: [{
      heading: 'A website shaped with the business',
      paragraphs: ['My role connected the early strategy conversations with web design, multilingual content and technical delivery. I carried those decisions into the frontend implementation.'],
    }],
  },
  'Three.js Shaders Case Study': {
    layout: 'split',
    lead: 'I developed a WebGL visualisation website to explore shader programming and graphics in the browser, working with Three.js and GLSL.',
    sections: [{
      heading: 'Graphics as the medium',
      paragraphs: ['The project brought visual design and creative coding into the same process. My contribution covered both the WebGL development and the shader programming.'],
    }],
  },
  'Disney Elemental': {
    layout: 'feature',
    gallery: 'portrait',
    lead: 'I contributed to the Elemental Happy Meal digital experience, supporting the interactive content and campaign delivery across multiple regions.',
    sections: [{
      heading: 'Supporting the experience through delivery',
      paragraphs: ['My work combined programming and quality assurance with accessibility and coordination across disciplines. I helped translate the campaign requirements into the digital experience.'],
    }],
  },
  'Roblox Adopt Me!': {
    layout: 'split',
    lead: 'I developed and supported the Adopt Me! Happy Meal digital experience, aligning its gameplay elements with the brand and product launch requirements.',
    sections: [{
      heading: 'Connecting gameplay and delivery',
      paragraphs: ['I took technical ownership across the game engine and delivery work. Translating requirements, checking accessibility and carrying out quality assurance were all part of the role.'],
    }],
  },
  Squishmallows: {
    layout: 'feature',
    gallery: 'pair',
    lead: 'I delivered the digital experience for the Squishmallows Happy Meal promotion across multiple locales.',
    sections: [{
      heading: 'Implementation, quality and audio research',
      paragraphs: ['Alongside programming and collaboration with the wider team, I worked on accessibility and quality assurance. Web audio research was another part of my contribution to this project.'],
    }],
  },
  FICO: {
    layout: 'report',
    gallery: 'pair',
    imagePosition: 'top',
    lead: 'I led frontend development for FICO.com, combining the implementation work with direct client communication and delivery planning.',
    sections: [{
      heading: 'Planning the work as well as building it',
      paragraphs: ['I managed task planning and time estimates, coordinated delivery and worked across disciplines. The role included keeping the client involved in that process.'],
    }],
  },
  Menusso: {
    layout: 'split',
    imagePosition: 'top',
    lead: 'I built frontend components for Menusso’s restaurant menu management platform, turning Figma designs into React interfaces.',
    sections: [{
      heading: 'Working closely with the designers',
      paragraphs: ['I collaborated with the design team to translate their work into production interfaces. My contribution focused on frontend development, with React, SCSS and Bootstrap in the stack.'],
    }],
  },
  'Sony Dreams™': {
    layout: 'report',
    gallery: 'spread',
    lead: 'I worked in quality assurance on Dreams, the PlayStation game creation system, identifying defects and following them from the first report through to resolution.',
    sections: [{
      heading: 'Finding and prioritising the blockers',
      paragraphs: ['I documented and tracked software defects, including S1 blockers and S2 critical issues. I worked directly with developers on resolution and monitored fixes through to completion.'],
    }, {
      heading: 'Keeping everyone informed',
      paragraphs: ['I joined regular calls with international stakeholders, including Sony and Media Molecule, to support clear communication, prioritisation and visibility of the work.'],
    }],
  },
  Zulkefly: {
    layout: 'portrait',
    lead: 'I conceived, directed, cast, shot and edited this independent short film for Frontier Danceland in Singapore.',
    sections: [{
      heading: 'Between documentary and performance',
      paragraphs: ['Working closely with the subject, I shaped a narrative around identity, friendship, trauma and personal freedom in Singapore’s urban landscape. The film moves between documentary and performance.'],
    }, {
      heading: 'From the first idea to the final cut',
      paragraphs: ['I defined its grainy black-and-white visual language, drawing on early cinema, and handled the production through to the edit. The finished film was featured and reviewed in Frontier Danceland’s Dancers’ Locker programme.'],
    }],
  },
  "Konrad's Digital Space": {
    layout: 'report',
    gallery: 'pair',
    imagePosition: 'top',
    lead: 'I built the first version of this portfolio in a day. I designed the desktop experience and worked with AI coding agents to implement it.',
    sections: [{
      heading: 'Directing the work',
      paragraphs: ['I defined the visual direction, organised the content and reviewed the generated implementation. The process involved checking the output and refining it through repeated iterations.'],
    }, {
      heading: 'Continuing to refine the experience',
      paragraphs: ['The portfolio has since gained keyboard-accessible desktop controls, a configurable Gamepad demo and a more editorial approach to project stories. I have kept the desktop metaphor at the centre of those changes.'],
    }],
  },
  'The Sound Adventures of Roxie': {
  layout: 'feature',
  lead: 'The Sound Adventures of Roxie started with a simple idea: what if sound was the main reason to explore a game? Inspired by atmospheric pixel art and immersive ambient soundscapes, I set out to create a relaxing browser adventure where audio, environment and interaction work together to shape the experience.',
  sections: [{
    heading: 'Defining the experience',
    paragraphs: [
      'I wanted to explore a different approach to game design, one where atmosphere and curiosity matter more than traditional objectives or competition. The core product principle was to make sound an essential part of the experience rather than something added after the gameplay was built.',
      'I developed the concept around Roxie, a character exploring distinct pixel-art environments, each with its own visual identity and soundscape. From peaceful everyday settings to mysterious woodlands, I focused on creating spaces that feel alive and encourage players to slow down, listen and discover.'
    ],
  }, {
    heading: 'Designing around sound and interaction',
    paragraphs: [
      'Building an audio-first experience required thinking carefully about how users perceive and interact with their surroundings. I worked on environmental audio, sound placement, layered ambience and subtle visual feedback to make each location feel distinct and believable.',
      'The challenge was balancing sound, visuals and gameplay without overwhelming the player. I refined how individual effects fit into the overall atmosphere, how the environment responds to exploration and how character movement and animations support the experience. Each design decision needed to reinforce the original product vision.'
    ],
  }, {
    heading: 'Prototyping, testing and refinement',
    paragraphs: [
      'I used AI coding agents to prototype changes to the game environments, animations and audio. I played through each version to judge how the sound responded to movement.',
      'Much of the development became an iterative process of playing, listening and refining. I adjusted sound effects that felt out of place, improved environmental consistency and worked through interaction and animation issues discovered during testing. Rather than focusing on adding features, I prioritised the quality and coherence of the experience. Roxie demonstrates how I approach product development when the goal is not just functionality, but creating something people can genuinely enjoy using.'
    ],
  }],
},
};

export function getProjectStory(project) {
  if (projectStories[project.name]) return projectStories[project.name];
  const [lead = '', ...paragraphs] = (project.details || project.description || '').split(/\n\s*\n/).filter(Boolean);
  return {
    layout: 'feature',
    gallery: 'pair',
    lead,
    sections: paragraphs.length ? [{ heading: 'The work', paragraphs }] : [],
  };
}
