import { useState, useEffect } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { api } from '../../../../convex/_generated/api'
import { Id } from '../../../../convex/_generated/dataModel'
import { useQuery, useMutation } from 'convex/react'
import DateTimePicker from 'react-datetime-picker';
import 'react-datetime-picker/dist/DateTimePicker.css';
import 'react-calendar/dist/Calendar.css';
import 'react-clock/dist/Clock.css';

export const Route = createFileRoute('/demo/timeline/timeline/$timelineId')({
  component: RouteComponent,
})

function RouteComponent() {
  const { timelineId } = Route.useParams()

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [eventDate, setEventDate] = useState<Date | null>(new Date())

  const timeline = useQuery(api.timelines.getTimeline, { id: timelineId as Id<'timelines'> })
  const timelineEvents = useQuery(api.timelines.listTimelineEvents, { timelineId: timelineId as Id<'timelines'> })
  const addTimelineEvent = useMutation(api.timelines.addTimelineEvent)

  const handleAddEvent = async () => {
    if (!timelineId) return
    await addTimelineEvent({
      timelineId: timelineId as Id<'timelines'>,
      title: title,
      description: description,
      eventDate: eventDate ? eventDate.toISOString() : new Date().toISOString(),
    })
    setTitle('')
    setDescription('')
    setEventDate(new Date())
  }

  return (
    <div className="flex w-full min-h-screen flex-col items-center justify-start p-4">
      <div className="mb-4 w-full max-w-3xl">
        <h2 className="text-2xl font-bold mb-2">Timeline Details</h2>
        {timeline ? (
          <div className="p-4 border rounded-lg shadow-md bg-white">
            <h3 className="text-xl font-semibold mb-2">{timeline.title}</h3>
            <p className="text-gray-700">{timeline.description}</p>
            <p className="text-sm text-gray-500 mt-2">
              Created At: {timeline.createdAt}
            </p>
          </div>
        ) : (
          <p>Loading timeline...</p>
        )}
      </div>
      {/* events and other timeline details can be added here */}
      <section className="w-full max-w-2xl mt-6">
        <h2 className="text-2xl font-bold mb-4">Events</h2>
        {/* Events list and add event functionality can be implemented here */}
        <div className="mb-4">
          {/* Add Event Form can be placed here */}
          <input
            type="text"
            placeholder="Event Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border p-2 mr-2 rounded w-1/3"
          />
          <input
            type="text"
            placeholder="Event Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="border p-2 mr-2 rounded w-1/2"
          />
          <DateTimePicker
            onChange={setEventDate}
            value={eventDate}
            className="border p-2 mr-2 rounded"
          />
          <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            onClick={handleAddEvent}
          >Add Event</button>

        </div>
        {timelineEvents ? (
          <ol className="relative border-s border-default">
            {timelineEvents.map((event) => (
              <>
                <li className="mb-10 ms-6">
                  <span className="absolute flex items-center justify-center w-6 h-6 bg-brand-softer rounded-full -start-3 ring-8 ring-buffer">
                    <svg className="w-3 h-3 text-fg-brand-strong" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 10h16m-8-3V4M7 7V4m10 3V4M5 20h14a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Zm3-7h.01v.01H8V13Zm4 0h.01v.01H12V13Zm4 0h.01v.01H16V13Zm-8 4h.01v.01H8V17Zm4 0h.01v.01H12V17Zm4 0h.01v.01H16V17Z" /></svg>
                  </span>
                  <time className="bg-neutral-secondary-medium border border-default-medium text-heading text-xs font-medium px-1.5 py-0.5 rounded">{new Date(event.eventDate).toLocaleString()}</time>
                  <h3 className="flex items-center mb-1 text-lg font-semibold text-heading my-2">{event.title} <span className="ms-2 bg-brand-softer border border-brand-subtle text-fg-brand-strong text-xs font-medium px-1.5 py-0.5 rounded">Latest</span></h3>
                  <p className="mb-4 text-body">{event.description}</p>
                </li>

              </>
            ))}
          </ol>
        ) : (
          <p>Loading events...</p>
        )}
      </section>

    </div>
  )
}
