import { mutation, query } from './_generated/server'
import { v } from 'convex/values'

export const listTimelines = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query('timelines')
      .order('desc')
      .collect()
  },
})

export const addTimeline = mutation({
  args: {
    title: v.string(),
    description: v.string(),
    createdBy: v.string(),
  },
  handler: async (ctx, args) => {
    const now = new Date().toISOString()
    return await ctx.db.insert('timelines', {
      title: args.title,
      description: args.description,
      createdAt: now,
      updatedAt: now,
      createdBy: args.createdBy,
    })
  },
})

export const updateTimeline = mutation({
  args: {
    id: v.id('timelines'),
    title: v.string(),
    description: v.string(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.patch(args.id, {
      title: args.title,
      description: args.description,
      updatedAt: new Date().toISOString(),
    })
  },
})

export const deleteTimeline = mutation({
  args: { id: v.id('timelines') },
  handler: async (ctx, args) => {
    return await ctx.db.delete(args.id)
  },
})

export const getTimeline = query({
  args: { id: v.id('timelines') },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id)
  },
})

export const listTimelineEvents = query({
  args: { timelineId: v.id('timelines') },
  handler: async (ctx, args) => {
    const events = await ctx.db
      .query('timelineEvents')
      .withIndex('by_timeline', (q) => q.eq('timelineId', args.timelineId))
      .order('asc')
      .collect()

    const sortedEvents = events.sort((a, b) => {
      return new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime()
    })

    return sortedEvents
  },
})

export const addTimelineEvent = mutation({
  args: {
    timelineId: v.id('timelines'),
    title: v.string(),
    description: v.string(),
    eventDate: v.string(),
  },
  handler: async (ctx, args) => {
    const now = new Date().toISOString()
    return await ctx.db.insert('timelineEvents', {
      timelineId: args.timelineId,
      title: args.title,
      description: args.description,
      eventDate: args.eventDate,
      createdAt: now,
      updatedAt: now,
    })
  },
})

export const updateTimelineEvent = mutation({
  args: {
    id: v.id('timelineEvents'),
    title: v.string(),
    description: v.string(),
    eventDate: v.string(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.patch(args.id, {
      title: args.title,
      description: args.description,
      eventDate: args.eventDate,
      updatedAt: new Date().toISOString(),
    })
  },
})

export const deleteTimelineEvent = mutation({
  args: { id: v.id('timelineEvents') },
  handler: async (ctx, args) => {
    return await ctx.db.delete(args.id)
  },
})

export const getTimelineEvent = query({
  args: { id: v.id('timelineEvents') },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id)
  },
})
