import DefaultTheme from 'vitepress/theme';
import type { Theme } from 'vitepress';
import ModeChooser from './components/ModeChooser.vue';
import './custom.css';

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('ModeChooser', ModeChooser);
  },
} satisfies Theme;
