/** Tailwind is used for the account/auth shell. Preflight is off so it doesn't restyle the game desktop. */
export default { content: ['./index.html', './src/**/*.{ts,tsx}'], corePlugins: { preflight: false }, theme: { extend: { colors: { mint: '#dbeafe', ink: '#0b1f3a' }, fontFamily: { display: ['Inter', 'system-ui', 'sans-serif'] } } }, plugins: [] };
