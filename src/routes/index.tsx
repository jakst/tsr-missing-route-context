import { createFileRoute, Link } from "@tanstack/solid-router"
import { createEffect } from "solid-js"

export const Route = createFileRoute("/")({
	component: PageComponent,
})

function PageComponent() {
	const navigate = Route.useNavigate()

	createEffect(() => {
		navigate({ to: "/page-2" })
	})

	return (
		<div>
			<h1>Home</h1>
			<Link to="/page-2">👉 Page 2</Link>
			<br />
			<Link to="/">🔄 Refresh</Link>
		</div>
	)
}
