---
title: Traces
slug: traces
publishDate: 2024-03-06 12:00:00
collection: project
subtitle: April 2024 - Intefaces - Funded by the federal government commissioner
  for culture and the media, Hanover, Stuttgart, Germany - OBJKT.
subtitleFr: Avril 2024 - Interfaces - Financé par le délégué du gouvernement
  fédéral à la culture et aux médias, Hanovre, Stuttgart, Allemagne - OBJKT.
description: >-
  TRACES is a multi-artist collaboration. It is part of the Interfaces project
  which bridges the world of dance and algorithmic art. The interfaces team
  motion-captured dance choreography using ml5.js. All choreography where the
  converted into a json file which mapped all the limbs and movement from the
  dancers into javascript object. It's kind of a coordinate system.


  Using this, I was able to use the data to paint on a digital canvas using a particle system but instead of having all the particles starting on a random place on the canvas, they're divided into nodes. These nodes match the limbs of the dancers. For example I mostly uses the Head, Wrist,Shoulder, knees and feets as starting point for the particles. When I start generating an output, the particles start from these points.


  I'm also using a MIDI controller where I mapped the size, hue, saturation and brightness on the 4 top knobs and mapped all the frames from the dance on each of the 4 sliders. So 1 slider is really 1/4th of the whole sequence. So using this I could influence what was happening on the screen but still left the particles free to do their thing while moving the dancer on the timeline.
descriptionFr: >-
  TRACES est une collaboration multi-artistes. Le projet Interfaces relie la
  danse et l’art algorithmique. L’équipe a capté des chorégraphies en motion
  capture avec ml5.js ; les mouvements ont été convertis en JSON, représentant
  les membres et déplacements des danseurs comme des objets JavaScript — un
  système de coordonnées.


  J’ai utilisé ces données pour peindre sur une toile numérique avec un système
  de particules : au lieu de les placer au hasard, les particules sont réparties
  en nœuds correspondant aux membres des danseurs (tête, poignets, épaules,
  genoux, pieds). À la génération, les particules partent de ces points.


  J’utilise aussi un contrôleur MIDI : les 4 potards du haut règlent taille,
  teinte, saturation et luminosité ; les 4 faders parcourent les frames de la
  danse (chaque fader = un quart de la séquence). Je pouvais ainsi influencer
  l’image tout en laissant les particules évoluer librement en déplaçant le
  danseur sur la timeline.
excerpt: "TRACES is a multi-artist collaboration. It is part of the Interfaces project which bridges the world of dance and algorithmic art."
excerptFr: "TRACES est une collaboration multi-artistes. Le projet Interfaces relie la danse et l’art algorithmique."
url: https://www.raster.art/artwork/traces-from-the-interfaces-exhibit-by-jonathan-barbeau
isRedeemable: false
redeemUrl: /
image: /assets/traces/int6.webp
images:
  - /assets/traces/int1.webp
  - /assets/traces/int2.webp
  - /assets/traces/int3.webp
  - /assets/traces/int4.webp
  - /assets/traces/int5.webp
  - /assets/traces/int6.webp
  - /assets/traces/int7.webp
slider:
  - "4"
  - "3"
  - "2"
