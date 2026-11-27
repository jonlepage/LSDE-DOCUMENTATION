import DefaultTheme from 'vitepress/theme';
import type { Theme } from 'vitepress';

import Layout from './Layout.vue';
import DocImage from './components/DocImage.vue';
import DocShot from './components/DocShot.vue';
import ShotLegend from './components/ShotLegend.vue';
import SideBySide from './components/SideBySide.vue';
import Steps from './components/Steps.vue';
import Icon from './components/Icon.vue';
import Ui from './components/Ui.vue';
import PageCards from './components/PageCards.vue';
import Zone from './components/Zone.vue';
import YouTube from './components/YouTube.vue';
import LangGate from './components/LangGate.vue';

import './styles/vars.css';
import './styles/custom.css';
import './styles/docs.css';

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    // Composants utilisés directement dans le Markdown, sans import.
    app.component('DocImage', DocImage);
    app.component('DocShot', DocShot);
    app.component('ShotLegend', ShotLegend);
    app.component('SideBySide', SideBySide);
    app.component('Steps', Steps);
    app.component('Icon', Icon);
    app.component('Ui', Ui);
    app.component('PageCards', PageCards);
    app.component('Zone', Zone);
    app.component('YouTube', YouTube);
    app.component('LangGate', LangGate);
  },
} satisfies Theme;
