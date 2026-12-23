export function HalfPlankDiagram() {
	return (
		<svg viewBox="0 0 240 110" role="img" aria-label="Tablero dividido a la mitad" className="mx-auto max-h-full min-h-0 w-full max-w-xs flex-1">
			<defs>
				<pattern id="grain-half" width="14" height="6" patternUnits="userSpaceOnUse">
					<path d="M0 3 Q 3.5 0.5 7 3 T 14 3" fill="none" stroke="var(--color-wood-grain)" strokeWidth="0.7" />
				</pattern>
			</defs>
			<rect x="10" y="10" width="220" height="90" rx="4" fill="var(--color-wood)" />
			<rect x="10" y="10" width="220" height="90" rx="4" fill="url(#grain-half)" />
			<rect x="10" y="10" width="110" height="90" rx="4" fill="var(--color-brand)" fillOpacity="0.88" />
			<rect x="10" y="10" width="220" height="90" rx="4" fill="none" stroke="var(--color-wood-edge)" strokeWidth="1.5" />
			<line x1="120" y1="4" x2="120" y2="106" stroke="var(--color-ink)" strokeWidth="1.5" strokeDasharray="5 3" />
			<text x="65" y="55" textAnchor="middle" dominantBaseline="middle" fontSize="16" fontWeight="700" fill="var(--color-on-brand)">
				½
			</text>
		</svg>
	);
}
