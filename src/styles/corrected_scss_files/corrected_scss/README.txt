Corrected SCSS package

Files included:
- variables.scss
- layers.scss
- _themes.scss
- _mixins.scss
- _base.scss
- _components.scss
- DivCards.scss
- aggr.scss

Integration:
1. Place these files in your existing src/styles directory.
2. Keep Sass partial filenames with their leading underscore.
3. In src/app/globals.scss, import only the aggregator:
   @use '../styles/aggr';
4. Set the theme on the root element, for example:
   document.documentElement.dataset.theme = 'ocean-teal';

Theme names:
lunar-ivory, ocean-teal, crimson-dusk, amethyst-mist, solar-amber, frosted-nebula.

Note:
globals.scss and React showcase files were not among the uploaded files, so they are not included or modified.
