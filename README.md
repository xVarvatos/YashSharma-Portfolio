# Yash Sharma — Developer Portfolio

A gaming-inspired personal portfolio with an interactive WebGL tunnel background, built with React and Vite.

**Live site:** https://yxshshxrmx.vercel.app

## About this project

This website was **built entirely by Claude** (Anthropic's AI assistant), working from my ideas and direction. I did not write the code myself. I'm a B.Tech (AI & ML) student, and I used this project to explore what's possible when you describe a design and steer an AI through the build.

**What I did**
- Came up with the concept: a futuristic gaming interface that still feels professional for recruiters
- Chose the look and feel: dark background, neon green accent, quest and skill-tree themes
- Wrote the content: my bio, skills, projects, learning goals and punchlines
- Picked and rejected ideas as we went: reference designs, effects and components I tried and dropped
- Reviewed every change, reported bugs, and handled GitHub and Vercel deployment

**What Claude did**
- Wrote all of the code, styling, animations and illustrations
- Fixed bugs and tested the site in a browser
- Packaged the project and explained how to deploy it

I'm sharing this openly because the design thinking and decisions are mine, while the implementation is AI-generated. I'm using the project to learn how a modern web app is structured by reading and changing real code.

## How it was built

I started from a written brief and a design reference, then refined the site in many small rounds ("make this section first", "change the punchline", "add more detail to this skill"), with Claude implementing each change and testing it before I approved it.

### Structure

The site is a single-page React app in plain JavaScript, bundled with Vite.

```
src/
  components/   page sections: Hero, About, Skills, Projects, Missions, Contact, Footer
  data/         all editable content: links, projects, skills, quests, wordmark options
  lib/          the tunnel (WebGL), the quest worm (scroll animation), helpers
  styles/       one global stylesheet
public/         favicon and static assets
```

The content lives in `src/data/`, so text, links and project status can be changed without touching the components. Profile links and the contact email are in one file, `config.js`.

### Notable parts

- **Tunnel background:** drawn with raw WebGL and custom shaders, with no 3D library. Walls ripple with noise, scrolling flies the camera down the tunnel, and the cursor steers it. The idea came from a Three.js wormhole scene that I used as inspiration. It is a different implementation, written from scratch.
- **Quest tracker:** a neon line draws down my learning goals as you scroll and lights each one as it is reached.
- **Interactive footer wordmark:** the TechText component from [React Bits](https://reactbits.dev). Hover letters for outlines, drag them, or click to kick them.
- **Skill tree and project modals:** hover or focus a skill to see how I use it. Project cards open accessible detail modals.
- **Accessibility:** keyboard navigation, visible focus states and `prefers-reduced-motion` support.

### Tech stack

React 18, Vite, plain CSS, WebGL and Canvas 2D. Hosted on Vercel.

## Projects shown on the site

- **Java DSA Journey:** ongoing Data Structures and Algorithms practice in Java ([repo](https://github.com/xVarvatos/javaDSA))
- **K2K: Kashmir to Kanyakumari:** an AI-powered travel platform (in development)
- **FarmConnect:** a smart agriculture platform (prototype / in development)
- **CIVORA:** an upcoming concept connecting government bodies with startups

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build -> dist/
npm run preview    # preview the production build
```

## Status

The layout is designed for desktop first. A dedicated mobile layout is planned.

## Credits

- Built with [Claude](https://claude.ai) by Anthropic
- TechText component by [React Bits](https://reactbits.dev)
- Tunnel concept inspired by a Three.js wormhole scene

## Contact

- GitHub: [@xVarvatos](https://github.com/xVarvatos)
- LinkedIn: [yashsharma8910](https://www.linkedin.com/in/yashsharma8910)
- Instagram: [@yxshshxrmx](https://www.instagram.com/yxshshxrmx/)