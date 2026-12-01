import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'], theme: { extend: { colors: { brand: { green: '#16A34A', purple: '#8B2CBF', navy: '#0F172A', lilac: '#F3F0FF' } }, boxShadow: { soft: '0 16px 45px rgba(31, 25, 75, .09)' } } }, plugins: [] };
export default config;
