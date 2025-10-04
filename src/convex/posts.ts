import { v } from 'convex/values'
import { mutation, query } from './_generated/server'

export const get = query({
	args: {},
	handler: async (ctx) => {
		return ctx.db.query('posts').collect()
	},
})

export const edit = mutation({
	args: {
		id: v.id('posts'),
		name: v.string(),
		content: v.string(),
	},
	handler: async (ctx, args) => {
		return ctx.db.patch(args.id, { name: args.name, content: args.content })
	},
})
