# Oyo State Government website: concept redesign

A design concept by Digital Ninja Technologies, built on the Nigerian Design System (design.gov.ng).

**This is not the official Oyo State Government website.** Every page carries a notice saying so, the site asks search engines not to index it, and its forms do not send anything. The one exception is the AI search on the homepage: it sends the question (and nothing else) to an AI model through Vercel AI Gateway, from `api/ask.js`.

Static HTML with one Vercel serverless function (`api/ask.js`) for the AI assistant. No build step.

## Photo credits

Photos on the Visit Oyo page are from Wikimedia Commons under CC BY-SA 4.0, credited on each photo: ExploreWithTunde, Kematography, Afolabi Osho, Kaizenify, Tijani Lukman, Ayorinde Ogundele. Other photos are Freepik stock. The About Oyo map uses geoBoundaries (gbOpen) boundaries.
