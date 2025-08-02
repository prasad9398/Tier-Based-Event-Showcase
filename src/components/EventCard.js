import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
dayjs.extend(relativeTime);

const tierColors = {
  free: 'bg-green-100 text-green-800',
  silver: 'bg-gray-100 text-gray-800',
  gold: 'bg-yellow-100 text-yellow-800',
  platinum: 'bg-purple-100 text-purple-800',
};

export default function EventCard({ event, accessible }) {
  const formattedDate = dayjs(event.event_date).format('MMMM D, YYYY • h:mm A');
  const relative = dayjs(event.event_date).fromNow();

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transition transform hover:scale-105">
      <img
        src={event.image_url}
        alt={event.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-900">{event.title}</h3>
          <span
            className={`text-xs font-semibold px-2 py-1 rounded-full ${tierColors[event.tier]}`}
          >
            {event.tier}
          </span>
        </div>
        <p className="text-gray-600 text-sm mb-3">{event.description}</p>
        <p className="text-gray-500 text-xs mb-1">{formattedDate}</p>
        <p className="text-gray-400 text-xs">{relative}</p>

        {!accessible && (
          <div className="mt-3 p-2 bg-red-50 border border-red-200 rounded">
            <p className="text-red-700 text-xs font-medium">
             Upgrade to {event.tier} to access this event
            </p>
          </div>
        )}
      </div>
    </div>
  );
}