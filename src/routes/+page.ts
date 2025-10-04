import { ConvexHttpClient } from 'convex/browser'
import type { PageLoad } from './$types'
import { PUBLIC_CONVEX_URL } from '$env/static/public'
import { api } from '$convex/api.js'
import { useConvelteQuery } from '$lib/convelte.svelte'

export const load = (async () => {
	const convex = new ConvexHttpClient(PUBLIC_CONVEX_URL)
	const posts = await convex.query(api.posts.get, {})
	const transportPosts = await useConvelteQuery(api.posts.get, {})
	return { posts, transportPosts }
}) satisfies PageLoad
