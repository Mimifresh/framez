import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // The 'users' table will store user data synced from Clerk
  users: defineTable({
    // This is the 'subject' from the Clerk JWT
    clerkId: v.string(),
    // Optional fields from Clerk
    name: v.string(),
    email: v.string(),

  })
    // We'll index this field for fast lookups
    .index("by_clerk_id", ["clerkId"]),
  
  // We'll add the 'posts' table in Phase 2
  // posts: ...
});