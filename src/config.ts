// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

export const SITE_TITLE = "Global Perspectives Blog";
export const SITE_DESCRIPTION = "I explore the edges of technology where systems thinking meets speculative design. Currently studying computer science with a focus on creative computing, my work sits at the intersection of engineering, art, and ethics. I am interested in how we prototype the future, whether through generative AI, quantum logic, or shape-changing interfaces and what those systems reveal about our assumptions, values, and narratives. This blog brings together critical reflections, technical experiments, and design-driven research on a wide range of topics, from adaptive healthcare systems to emotionally responsive music. I use tools like Unity, Qiskit, React, and sketch-based prototyping not just to build but to ask: Who are we designing for? What futures are we enabling? Moreover, how do we make space for ambiguity, emotion, and inclusion in computing? If you are curious about technology beyond the buzzwords, this space is for you.";
export const MY_NAME = "Keya Datta";

// setup in astro.config.mjs
const BASE_URL = new URL(import.meta.env.SITE);
export const SITE_URL = BASE_URL.origin;
