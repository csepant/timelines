import { defineSchema, defineTable } from 'convex/server'
import { v } from 'convex/values'

export default defineSchema({
  timelines: defineTable({
    title: v.string(),
    description: v.string(),
    createdAt: v.string(),
    updatedAt: v.string(),
    createdBy: v.string(),
  }),
  timelineEvents: defineTable({
    timelineId: v.id('timelines'),
    title: v.string(),
    description: v.string(),
    eventDate: v.string(),
    createdAt: v.string(),
    updatedAt: v.string(),
  })
    .index('by_timeline', ['timelineId']),
  users: defineTable({
    username: v.string(),
    email: v.string(),
    fullName: v.string(),
    avatarUrl: v.string(),
    createdAt: v.string(),
    updatedAt: v.string(),
  }),
})
