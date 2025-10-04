import { ConvelteQuery } from '$lib/convelte.svelte'
import type { Transport } from '@sveltejs/kit'

export const transport: Transport = {
	ConvelteQuery: {
		encode: (value) => value.encode(),
		decode: (pojo) => ConvelteQuery.decode(pojo),
	},
}
