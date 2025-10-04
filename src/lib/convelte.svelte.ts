import {
	// type OptionalRestArgs,
	type FunctionReference,
	getFunctionName,
	makeFunctionReference,
} from 'convex/server'
import { ConvexHttpClient } from 'convex/browser'
import { PUBLIC_CONVEX_URL } from '$env/static/public'
import { useQuery } from 'convex-svelte'

const convex = new ConvexHttpClient(PUBLIC_CONVEX_URL)

let isMounted = $state(false)
// let query: typeof useQuery | undefined = $state(undefined)

// Reexport your entry components here
export class ConvelteQuery<T> {
	public data: T
	constructor(
		public ref: FunctionReference<'query'>,
		public args: any,
		data: T
	) {
		this.data = $derived(isMounted ? useQuery(this.ref, this.args).data : data)
	}

	public static set isMounted(value: boolean) {
		isMounted = value
	}

	// public static set query(value: typeof useQuery) {
	// 	query = value
	// }

	public encode() {
		return {
			function_name: getFunctionName(this.ref),
			args: this.args,
			data: this.data,
		}
	}

	public static decode<T>({
		function_name,
		args,
		data,
	}: {
		function_name: string
		args: any
		data: T
	}): ConvelteQuery<T> {
		const ref = makeFunctionReference(function_name) as FunctionReference<'query'>
		if (!ref) throw new Error(`Function reference ${function_name} not found`)
		return new ConvelteQuery<T>(ref, args, data)
	}
}

export async function useConvelteQuery<T>(
	ref: FunctionReference<'query'>,
	// args: OptionalRestArgs<FunctionReference<'query'>>
	args: any
): Promise<ConvelteQuery<T>> {
	const data = await convex.query(ref, args)
	return new ConvelteQuery<T>(ref, args, data as T)
}
