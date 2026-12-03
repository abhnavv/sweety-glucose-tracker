
import { Trash2, X, AlertTriangle } from 'lucide-react'
import formatDate from '../utils/formatDate'
import { deleteReadingAPI } from '../services/allApi'

function DeleteReadingModal({ reading, onClose, onConfirm }) {
  if (!reading) return null
  const date = reading.reading_date || reading.date
  const slot = reading.time_slot || reading.slot
  const value = reading.glucose_value ?? reading.value
  
  const handleDelete = async (id) => {
    try {
      const response = await deleteReadingAPI(id)
      if(response.status === 200){
        setReadings((previousReadings) =>
          previousReadings.filter((reading) => reading.id !== id)
        )
        setSelectedReading(null)
        toast.success('Reading deleted successfully!')
      }
    } catch (error) {
      console.error("Delete Error : ",error);
      toast.error(
        error.response?.data?.message || 'Failed to delete reading'
      )
    }
  }
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">

        {/* Header */}
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-800">
            Delete Reading
          </h2>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        </div>

        {/* Warning Icon */}
        <div className="mb-4 flex justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
            <Trash2 size={30} className="text-red-600" />
          </div>
        </div>

        {/* Confirmation Message */}
        <div className="mb-6 text-center">
          <h3 className="text-xl font-semibold text-gray-800">
            Are you sure?
          </h3>

          <p className="mt-2 text-sm leading-6 text-gray-500">
            Do you really want to delete this glucose reading?
            This action cannot be undone.
          </p>
        </div>

        {/* Reading Details */}
        <div className="mb-6 space-y-3 rounded-xl border border-gray-100 bg-gray-50 p-4">

          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Date</span>
            <span className="text-sm font-medium text-gray-800">
              {formatDate(date)}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Time Slot</span>
            <span className="text-sm font-medium text-gray-800">
              {slot}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Glucose Value</span>
            <span className="text-sm font-semibold text-gray-800">
              {value} mg/dL
            </span>
          </div>

        </div>

        {/* Warning */}
        <div className="mb-6 flex items-start gap-2 rounded-lg bg-red-50 p-3">
          <AlertTriangle
            size={18}
            className="mt-0.5 shrink-0 text-red-600"
          />

          <p className="text-xs leading-5 text-red-700">
            Deleting this record will permanently remove it from your
            reading history.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col-reverse gap-3 sm:flex-row">

          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-lg border border-gray-300 px-4 py-3 font-medium text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={() => onConfirm(reading.id)}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-3 font-medium text-white hover:bg-red-700"
          >
            <Trash2 size={18} />
            Delete Reading
          </button>

        </div>

      </div>
    </div>
  )
}

export default DeleteReadingModal
