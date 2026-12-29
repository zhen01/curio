# Curio ✳

**Go down better rabbit holes.**<br>
*An antidote to algorithmic feeds.*

![Curio vineyard illustration](docs/curio-preview.svg)

I built Curio for the five minutes when I’d usually reach for social media. I wanted to pick the question I’d spend them on.

Say I ask for Chardonnay and the shopkeeper hands me a bottle marked *Chablis*. Did I get what I asked for? In Curio, I can guess, take the label apart, then try to spot the right bottle on a different shelf. That’s a whole lesson. I can stop there or follow the question into the geography of Burgundy.

The interface and lessons are in Chinese, with the terms you’ll see on labels left in their original languages.

## Four rabbit holes

| Start here | Book guiding the map | Try it |
| --- | --- | --- |
| Wine | [Wine Folly: Magnum Edition](https://library.tcdc.or.th/record/view/b00046568) | Decode a French label, then pick a bottle from three regions. |
| Coffee | [The World Atlas of Coffee](https://openlibrary.org/works/OL17072046W/The_World_Atlas_of_Coffee) | Put a coffee harvest through natural processing. |
| Rum | [Rum Curious](https://www.gotrum.com/editorials/rum-in-the-news/june-2017-rum-in-the-news/) | Follow sugarcane from a mill to a still. |
| Whisky | [The World Atlas of Whisky, 3rd ed.](https://www.betterworldbooks.com/product/detail/the-world-atlas-of-whisky-3rd-edition-more-than-500-distilleries-profiled-and-480-expressions-tasted-9781784726737/new) | Decide whether a blend of twelve casks can still be single malt. |

The maps group topics from published tables of contents and a chapter overview for Rum Curious. The questions and illustrations are original. The remaining topics are a reading queue, not a claim that I’ve finished the books.

## Run locally

Download the repository and open dist/index.html in a browser, or run:

    python3 -m http.server 8000 --directory dist

Visit http://localhost:8000 and choose Reading room. No build step, accounts, analytics or API keys. Progress stays in localStorage in your browser.

## Next questions

- How much changes if I grind the same coffee one step finer?
- Can I tell how long a rum spent in wood just by looking at it?

## How the collection grows

I add one question at a time to an existing chapter. Each lesson starts with something you might notice in everyday life, gives you a chance to guess or try something, then explains what happened and points to a source. A good stopping point is when you can use the idea somewhere else.

The book maps give each new question a home. The next visit can start wherever your curiosity takes you.

## Adding a lesson

Edit only `dist/content.js` for a new activity in an existing chapter. Pick the chapter ID in `library` and add a plain-text entry to `lessons`. Keep IDs stable even if titles or ordering change. Use a unique slug, an HTTPS source, a question, an explanation and a real-world follow-up. Look at the examples for these answer formats.

| Type | Answer |
| --- | --- |
| choice | Zero-based option index, with optional hints by option |
| order | All option indices in the correct sequence |
| inspect | One explanation for each clickable label field |

Run `node check.cjs` from the project root. It exercises the lesson engine with simulated browser storage, including migration, retries and repeat scoring. The UI lives in `dist/more.js`, interactions in `dist/engine.js`, and local progress in `dist/progress.js`. Publishing the website and updating this repository are separate steps.
