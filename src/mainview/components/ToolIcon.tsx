import type { ToolId } from "../tabs";

/** Line icons drawn with currentColor so they follow the theme. */
export function ToolIcon({ tool, className = "h-6 w-6" }: { tool: ToolId; className?: string }) {
	return (
		<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
			{tool === "priceM2" ? (
				<>
					<rect x="3" y="3" width="18" height="18" rx="2" />
					<path d="M3 9h18M9 3v18" />
					<path d="M14 14h5v5h-5z" fill="currentColor" fillOpacity="0.25" />
				</>
			) : (
				<>
					<rect x="3" y="5" width="18" height="14" rx="2" />
					<path d="M12 3v18" strokeDasharray="2.5 2.5" />
					<path d="M3 5h9v14H3z" fill="currentColor" fillOpacity="0.25" />
				</>
			)}
		</svg>
	);
}
