function isDarkMode() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

if(isDarkMode()){
    const root = document.documentElement;
    root.style.setProperty('--color-nav-bg',        '#282828ff');
    root.style.setProperty('--color-surface',        '#3c3939ff');
    root.style.setProperty('--text-color',        '#e0e0e0');
}
