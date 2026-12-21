import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { CHRISTMAS_THEME_ENABLED, CHRISTMAS_QUIET_ROUTES } from './christmasConfig';
import Snowfall from './Snowfall';

/**
 * Global seasonal mount component.
 * - Adds `.xmas-theme` class to <body> and `data-xmas="true"` on <html> while active (does not touch ThemeContext or DB).
 * - Renders subtle snowfall except on study/quiz/exam routes where focus matters most.
 *
 * To remove the Christmas theme after the season:
 *   1. Remove <ChristmasOverlay /> from App.jsx
 *   2. Remove `import './styles/christmas.css'` from main.jsx
 *   3. Delete `components/christmas/` and `styles/christmas.css` (and remove optional xmas classes/imports).
 */
const ChristmasOverlay = () => {
  const location = useLocation();

  useEffect(() => {
    if (!CHRISTMAS_THEME_ENABLED) return;
    // Use body class + html data attribute so ThemeContext's `html.className = ''`
    // never strips the seasonal theme when users toggle Light/Dark/Study/Eye modes.
    document.body.classList.add('xmas-theme');
    document.documentElement.setAttribute('data-xmas', 'true');
    return () => {
      document.body.classList.remove('xmas-theme');
      document.documentElement.removeAttribute('data-xmas');
    };
  }, []);

  if (!CHRISTMAS_THEME_ENABLED) return null;

  const isQuietRoute = CHRISTMAS_QUIET_ROUTES.some((prefix) =>
    location.pathname.startsWith(prefix)
  );

  if (isQuietRoute) return null;

  return <Snowfall />;
};

export default ChristmasOverlay;
