
import { Link } from 'react-router-dom'
import {
  Activity,
  TrendingUp,
  TrendingDown,
  Droplet,
  Plus,
  Pencil,
  Trash2,
  CalendarDays,
  ArrowRight,
} from 'lucide-react'

function Dashboard() {

  // Hardcoded monthly summary values
  const summaryCards = [
    {
      title: 'Monthly Average',
      value: '125.4',
      unit: 'mg/dL',
      description: 'Average glucose this month',
      icon: Activity,
      color: 'bg-green-100 text-green-600',
    },
    {
      title: 'Highest Reading',
      value: '180',
      unit: 'mg/dL',
      description: 'Highest value this month',
      icon: TrendingUp,
      color: 'bg-orange-100 text-orange-600',
    },
    {
      title: 'Lowest Reading',
      value: '85',
      unit: 'mg/dL',
      description: 'Lowest value this month',
      icon: TrendingDown,
      color: 'bg-blue-100 text-blue-600',
    },
    {
      title: 'Total Readings',
      value: '24',
      unit: 'readings',
      description: 'Readings recorded this month',
      icon: Droplet,
      color: 'bg-purple-100 text-purple-600',
    },
  ]

  // Hardcoded glucose reading history
  const readings = [
    { id: 1, date: '2026-12-03', slot: 'Morning fasting', value: 105 },
    { id: 2, date: '2026-12-03', slot: 'After breakfast', value: 142 },
    { id: 3, date: '2026-12-03', slot: 'After lunch', value: 128 },
    { id: 4, date: '2026-12-02', slot: 'Morning fasting', value: 98 },
    { id: 5, date: '2026-12-02', slot: 'After breakfast', value: 135 },
    { id: 6, date: '2026-12-02', slot: 'After lunch', value: 120 },
    { id: 7, date: '2026-12-02', slot: 'After dinner', value: 150 },
    { id: 8, date: '2026-12-01', slot: 'Morning fasting', value: 110 },
    { id: 9, date: '2026-12-01', slot: 'After breakfast', value: 145 },
    { id: 10, date: '2026-12-01', slot: 'After dinner', value: 130 },
  ]

  // Temporary actions for frontend demonstration
  const handleEdit = (id) => {
    console.log('Edit reading:', id)
  }

  const handleDelete = (id) => {
    console.log('Delete reading:', id)
  }

  return (
    <div className="space-y-8">

      {/* Welcome Section */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <div>
          <div className="flex items-center gap-2 text-sm font-medium text-green-600">
            <CalendarDays size={17} />
            Thursday, December 3, 2026
          </div>

          <h1 className="mt-2 text-3xl font-bold text-gray-800">
            Welcome to Sweety!
          </h1>

          <p className="mt-2 text-gray-500">
            Manage your glucose readings and monitor your monthly overview.
          </p>
        </div>

        <Link
          to="/add"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 px-5 py-3 font-medium text-white shadow-sm transition hover:bg-green-700"
        >
          <Plus size={20} />
          Add Reading
        </Link>

      </section>

      {/* Monthly Overview */}
      <section>

        <div className="mb-5">
          <h2 className="text-lg font-semibold text-gray-800">
            Current Month Overview
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Glucose statistics from December 1 to December 3, 2026
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

          {summaryCards.map((card) => {
            const Icon = card.icon

            return (
              <div
                key={card.title}
                className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md"
              >

                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-gray-500">
                    {card.title}
                  </p>

                  <div className={`rounded-lg p-3 ${card.color}`}>
                    <Icon size={22} />
                  </div>
                </div>

                <div className="mt-5 flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-gray-800">
                    {card.value}
                  </span>

                  <span className="text-sm text-gray-500">
                    {card.unit}
                  </span>
                </div>

                <p className="mt-2 text-xs text-gray-400">
                  {card.description}
                </p>

              </div>
            )
          })}

        </div>
      </section>

      {/* Complete Reading History */}
      <section className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">

        <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center">

          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              Glucose Reading History
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              View and manage your recorded glucose readings.
            </p>
          </div>

          <Link
            to="/add"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-green-700"
          >
            <Plus size={17} />
            Add Reading
          </Link>

        </div>

        {/* Table */}
        <div className="overflow-x-auto">

          <table className="w-full min-w-187.5 text-left">

            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-6 py-4 font-semibold">Sl. No</th>
                <th className="px-6 py-4 font-semibold">Date</th>
                <th className="px-6 py-4 font-semibold">Time Slot</th>
                <th className="px-6 py-4 font-semibold">Glucose Value</th>
                <th className="px-6 py-4 font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">

              {readings.map((reading, index) => (

                <tr
                  key={reading.id}
                  className="transition hover:bg-gray-50"
                >

                  <td className="px-6 py-4 text-sm text-gray-500">
                    {index + 1}
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-600">
                    {reading.date}
                  </td>

                  <td className="px-6 py-4 text-sm font-medium text-gray-700">
                    {reading.slot}
                  </td>

                  <td className="px-6 py-4">
                    <span className="font-semibold text-gray-800">
                      {reading.value}
                    </span>

                    <span className="ml-1 text-xs text-gray-400">
                      mg/dL
                    </span>
                  </td>

                  <td className="px-6 py-4">

                    <div className="flex items-center gap-2">

                      <button
                        type="button"
                        onClick={() => handleEdit(reading.id)}
                        title="Edit reading"
                        className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-50"
                      >
                        <Pencil size={18} />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(reading.id)}
                        title="Delete reading"
                        className="rounded-lg p-2 text-red-600 transition hover:bg-red-50"
                      >
                        <Trash2 size={18} />
                      </button>

                    </div>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        <div className="flex flex-col justify-between gap-2 border-t border-gray-100 px-6 py-4 sm:flex-row sm:items-center">

          <p className="text-sm text-gray-500">
            Showing {readings.length} readings
          </p>

          <Link
            to="/reports"
            className="inline-flex items-center gap-2 text-sm font-medium text-green-600 hover:text-green-700"
          >
            View Reports
            <ArrowRight size={16} />
          </Link>

        </div>

      </section>

      

    </div>
  )
}

export default Dashboard
