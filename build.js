const fs = require('fs');

const template = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{{TITLE}} — Louise Lacson</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;1,400;1,500&family=Outfit:wght@300;400;500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
</head>
<body class="project-page">
  <div class="noise"></div>
  <nav class="nav">
    <div class="nav-logo">
      <a href="index.html">LL.</a>
    </div>
    <div class="nav-links">
      <a href="index.html#work" class="nav-link">Back to Work</a>
    </div>
  </nav>

  <main class="project-detail">
    <div class="project-header">
      <h1 class="project-title">{{TITLE}}</h1>
      <p class="project-meta">{{META}}</p>
    </div>
    
    <div class="project-media">
      {{EMBED}}
    </div>
    
    <div class="project-description">
      <p>{{DESC}}</p>
      {{WATCH_BTN}}
    </div>
  </main>
  
  <footer class="footer">
    <div class="footer-left">© 2026 Louise Lacson</div>
    <div class="footer-right">Filmmaker & Producer</div>
  </footer>
</body>
</html>`;

const projects = [
  { 
    id: "shelter", title: "Shelter", meta: "2025 · Writer / Director · Short Film", 
    desc: "A short film about finding refuge — and what we carry across thresholds.", 
    embed: "<img src='images/shelter.png' alt='Shelter' style='width:100%; height:100%; object-fit:cover;'>", 
    link: "https://app.frame.io/presentations/9f2463f3-0d49-4221-b872-980913d3b1c7" 
  },
  { 
    id: "provenance", title: "Provenance", meta: "2023 · Writer · Television", 
    desc: "Episode 1×02 of the series — a story about ownership, history, and what belongs to whom.", 
    embed: "<iframe src='https://player.vimeo.com/video/730475874' width='100%' height='100%' frameborder='0' allow='autoplay; fullscreen; picture-in-picture' allowfullscreen></iframe>", 
    link: "https://vimeo.com/showcase/9681264?video=730475874" 
  },
  { 
    id: "rosa", title: "Rosa", meta: "Writer / Director · Short Film", 
    desc: "A portrait of endurance — quiet, intimate, and unflinching.", 
    embed: "<iframe src='https://player.vimeo.com/video/1081219997' width='100%' height='100%' frameborder='0' allow='autoplay; fullscreen; picture-in-picture' allowfullscreen></iframe>", 
    link: "https://vimeo.com/1081219997?share=copy" 
  },
  { 
    id: "when-the-sun-sets", title: "When the Sun Sets", meta: "Writer / Director · Short Film", 
    desc: "At the threshold of day and dark, a family reckons with what remains.", 
    embed: "<img src='images/sun-sets.png' alt='When the Sun Sets' style='width:100%; height:100%; object-fit:cover;'>", 
    link: "" 
  },
  { 
    id: "the-common-ground", title: "The Common Ground", meta: "Director · Documentary", 
    desc: "A documentary exploring shared space, shared story, and the politics of place.", 
    embed: "<iframe width='100%' height='100%' src='https://www.youtube.com/embed/EXVMpDSGrjw' frameborder='0' allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture' allowfullscreen></iframe>", 
    link: "https://www.youtube.com/watch?v=EXVMpDSGrjw" 
  },
  { 
    id: "postit", title: "Post-it® Spec", meta: "2019 · Director · Spec Commercial", 
    desc: "A spec spot exploring memory, spontaneity, and the tactile power of an idea written down.", 
    embed: "<iframe width='100%' height='100%' src='https://www.youtube.com/embed/YNzhKxMe9Qo' frameborder='0' allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture' allowfullscreen></iframe>", 
    link: "https://www.youtube.com/watch?v=YNzhKxMe9Qo" 
  },
  { 
    id: "ola", title: "Ola", meta: "Writer / Director · Short Film", 
    desc: "Wave. A film about grief, return, and the pull of water.", 
    embed: "<iframe src='https://player.vimeo.com/video/333704141' width='100%' height='100%' frameborder='0' allow='autoplay; fullscreen; picture-in-picture' allowfullscreen></iframe>", 
    link: "https://vimeo.com/333704141" 
  }
];

projects.forEach(p => {
  let html = template
    .replace(/\{\{TITLE\}\}/g, p.title)
    .replace(/\{\{META\}\}/g, p.meta)
    .replace(/\{\{DESC\}\}/g, p.desc)
    .replace(/\{\{EMBED\}\}/g, p.embed);
    
  if (p.link) {
    let btn = `<a href="${p.link}" target="_blank" rel="noopener" class="submit-btn" style="display:inline-block; margin-top:2.5rem;">Watch Full Project</a>`;
    html = html.replace(/\{\{WATCH_BTN\}\}/g, btn);
  } else {
    html = html.replace(/\{\{WATCH_BTN\}\}/g, '');
  }
  
  fs.writeFileSync(`${p.id}.html`, html, 'utf8');
});

console.log('Project pages generated successfully.');
