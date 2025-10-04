<script lang="ts">
	import { setupConvex, useConvexClient, useQuery } from 'convex-svelte'
	import { api } from '$convex/api'
	import { PUBLIC_CONVEX_URL } from '$env/static/public'
	import type { Id } from '$convex/dataModel.js'
	import { onMount } from 'svelte'
	import { ConvelteQuery } from '$lib/convelte.svelte.js'
	let { data } = $props()
	setupConvex(PUBLIC_CONVEX_URL)
	const convex = useConvexClient()
	const posts = useQuery(api.posts.get, {})

	async function handleSubmit(event: Event) {
		event.preventDefault()
		const formData = new FormData(event.target as HTMLFormElement)
		const id = formData.get('id') as Id<'posts'>
		const name = formData.get('name') as string
		const content = formData.get('content') as string
		await convex.mutation(api.posts.edit, { id, name, content })
	}

	// Something you'd need to only do once on the main layout
	onMount(() => {
		// ConvelteQuery.useQuery = useQuery
		ConvelteQuery.isMounted = true
	})
</script>

<h1>Welcome to your library project</h1>
<p>Create your package using @sveltejs/package and preview/showcase your work with SvelteKit</p>
<p>Visit <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> to read the documentation</p>

{#snippet postSnippet(post: { _id: string; name: string; content: string })}
	<li>
		<h3>{post.name} / {post.content}</h3>
		<form onsubmit={handleSubmit}>
			<input type="hidden" name="id" value={post._id} />
			<label>Name<input type="text" name="name" value={post.name} /></label>
			<label>Content<input type="text" name="content" value={post.content} /></label>
			<button type="submit">Save</button>
		</form>
	</li>
{/snippet}

<h2>From server (not reactive)</h2>
<ul>
	{#each data.posts as post}
		{@render postSnippet(post)}
	{/each}
</ul>

<h2>From client (not instant)</h2>
<ul>
	{#each posts?.data ?? [] as post}
		{@render postSnippet(post)}
	{/each}
</ul>

<h2>From convelte</h2>
<ul>
	{#each data.transportPosts.data as post}
		{@render postSnippet(post)}
	{/each}
</ul>
