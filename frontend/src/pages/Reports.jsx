
import { useState } from 'react'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { toast } from 'react-toastify'

import {
  CalendarDays,
  Activity,
  TrendingUp,
  TrendingDown,
  Droplet,
  Search,
  FileBarChart,
} from 'lucide-react'

function Reports() {
  const [activeTab, setActiveTab] = useState('daily')
  const [dailyReadings, setDailyReadings] = useState([])

  const today = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
  }).format(new Date())

  const tabs = [
    { id: 'daily', label: 'Daily Report' },
    { id: 'month', label: 'Month-to-Date' },
    { id: 'previous', label: 'Previous Month' },
  ]

  // Hardcoded sample report data
  const sampleReports = {
    daily: {
      average: '125.4',
      highest: 142,
      lowest: 105,
      total: 3,
    },
    month: {
      average: '125.4',
      highest: 180,
      lowest: 85,
      total: 24,
    },
    previous: {
      average: '132.6',
      highest: 190,
      lowest: 92,
      total: 86,
    },
  }

  // Hardcoded individual daily readings
  const sampleDailyReadings = [
    {
      id: 1,
      date: '2026-12-03',
      slot: 'Morning fasting',
      value: 105,
    },
    {
      id: 2,
      date: '2026-12-03',
      slot: 'After breakfast',
      value: 142,
    },
    {
      id: 3,
      date: '2026-12-03',
      slot: 'After lunch',
      value: 128,
    },
  ]

  const selectedReport = sampleReports[activeTab]

  const validationSchema = Yup.object({
    reportDate: Yup.string()
      .required('Please select a date.')
      .test(
        'not-future',
        'Future dates are not allowed.',
        (value) => !value || value <= today
      ),
  })

  const formik = useFormik({
    initialValues: {
      reportDate: today,
    },
    validationSchema,
    onSubmit: (values) => {
      console.log('Selected report date:', values.reportDate)

      setDailyReadings(
        values.reportDate === '2026-12-03'
          ? sampleDailyReadings
          : []
      )

      if (values.reportDate === '2026-12-03') {
        toast.success('Daily report loaded successfully!')
      } else {
        toast.info('No sample readings available for this date.')
      }
    },
  })

  const summaryCards = [
    {
      title: 'Average Glucose',
      value: selectedReport.average,
      unit: 'mg/dL',
      icon: Activity,
      color: 'bg-green-100 text-green-600',
    },
    {
      title: 'Highest Reading',
      value: selectedReport.highest,
      unit: 'mg/dL',
      icon: TrendingUp,
      color: 'bg-orange-100 text-orange-600',
    },
    {
      title: 'Lowest Reading',
      value: selectedReport.lowest,
      unit: 'mg/dL',
      icon: TrendingDown,
      color: 'bg-blue-100 text-blue-600',
    },
    {
      title: 'Total Readings',
      value: selectedReport.total,
      unit: 'readings',
      icon: Droplet,
      color: 'bg-purple-100 text-purple-600',
    },
  ]

  const reportPeriod = {
    daily: 'Selected Date',
    month: 'December 1 – December 3, 2026',
    previous: 'November 1 – November 30, 2026',
  }

  return (
    <div className="space-y-8">

      {/* Page Header */}
      <section>
        <div className="flex items-center gap-2 text-green-600">
          <FileBarChart size={22} />
          <span className="text-sm font-medium">Glucose Analytics</span>
        </div>

        <h1 className="mt-2 text-3xl font-bold text-gray-800">
          Reports
        </h1>

        <p className="mt-2 text-gray-500">
          Analyze your glucose readings across different time periods.
        </p>
      </section>

      {/* Report Tabs */}
      <section>
        <div className="flex flex-wrap gap-2 rounded-xl border border-gray-100 bg-white p-2 shadow-sm">

          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-lg px-5 py-3 text-sm font-medium transition ${
                activeTab === tab.id
                  ? 'bg-green-600 text-white shadow-sm'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {tab.label}
            </button>
          ))}

        </div>
      </section>

      {/* Daily Date Selection */}
      {activeTab === 'daily' && (
        <section className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">

          <form
            onSubmit={formik.handleSubmit}
            className="flex flex-col gap-4 sm:flex-row sm:items-end"
          >

            <div className="flex-1">
              <label
                htmlFor="reportDate"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Select Report Date
              </label>

              <div className="relative">
                <CalendarDays
                  size={19}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="date"
                  id="reportDate"
                  name="reportDate"
                  max={today}
                  value={formik.values.reportDate}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-gray-700 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
                />
              </div>

              {formik.touched.reportDate && formik.errors.reportDate && (
                <p className="mt-1 text-sm text-red-500">
                  {formik.errors.reportDate}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 px-6 py-3 font-medium text-white hover:bg-green-700"
            >
              <Search size={18} />
              Generate Report
            </button>

          </form>
        </section>
      )}

      {/* Report Period */}
      <div>
        <h2 className="text-lg font-semibold text-gray-800">
          {tabs.find((tab) => tab.id === activeTab)?.label} Overview
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          {activeTab === 'daily'
            ? `Report for ${formik.values.reportDate}`
            : reportPeriod[activeTab]}
        </p>
      </div>

      {/* Summary Cards */}
      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

        {summaryCards.map((card) => {
          const Icon = card.icon

          const value =
            activeTab === 'daily' && dailyReadings.length === 0
              ? card.title === 'Total Readings'
                ? 0
                : '—'
              : card.value

          return (
            <div
              key={card.title}
              className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm"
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
                  {value}
                </span>

                <span className="text-sm text-gray-500">
                  {card.unit}
                </span>
              </div>

            </div>
          )
        })}

      </section>

      {/* Daily Readings Table */}
      {activeTab === 'daily' && (
        <section className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">

          <div className="border-b border-gray-100 p-5">
            <h2 className="text-lg font-semibold text-gray-800">
              Individual Glucose Readings
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              All readings recorded on the selected date.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left">

              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-6 py-4">Sl. No</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Time Slot</th>
                  <th className="px-6 py-4">Glucose Value</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">

                {dailyReadings.length > 0 ? (
                  dailyReadings.map((reading, index) => (
                    <tr key={reading.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {index + 1}
                      </td>

                      <td className="px-6 py-4 text-sm text-gray-600">
                        {reading.date}
                      </td>

                      <td className="px-6 py-4 text-sm font-medium text-gray-700">
                        {reading.slot}
                      </td>

                      <td className="px-6 py-4 text-sm font-semibold text-gray-800">
                        {reading.value} mg/dL
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="4"
                      className="px-6 py-10 text-center text-sm text-gray-500"
                    >
                      No readings available for this date.
                    </td>
                  </tr>
                )}

              </tbody>
            </table>
          </div>

          <div className="border-t border-gray-100 px-6 py-4">
            <p className="text-sm text-gray-500">
              Showing {dailyReadings.length} readings
            </p>
          </div>

        </section>
      )}

      
    </div>
  )
}

export default Reports
