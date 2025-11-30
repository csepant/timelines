import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import { api } from '../../../convex/_generated/api'
import { Id } from '../../../convex/_generated/dataModel'
import { useQuery, useMutation } from 'convex/react'


export const Route = createFileRoute('/demo/timelines')({
  component: RouteComponent,
})

function RouteComponent() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [events, setEvents] = useState<Array<{ id: Id<'timelineEvents'>; title: string; description: string; eventDate: string }>>([])

  const [selectedTimelineId, setSelectedTimelineId] = useState<Id<'timelines'> | null>(null)

  const navigate = useNavigate()

  const timelines = useQuery(api.timelines.listTimelines)
  const addTimeline = useMutation(api.timelines.addTimeline)
  const updateTimeline = useMutation(api.timelines.updateTimeline)
  const deleteTimeline = useMutation(api.timelines.deleteTimeline)
  //const { data: timeline }  = useQuery(api.timelines.getTimeline, { id: selectedTimelineId! }, )

  const handleAddTimeline = async () => {
    await addTimeline({
      title: title,
      description: description,
      createdBy: 'user123',
    })
    setTitle('')
    setDescription('')
  }

  const handleUpdateTimeline = async (id: Id<'timelines'>) => {
    await updateTimeline({
      id,
      title: 'Updated Timeline Title',
      description: 'Updated description',
    })
  }

  const handleDeleteTimeline = async (id: Id<'timelines'>) => {
    await deleteTimeline({ id })
  }





  const handleAddEvent = async (timelineId: Id<'timelines'>) => {
    // Implementation for adding an event to a timeline
  }
  return (
    <div className="flex w-full min-h-screen flex-col items-center justify-start p-4">
      <div className="mb-4 w-full max-w-2xl">
        <h2 className="text-2xl font-bold mb-2">Timelines</h2>
        <section className="w-full max-w-2xl mb-6 p-4 border rounded-lg shadow-md bg-white">
          <h2 className="text-2xl font-bold mb-2">Add New Timeline</h2>
          <div className="mb-4">
            <input
              type="text"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded mb-2"
            />
            <textarea
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
            />
          </div>
          <button
            onClick={handleAddTimeline}
            className="px-4 py-2 bg-blue-500 text-white rounded"
          >
            Add Timeline
          </button>
        </section>
        <ul>
          {timelines?.map((timeline) => (
            <>
              <li key={timeline._id.toString()} className="mb-2 p-2 border border-gray-300 rounded">
                <h3 className="text-xl font-semibold">{timeline.title}</h3>
                <p>{timeline.description}</p>
                <span className="text-sm text-gray-500">Created At: {new Date(timeline.createdAt).toLocaleString()}</span>

                <button
                  className="mr-2 text-blue-500 cursor-pointer"
                  onClick={() => handleUpdateTimeline(timeline._id)}
                >
                  Update
                </button>
                <button
                  className="text-red-500 cursor-pointer"
                  onClick={() => handleDeleteTimeline(timeline._id)}
                >
                  Delete
                </button>
                <button className="ml-2 text-green-500 cursor-pointer" onClick={() => navigate({ to: `/demo/timelines/timelines/${timeline._id.toString()}` })}>
                  View Details
                </button>
              </li>
            </>
          ))}
        </ul>
      </div>



    </div>
  )
}
