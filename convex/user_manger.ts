import { internalMutation } from "./_generated/server";
import { v } from "convex/values";

/**
 * Internal mutation to create or update a user from a Clerk webhook.
 * This is used to sync user data from Clerk to Convex.
 *
 * This function is 'internal' meaning it can only be called from other
 * Convex functions or specific configurations (like a webhook).
 */
export const getOrCreate = internalMutation({
  args: {
    clerkId: v.string(),
    email: v.string(),
    name: v.string(),
    // avatarUrl: v.string(), // We'll add this later
  },
  async handler(ctx, args) {
    // Look for an existing user with this Clerk ID
    const existingUser = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", args.clerkId))
      .first();

    if (existingUser) {
      // If the user exists, update their info in case it has changed
      await ctx.db.patch(existingUser._id, {
        name: args.name,
        email: args.email,
        // avatarUrl: args.avatarUrl,
      });
      return existingUser._id;
    }

    // If the user doesn't exist, create a new one
    const newUserId = await ctx.db.insert("users", {
      clerkId: args.clerkId,
      name: args.name,
      email: args.email,
      // avatarUrl: args.avatarUrl,
    });

    return newUserId;
  },
});