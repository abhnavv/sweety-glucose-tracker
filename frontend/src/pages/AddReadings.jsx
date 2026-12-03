
import { useNavigate, Link } from 'react-router-dom'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { toast } from 'react-toastify'

import {
  CalendarDays,
  Clock,
  Droplet,
  ArrowLeft,
  Save,
} from 'lucide-react'
import { addReadingAPI } from '../services/allApi'

function AddReadings() {
  const navigate = useNavigate()

  const today = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
  }).format(new Date())

  const timeSlots = [
    'Morning fasting',
    'After breakfast',
    'After lunch',
    'After dinner',
  ]

  const validationSchema = Yup.object({
    reading_date: Yup.string()
      .required('Please select a reading date.')
      .test(
        'not-future',
        'Future dates are not allowed.',
        (value) => !value || value <= today
      ),

    time_slot: Yup.string()
      .oneOf(timeSlots, 'Please select a valid time slot.')
      .required('Please select a time slot.'),

    glucose_value: Yup.number()
      .typeError('Please enter a valid glucose value.')
      .integer('Glucose value must be a whole number.')
      .min(40, 'Minimum glucose value is 40 mg/dL.')
      .max(600, 'Maximum glucose value is 600 mg/dL.')
      .required('Please enter your glucose value.'),
  })

  const formik = useFormik({
    initialValues: {
      reading_date: '',
      time_slot: '',
      glucose_value: '',
    },

    validationSchema,

    onSubmit: async(values, { setSubmitting,resetForm }) => {
      try {
        const response = await addReadingAPI({
          reading_date:values.reading_date,
          time_slot:values.time_slot,
          glucose_value:Number(values.glucose_value)
        })
        if(response.status === 201){
          toast.success('Glucose reading added successfully!')
          resetForm()
          navigate('/dashboard')
        }
      } catch (error) {
        console.error('Add Reading Error:', error.response?.data || error)
  
        const message =
        error.response?.data?.message ||
        error.userMessage ||
        'Failed to add glucose reading'
  
        toast.error(message)
      }finally{
        setSubmitting(false)
      }
    },
  })

  const getError = (field) =>
    formik.touched[field] && formik.errors[field]

  return (
    <div className="mx-auto max-w-3xl space-y-6">

      {/* Page Header */}
      <div>
        <Link
          to="/dashboard"
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-green-600"
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </Link>

        <h1 className="text-3xl font-bold text-gray-800">
          Add Glucose Reading
        </h1>

        <p className="mt-2 text-gray-500">
          Record your glucose level and keep track of your readings.
        </p>
      </div>

      {/* Form Card */}
      <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">

        <div className="mb-7 flex items-center gap-3 border-b border-gray-100 pb-5">
          <div className="rounded-lg bg-green-100 p-3 text-green-600">
            <Droplet size={24} />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              Reading Details
            </h2>

            <p className="text-sm text-gray-500">
              Enter your glucose measurement below.
            </p>
          </div>
        </div>

        <form onSubmit={formik.handleSubmit} className="space-y-6">

          {/* Reading Date */}
          <div>
            <label
              htmlFor="reading_date"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Reading Date
            </label>

            <div className="relative">
              <CalendarDays
                size={19}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="date"
                id="reading_date"
                name="reading_date"
                max={today}
                value={formik.values.reading_date}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-gray-700 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
              />
            </div>

            {getError('reading_date') && (
              <p className="mt-1 text-sm text-red-500">
                {formik.errors.reading_date}
              </p>
            )}
          </div>

          {/* Time Slot */}
          <div>
            <label
              htmlFor="time_slot"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Time Slot
            </label>

            <div className="relative">
              <Clock
                size={19}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <select
                id="time_slot"
                name="time_slot"
                value={formik.values.time_slot}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="w-full appearance-none rounded-lg border border-gray-300 bg-white py-3 pl-10 pr-4 text-gray-700 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
              >
                <option value="">Select a time slot</option>

                {timeSlots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>

            {getError('time_slot') && (
              <p className="mt-1 text-sm text-red-500">
                {formik.errors.time_slot}
              </p>
            )}
          </div>

          {/* Glucose Value */}
          <div>
            <label
              htmlFor="glucose_value"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Glucose Value
            </label>

            <div className="relative">
              <Droplet
                size={19}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="number"
                id="glucose_value"
                name="glucose_value"
                min="40"
                max="600"
                step="1"
                placeholder="Enter glucose value"
                value={formik.values.glucose_value}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-20 text-gray-700 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
              />

              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-400">
                mg/dL
              </span>
            </div>

            <p className="mt-2 text-xs text-gray-400">
              Enter a whole number between 40 and 600 mg/dL.
            </p>

            {getError('glucose_value') && (
              <p className="mt-1 text-sm text-red-500">
                {formik.errors.glucose_value}
              </p>
            )}
          </div>

          {/* Buttons */}
          <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:justify-end">

            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="rounded-lg border border-gray-300 px-6 py-3 font-medium text-gray-600 hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={formik.isSubmitting}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 px-6 py-3 font-medium text-white hover:bg-green-700 disabled:opacity-60"
            >
              <Save size={19} />
              {formik.isSubmitting ? 'Saving...' : 'Save Reading'}
            </button>

          </div>

        </form>
      </div>

      {/* Information */}
      <div className="rounded-lg border border-blue-100 bg-blue-50 p-4">
        <p className="text-sm text-blue-700">
          <strong>Reminder:</strong> You can record up to four readings
          per day, one for each time slot.
        </p>
      </div>

    </div>
  )
}

export default AddReadings
