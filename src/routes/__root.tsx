import {
	HeadContent,
	Outlet,
	Scripts,
	createRootRouteWithContext,
} from "@tanstack/solid-router"
import { createEffect } from "solid-js"

export const Route = createRootRouteWithContext()({
	async beforeLoad() {
		await new Promise((r) => setTimeout(r, 100))
		return { data: { value: "abc123" } }
	},
	shellComponent: RootComponent,
})

function RootComponent() {
	const routeContext = Route.useRouteContext()

	createEffect(() => {
		if (!routeContext().data) alert("Error: route context is missing!")
	})

	return (
		<>
			<HeadContent />
			<Outlet />
			<Scripts />
		</>
	)
}
