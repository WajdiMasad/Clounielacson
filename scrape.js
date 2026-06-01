const jsdom = require("jsdom");
const { JSDOM } = jsdom;
const fs = require("fs");

const slugs = [
  { id: "shelter", url: "https://www.louiselacson.com/shelter" },
  { id: "provenance", url: "https://www.louiselacson.com/providencee1x02" },
  { id: "rosa", url: "https://www.louiselacson.com/rosa" },
  { id: "when-the-sun-sets", url: "https://www.louiselacson.com/when-the-sun-sets" },
  { id: "the-common-ground", url: "https://www.louiselacson.com/the-common-ground" },
  { id: "postit", url: "https://www.louiselacson.com/spec-commercial-for-post-it-brand-2019" },
  { id: "ola", url: "https://www.louiselacson.com/ola" }
];

async function run() {
  for (const p of slugs) {
    try {
      const res = await fetch(p.url);
      const html = await res.text();
      const dom = new JSDOM(html);
      
      // Usually Squarespace text is in .sqs-html-content or similar
      const paragraphs = dom.window.document.querySelectorAll('.sqs-html-content p, .html-block p');
      
      let texts = [];
      paragraphs.forEach(el => {
        let text = el.textContent.trim();
        // ignore short useless things or navigation elements if any
        if (text.length > 10 && !text.toLowerCase().includes("all rights reserved") && !text.includes("Louise Lacson")) {
          texts.push(`<p>${text}</p>`);
        }
      });
      
      // Let's also check for headers if no p was found
      if (texts.length === 0) {
        const headers = dom.window.document.querySelectorAll('.sqs-html-content h1, .sqs-html-content h2, .sqs-html-content h3');
        headers.forEach(el => {
           let text = el.textContent.trim();
           if (text.length > 5) texts.push(`<p>${text}</p>`);
        });
      }
      
      // If we got good text, update the file
      if (texts.length > 0) {
        let joinedText = texts.join('\n      ');
        console.log(`[${p.id}] Found text: ${texts[0].substring(0, 50)}...`);
        
        // update the local HTML file
        let file = `${p.id}.html`;
        let content = fs.readFileSync(file, 'utf8');
        // Replace the placeholder desc (the single <p> in project-description) with the full text
        // Note: build.js output looks like: <div class="project-description">\n      <p>{{DESC}}</p>
        content = content.replace(/<div class="project-description">\s*<p>.*?<\/p>/s, `<div class="project-description">\n      ${joinedText}`);
        fs.writeFileSync(file, content, 'utf8');
      } else {
        console.log(`[${p.id}] No text found.`);
      }
    } catch (e) {
      console.error(`Error on ${p.id}:`, e);
    }
  }
}

run();
