import logo from "../assets/OptiTool-Icon.png";

type Props = { version: string; author: string; onClose: () => void };

export function AboutDialog({ version, author, onClose }: Props) {
	return (
		<div
			className="fixed inset-0 z-10 flex items-center justify-center bg-black/50 p-4"
			role="dialog"
			aria-modal="true"
			aria-labelledby="about-title"
			onClick={onClose}
		>
			<div
				className="w-full max-w-sm rounded-2xl bg-surface p-6 text-center shadow-xl"
				onClick={(e) => e.stopPropagation()}
			>
				<img src={logo} alt="" className="mx-auto mb-3 h-16 w-16" />
				<h2 id="about-title" className="text-xl font-bold text-ink">
					OptiTools
				</h2>
				<p className="mt-1 text-sm text-muted">Versión {version}</p>
				<p className="mt-1 text-sm text-muted">{author}</p>
				<button
					onClick={onClose}
					className="mt-5 rounded-lg bg-brand px-5 py-2 font-medium text-on-brand hover:bg-brand-dark"
				>
					Cerrar
				</button>
			</div>
		</div>
	);
}
