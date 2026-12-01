import React from 'react';
import { createRoot } from 'react-dom/client';
import SplashCursor from './SplashCursor.jsx';

const mount = document.getElementById('splash-cursor-root');
if (mount) {
  const root = createRoot(mount);
  root.render(
    <SplashCursor
      colors={['#b99add', '#9a83c7', '#d8c0f0', '#aaa1dc']}
      rainbow={false}
      colorSpeed={0.16}
      intensity={0.82}
      size={0.9}
      force={0.85}
      swirl={3.2}
      trail={1.15}
      momentum={1.25}
      shading={0.9}
      glow={0.12}
      quality="medium"
      clickSplash
      intro={false}
      theme="light"
      zIndex={8}
    />
  );
}
