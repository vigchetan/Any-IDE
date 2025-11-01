/** @type {import('tailwindcss').Config} */
module.exports = {
	darkMode: ['class'],
	content: [
		'./pages/**/*.{ts,tsx}',
		'./components/**/*.{ts,tsx}',
		'./app/**/*.{ts,tsx}',
		'./src/**/*.{ts,tsx}',
	],
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px',
			},
		},
		extend: {
			fontFamily: {
				'primary': ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
				'display': ['Outfit', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
			},
			fontSize: {
				'hero-3d': ['80px', { lineHeight: '1.0', letterSpacing: '-0.03em' }],
				'hero-3d-mobile': ['48px', { lineHeight: '1.0', letterSpacing: '-0.03em' }],
				'headline': ['48px', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
				'headline-mobile': ['32px', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
				'subhead': ['28px', { lineHeight: '1.3' }],
				'subhead-mobile': ['24px', { lineHeight: '1.3' }],
				'body-large': ['20px', { lineHeight: '1.6' }],
				'body-large-mobile': ['18px', { lineHeight: '1.6' }],
			},
			colors: {
				// Background system
				'bg-base-light': '#F0F2F5',
				'bg-base-dark': '#0a0a0a',
				'bg-surface-light': '#FAFBFF',
				'bg-surface-dark': '#141414',
				
				// Glass system
				'glass-overlay-light': 'rgba(255, 255, 255, 0.4)',
				'glass-overlay-dark': 'rgba(30, 30, 30, 0.5)',
				'glass-border-light': 'rgba(255, 255, 255, 0.3)',
				'glass-border-dark': 'rgba(255, 255, 255, 0.1)',
				
				// Text system
				'text-primary-light': '#1D1D1F',
				'text-primary-dark': '#E5E5E5',
				'text-secondary-light': '#86868B',
				'text-secondary-dark': '#A3A3A3',
				
				// Accent system
				'accent-primary-light': '#007AFF',
				'accent-primary-dark': '#8B5CF6',
				'accent-glow-light': 'rgba(0, 122, 255, 0.6)',
				'accent-glow-dark': 'rgba(139, 92, 246, 0.6)',
				
				// Legacy Tailwind support
				background: 'var(--background)',
				foreground: 'var(--foreground)',
				primary: {
					DEFAULT: 'var(--primary)',
					foreground: 'var(--primary-foreground)',
				},
				secondary: {
					DEFAULT: 'var(--secondary)',
					foreground: 'var(--secondary-foreground)',
				},
			},
			spacing: {
				'xs': '8px',
				'sm': '16px',
				'md': '24px',
				'lg': '32px',
				'xl': '48px',
				'2xl': '64px',
				'3xl': '96px',
			},
			borderRadius: {
				'sm': '12px',
				'md': '16px',
				'lg': '20px',
				'xl': '24px',
				'2xl': '32px',
			},
			boxShadow: {
				'glass-card': '0 8px 32px rgba(0, 0, 0, 0.08), 0 4px 16px rgba(0, 0, 0, 0.05)',
				'3d-floating': '0 16px 48px rgba(0, 0, 0, 0.12), 0 8px 24px rgba(0, 0, 0, 0.08)',
				'accent-glow': '0 8px 24px rgba(0, 122, 255, 0.4), 0 0 40px rgba(0, 122, 255, 0.2)',
			},
			backdropBlur: {
				'glass-standard': '20px',
				'glass-strong': '30px',
				'glass-subtle': '15px',
				'navigation': '15px',
			},
			animation: {
				'fast': '200ms ease-out',
				'standard': '400ms cubic-bezier(0.34,1.56,0.64,1)',
				'smooth': '600ms ease-out',
				'slow': '1000ms linear',
			},
			perspective: {
				'hero': '1000px',
				'card': '1000px',
				'button': '800px',
				'grid': '1500px',
			},
			zIndex: {
				'background': '-1',
				'base': '0',
				'elevated': '1',
				'floating': '2',
				'modal': '3',
			},
		},
	},
	plugins: [
		require('tailwindcss-animate'),
		function({ addUtilities }) {
			const newUtilities = {
				'.backdrop-blur-glass-standard': {
					'backdrop-filter': 'blur(20px) saturate(150%)',
				},
				'.backdrop-blur-glass-strong': {
					'backdrop-filter': 'blur(30px) saturate(180%)',
				},
				'.backdrop-blur-glass-subtle': {
					'backdrop-filter': 'blur(15px) saturate(150%)',
				},
				'.backdrop-blur-navigation': {
					'backdrop-filter': 'blur(15px) saturate(180%)',
				},
				'.perspective-hero': {
					'perspective': '1000px',
				},
				'.perspective-card': {
					'perspective': '1000px',
				},
				'.perspective-grid': {
					'perspective': '1500px',
				},
				'.transform-3d': {
					'transform-style': 'preserve-3d',
				},
				'.backface-hidden': {
					'backface-visibility': 'hidden',
				},
			}
			addUtilities(newUtilities)
		}
	],
}