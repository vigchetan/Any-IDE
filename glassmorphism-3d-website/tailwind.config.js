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
			colors: {
				// Enhanced Glassmorphism 3D Design System Colors
				'bg-base-light': '#F0F2F5',
				'bg-base-dark': '#0a0a0a',
				'bg-elevated-dark': '#111111',
				'bg-surface-light': '#FAFBFF',
				'bg-surface-dark': '#141414',
				'bg-overlay-dark': '#1a1a1a',
				
				// Enhanced Glass Colors
				'glass-overlay-light': 'rgba(255, 255, 255, 0.4)',
				'glass-overlay-dark': 'rgba(30, 30, 30, 0.6)',
				'glass-overlay-strong-dark': 'rgba(20, 20, 20, 0.8)',
				'glass-overlay-subtle-dark': 'rgba(40, 40, 40, 0.4)',
				'glass-border-light': 'rgba(255, 255, 255, 0.3)',
				'glass-border-dark': 'rgba(255, 255, 255, 0.15)',
				'glass-border-glow': 'rgba(0, 122, 255, 0.3)',
				
				// Enhanced Text Colors
				'text-primary-light': '#1D1D1F',
				'text-primary-dark': '#f5f5f7',
				'text-secondary-light': '#86868B',
				'text-secondary-dark': '#a3a3a7',
				'text-tertiary-dark': '#8e8e93',
				'text-muted-dark': '#6d6d70',
				
				// Enhanced Accent Colors
				'accent-light': '#007AFF',
				'accent-dark': '#8B5CF6',
				'accent-tertiary': '#30D158',
				'accent-quaternary': '#FF9500',
				'accent-hover-dark': '#0056CC',
				'accent-glow-light': 'rgba(0, 122, 255, 0.6)',
				'accent-glow-dark': 'rgba(139, 92, 246, 0.6)',
				'accent-glow-blue': 'rgba(0, 122, 255, 0.6)',
				'accent-glow-purple': 'rgba(139, 92, 246, 0.6)',
				
				// Legacy colors for compatibility
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: '#007AFF',
					foreground: 'hsl(var(--primary-foreground))',
				},
				secondary: {
					DEFAULT: '#8B5CF6',
					foreground: 'hsl(var(--secondary-foreground))',
				},
				accent: {
					DEFAULT: '#007AFF',
					foreground: 'hsl(var(--accent-foreground))',
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))',
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))',
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))',
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))',
				},
			},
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
			spacing: {
				'xs': '8px',
				'sm': '16px',
				'md': '24px',
				'lg': '32px',
				'xl': '48px',
				'2xl': '64px',
				'3xl': '96px',
				'18': '72px',
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)',
				'glass': '20px',
				'glass-lg': '24px',
			},
			keyframes: {
				'accordion-down': {
					from: { height: 0 },
					to: { height: 'var(--radix-accordion-content-height)' },
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: 0 },
				},
				'fade-in': {
					'0%': { opacity: '0', transform: 'translateY(20px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' },
				},
				'slide-up': {
					'0%': { opacity: '0', transform: 'translateY(40px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' },
				},
				'float': {
					'0%, 100%': { transform: 'translateY(0px)' },
					'50%': { transform: 'translateY(-20px)' },
				},
				'glow': {
					'0%': { boxShadow: '0 0 20px rgba(0, 122, 255, 0.4)' },
					'100%': { boxShadow: '0 0 40px rgba(0, 122, 255, 0.8)' },
				},
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'fade-in': 'fade-in 0.6s ease-out',
				'slide-up': 'slide-up 0.6s ease-out',
				'float': 'float 6s ease-in-out infinite',
				'glow': 'glow 2s ease-in-out infinite alternate',
			},
			backdropBlur: {
				'standard': '20px',
				'strong': '30px',
				'subtle': '15px',
				'navigation': '20px',
				'dark-subtle': '10px',
				'dark-standard': '15px',
				'dark-strong': '25px',
			},
			perspective: {
				'hero': '1000px',
				'card': '1000px',
				'button': '800px',
				'grid': '1500px',
			},
			boxShadow: {
				'glass-light': '0 8px 32px rgba(0, 0, 0, 0.08), 0 4px 16px rgba(0, 0, 0, 0.05)',
				'glass-dark': '0 8px 32px rgba(0, 0, 0, 0.5), 0 4px 16px rgba(0, 0, 0, 0.3)',
				'glass-strong-dark': '0 16px 48px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.4)',
				'glow-dark': '0 0 24px rgba(0, 122, 255, 0.4)',
				'glow-purple-dark': '0 0 24px rgba(139, 92, 246, 0.4)',
				'floating-dark': '0 20px 50px rgba(0, 0, 0, 0.7), 0 10px 30px rgba(0, 0, 0, 0.5)',
			},
			transitionProperty: {
				'theme': 'background-color, border-color, color, fill, stroke, opacity, box-shadow, transform',
			},
		},
	},
	plugins: [require('tailwindcss-animate')],
}