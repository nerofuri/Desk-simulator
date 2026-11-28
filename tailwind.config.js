/** Tailwind is used for the account/auth shell. Preflight is off so it doesn't restyle the game desktop. */
export default { content: ['./index.html', './src/**/*.{ts,tsx}'], corePlugins: { preflight: false }, theme: { extend: { colors: { mint: '#b8f5d0', ink: '#0c0d0c' }, fontFamily: { display: ['"Space Grotesk"', 'system-ui', 'sans-serif'] } } }, plugins: [] };
