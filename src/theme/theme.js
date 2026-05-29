import createAppTheme from './createAppTheme';

import { STORE_CONFIG } from '../config/store';

const theme = createAppTheme(
  STORE_CONFIG.theme.preset
);

export default theme;