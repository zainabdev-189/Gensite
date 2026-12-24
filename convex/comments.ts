import { query } from "./_generated/server"
import { v } from "convex/values"

export const getComments = query({
    args: {
        postId: v.id('posts')
    },
    handler: async(ctx, args) => {
        const data = await ctx.db.query('comments').order("desc").collect();

        return data;
    }
})