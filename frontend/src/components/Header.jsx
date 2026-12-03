
import { Bell, Menu, Activity } from 'lucide-react'

function Header({ onMenuClick }) {
  return (
    <header className="h-16 bg-white border-b border-gray-200 px-5 md:px-8 flex items-center justify-between">

      {/* Left Section */}
      <div className="flex items-center gap-3">

        <button
          onClick={onMenuClick}
          className="lg:hidden text-gray-600"
          aria-label="Open menu"
        >
          <Menu size={23} />
        </button>

        <div className="flex items-center gap-2 lg:hidden">
          <Activity className="text-green-600" size={23} />
          <span className="font-bold text-gray-800">Sweety</span>
        </div>

        <div className="hidden lg:block">
          <h2 className="text-lg font-semibold text-gray-800">
            Glucose Monitoring
          </h2>
          <p className="text-xs text-gray-500">
            Track your health, one reading at a time
          </p>
        </div>

      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">

        <button
          className="relative p-2 rounded-full text-gray-600 hover:bg-gray-100"
          aria-label="Notifications"
        >
          <Bell size={21} />
        </button>

        <div className="w-9 h-9 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-semibold">
          U
        </div>

      </div>

    </header>
  )
}

export default Header