blocks:
  - type: text
    heading: Interfaces
    headingFr: Interfaces
    body: >-
      In May 2023, Philipp Contag-Lada contacted me about *Interfaces*, a German project pairing dancers with computer artists, funded by the federal government commissioner for culture and the media. It was such a wild idea that I could not say no. I shared the project with Moodsoup, Arwan Beetooh, Danica Schlosser and Philipp himself.
    bodyFr: >-
      En mai 2023, Philipp Contag-Lada m'a contacté au sujet d'*Interfaces*, un projet allemand qui réunissait danseurs et artistes numériques, financé par le délégué du gouvernement fédéral à la culture et aux médias. L'idée était tellement folle que je ne pouvais pas dire non. J'ai partagé le projet avec Moodsoup, Arwan Beetooh, Danica Schlosser et Philipp lui-même.
  - type: textImage
    heading: Thirty frames per second
    headingFr: Trente images par seconde
    body: >-
      The team recorded each choreography with motion capture, logging the position of every joint thirty times per second into a large JSON file. Each circle is a joint, each line a bone. I turned those joints into starting points: from the head, wrists, shoulders, knees and feet, streams of particles spill outward and leave marks wherever they travel — so the silhouette stays in the composition.
    bodyFr: >-
      L'équipe a enregistré chaque chorégraphie en capture de mouvement, en consignant la position de chaque articulation trente fois par seconde dans un gros fichier JSON. Chaque cercle est une articulation, chaque ligne un os. J'ai fait de ces articulations des points de départ : de la tête, des poignets, des épaules, des genoux et des pieds, des flots de particules se déversent et laissent des traces partout où ils passent — la silhouette reste ainsi dans la composition.
    image: /assets/traces/skeleton.webp
    alt: A motion-capture skeleton, joints as dots and bones as lines
    caption: The motion-capture data, joint by joint
    captionFr: Les données de capture, articulation par articulation
    imagePosition: right
  - type: textImage
    heading: Playing the dance
    headingFr: Jouer la danse
    body: >-
      I didn't pick frames by number. I played through each dance on a small MIDI controller, the Intech Grid. The four knobs changed the width, hue, saturation and brightness of the marks as they formed; the choreography was split in four, one quarter per slider, so I could scrub through it by hand. The buttons released or cleared the particles, switched the theme and changed the noise. Making each image became a short performance of its own, in answer to the dancer's.
    bodyFr: >-
      Je n'ai pas choisi les images par leur numéro. J'ai joué chaque danse sur un petit contrôleur MIDI, l'Intech Grid. Les quatre potentiomètres réglaient la largeur, la teinte, la saturation et la luminosité des traits pendant qu'ils se formaient ; la chorégraphie était coupée en quatre, un quart par curseur, pour la parcourir à la main. Les boutons lâchaient ou effaçaient les particules, changeaient le thème et le bruit. Faire chaque image est devenu une courte performance en soi, en réponse à celle du danseur.
    image: /assets/traces/intech-grid.webp
    alt: The Intech Grid MIDI controller held in a hand, in front of a keyboard
    caption: The Intech Grid
    imagePosition: left
  - type: quote
    text: A movement can end and still shape what follows.
    textFr: Un mouvement peut se terminer et continuer de façonner ce qui suit.
  - type: text
    heading: What the body leaves behind
    headingFr: Ce que le corps laisse derrière
    body: >-
      The images look at first like charcoal drawings: dense black knots, sweeping strands and fine grain on an off-white ground. Within the marks is the outline of a body — a head, a shoulder, the curve of a back caught mid-turn. A gesture lasts a fraction of a second; then the dancer has moved on. Most of what you see happened after the body left, as trails kept travelling from where a wrist or a knee had been.
    bodyFr: >-
      Les images ressemblent d'abord à des dessins au fusain : des nœuds noirs et denses, de longues mèches et un grain fin sur un fond blanc cassé. Dans les traits apparaît le contour d'un corps — une tête, une épaule, la courbe d'un dos saisi en pleine rotation. Un geste dure une fraction de seconde ; puis le danseur est déjà ailleurs. La plupart de ce qu'on voit s'est produit après le départ du corps, quand les traînées continuaient de voyager depuis l'endroit où se trouvait un poignet ou un genou.
  - type: gallery
    columns: 4
    images:
      - {src: /assets/traces/int1.webp, alt: "TRACES #1"}
      - {src: /assets/traces/int2.webp, alt: "TRACES #2"}
      - {src: /assets/traces/int3.webp, alt: "TRACES #3"}
      - {src: /assets/traces/int5.webp, alt: "TRACES #5, a silhouette with the particles' starting points"}
  - type: text
    heading: Hanover
    headingFr: Hanovre
    body: >-
      The works premiered at the Hanover Opera House in Germany, during the last week of March 2024 — the first exhibition of the *Interfaces* project. Two pieces from the series were chosen for it. Dance disappears as it happens; 'Traces' doesn't try to preserve it. It shows what a gesture sets in motion once the body has gone.
    bodyFr: >-
      Les œuvres ont été présentées pour la première fois à l'Opéra de Hanovre, en Allemagne, la dernière semaine de mars 2024 — la première exposition du projet *Interfaces*. Deux pièces de la série y ont été choisies. La danse disparaît au moment même où elle a lieu ; « Traces » n'essaie pas de la conserver. Elle montre ce qu'un geste met en mouvement une fois le corps parti.
  - type: gallery
    columns: 2
    images:
      - {src: /assets/traces/int4.webp, alt: "TRACES #4", caption: "Shown in Hanover", captionFr: "Présentée à Hanovre"}
      - {src: /assets/traces/int7.webp, alt: "TRACES #7", caption: "Shown in Hanover", captionFr: "Présentée à Hanovre"}
  - type: facts
    items:
      - {label: Year, labelFr: Année, value: "2024"}
      - {label: Works, labelFr: Œuvres, value: "7"}
      - {label: Project, labelFr: Projet, value: "Interfaces — Philipp Contag-Lada"}
      - {label: Premiere, labelFr: Première, value: "Hanover Opera House, March 2024", valueFr: "Opéra de Hanovre, mars 2024"}
      - {label: Platform, labelFr: Plateforme, value: OBJKT}
---
