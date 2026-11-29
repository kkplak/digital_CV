const earthPhoto = 'https://images.unsplash.com/photo-1661705969607-cde73828023d';

export const defaultTheme = {
  id: 'earth',
  name: 'Earth',
  wallpaper: `url(${earthPhoto}?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZWFydGglMjB3YWxscGFwZXJ8ZW58MHx8MHx8fDA%3D) center/cover no-repeat #11151b`,
  preview: `url(${earthPhoto}?fm=jpg&q=65&w=432) center/cover no-repeat #11151b`,
  windowAppearance: 'dark',
};

function wallpaperTheme({ id, name, position = 'center', windowAppearance = 'dark', colors }) {
  return {
    id,
    name,
    wallpaper: `url(/wallpapers/${id}.webp) ${position}/cover no-repeat`,
    preview: `url(/wallpapers/${id}-preview.webp) ${position}/cover no-repeat`,
    windowAppearance,
    colors,
  };
}

export const themes = [
  defaultTheme,
  wallpaperTheme({
    id: 'dunes',
    name: 'Dunes',
    windowAppearance: 'light',
    colors: {
      navbar: 'rgb(30 30 32 / 86%)',
      dock: 'rgb(31 31 33 / 70%)',
      border: 'rgb(238 238 242 / 26%)',
      accent: '#b9bec8',
      folders: 'grayscale(1) brightness(1.18)',
    },
  }),
  wallpaperTheme({
    id: 'alpine-night',
    name: 'Alpine Night',
    colors: {
      navbar: 'rgb(19 28 42 / 88%)',
      dock: 'rgb(27 45 64 / 68%)',
      border: 'rgb(168 199 232 / 24%)',
      accent: '#9cc8ee',
      folders: 'saturate(.65) brightness(1.12)',
    },
  }),
  wallpaperTheme({
    id: 'palm-sunset',
    name: 'Palm Sunset',
    position: '52% center',
    colors: {
      navbar: 'rgb(55 34 66 / 86%)',
      dock: 'rgb(70 39 68 / 66%)',
      border: 'rgb(255 188 205 / 34%)',
      accent: '#f5a9bb',
      folders: 'hue-rotate(15deg) saturate(1.1)',
    },
  }),
  wallpaperTheme({
    id: 'violet-glow',
    name: 'Violet Glow',
    position: 'center 68%',
    colors: {
      navbar: 'rgb(24 19 44 / 90%)',
      dock: 'rgb(41 29 69 / 72%)',
      border: 'rgb(204 184 255 / 30%)',
      accent: '#c3b2ff',
      folders: 'hue-rotate(35deg) saturate(.8)',
    },
  }),
  wallpaperTheme({
    id: 'bliss',
    name: 'Bliss',
    position: 'center 63%',
    windowAppearance: 'light',
    colors: {
      navbar: 'rgb(14 52 119 / 88%)',
      dock: 'rgb(20 67 132 / 70%)',
      border: 'rgb(185 224 255 / 32%)',
      accent: '#8bc8ff',
      folders: 'saturate(1.3) brightness(1.06)',
    },
  }),
];
