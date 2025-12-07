import { createFileRoute, Link } from "@tanstack/solid-router"

export const Route = createFileRoute("/page-2")({
	component: PageComponent,
})

function PageComponent() {
	return (
		<div>
			<h2>Second page</h2>
			<Link to="/">👉 Home</Link>
		</div>
	)
}
