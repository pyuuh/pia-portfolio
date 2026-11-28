const LOGO_META = {
  HTML: { bg: '#E34F26', fg: '#FFFFFF', text: '5' },
  CSS: { bg: '#1572B6', fg: '#FFFFFF', text: '3' },
  JavaScript: { bg: '#F7DF1E', fg: '#1B231E', text: 'JS' },
  TypeScript: { bg: '#3178C6', fg: '#FFFFFF', text: 'TS' },
  Python: { bg: '#3776AB', fg: '#FFD43B', text: 'Py' },
  'React.js': { bg: '#20232A', fg: '#61DAFB', text: '⚛' },
  'React Native': { bg: '#282C34', fg: '#61DAFB', text: 'RN' },
  'Node.js': { bg: '#339933', fg: '#FFFFFF', text: 'JS' },
  Django: { bg: '#092E20', fg: '#FFFFFF', text: 'dj' },
  MySQL: { bg: '#4479A1', fg: '#FFFFFF', text: 'SQL' },
  SQLite: { bg: '#003B57', fg: '#74B9FF', text: 'SL' },
  Git: { bg: '#F05032', fg: '#FFFFFF', text: 'Git' },
  GitHub: { bg: '#181717', fg: '#FFFFFF', text: 'GH' },
  Vercel: { bg: '#111111', fg: '#FFFFFF', text: '▲' },
  Vite: { bg: '#646CFF', fg: '#FFD452', text: '⚡' },
  Postman: { bg: '#FF6C37', fg: '#FFFFFF', text: 'PM' },
  Figma: { bg: '#1E1E1E', fg: '#F24E1E', text: 'Fg' },
  'VS Code': { bg: '#007ACC', fg: '#FFFFFF', text: 'VS' },
  Canva: { bg: '#00C4CC', fg: '#FFFFFF', text: 'C' },
};

export function TechLogo({ name }) {
  const meta = LOGO_META[name];
  if (!meta) return null;

  return (
    <span
      className="tech-logo-tile"
      title={name}
      aria-label={name}
      style={{ '--logo-bg': meta.bg, '--logo-fg': meta.fg }}
    >
      <span className="tech-logo-glyph" aria-hidden="true">
        {meta.text}
      </span>
      <span className="tech-logo-name">{name}</span>
    </span>
  );
}
