
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { Activity, Mail, Lock, Eye, EyeOff } from 'lucide-react'
import { loginAPI } from '../services/allApi'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

function Login() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)

  // Form validation
  const validationSchema = Yup.object({
    email: Yup.string()
      .email('Enter a valid email address')
      .required('Email is required'),

    password: Yup.string()
      .min(6, 'Password must be at least 6 characters')
      .required('Password is required')
  })

  // Formik configuration
  const formik = useFormik({
    initialValues: {
      email: '',
      password: ''
    },
    validationSchema,
    onSubmit: async(values,{setSubmitting,resetForm}) => {
      console.log('Login details:', values)
      try {
        const response = await loginAPI(values)
        if(response.status === 200){
          
          localStorage.setItem("user",JSON.stringify(response.data.data.user))
          localStorage.setItem('token',response.data.data.token)
          toast.success(response.data.message || 'Login Successfull!')
          resetForm()
          setTimeout(() => {
            navigate('/dashboard')
          }, 2000);
        }
      } catch (error) {
        toast.error(error.userMessage || error.response?.data?.message || 'Login Failed')
      }finally{
        setSubmitting(false)
      }
    }
  })

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-8">

      <div className="w-full max-w-md bg-white rounded-xl border border-gray-200 shadow-sm p-8">

        {/* Logo */}
        <div className="flex justify-center items-center gap-2 mb-6">
          <div className="bg-green-100 p-2 rounded-lg">
            <Activity size={28} className="text-green-600" />
          </div>

          <h1 className="text-2xl font-bold text-gray-800">
            Sweety
          </h1>
        </div>

        {/* Heading */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-semibold text-gray-800">
            Welcome Back!
          </h2>

          <p className="text-sm text-gray-500 mt-2">
            Sign in to manage your glucose readings
          </p>
        </div>

        {/* Form */}
        <form onSubmit={formik.handleSubmit} className="space-y-5">

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>

            <div className="relative">
              <Mail
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="w-full border border-gray-300 rounded-lg py-3 pl-10 pr-4 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
              />
            </div>

            {formik.touched.email && formik.errors.email && (
              <p className="text-red-500 text-xs mt-1">
                {formik.errors.email}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>

            <div className="relative">
              <Lock
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Enter your password"
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="w-full border border-gray-300 rounded-lg py-3 pl-10 pr-12 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {formik.touched.password && formik.errors.password && (
              <p className="text-red-500 text-xs mt-1">
                {formik.errors.password}
              </p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit" disabled={formik.isSubmitting}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition-colors"
          >
            {formik.isSubmitting ? 'Logging In' : 'Login'}
          </button>

        </form>

        {/* Register Link */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Don't have an account?{' '}
          <Link
            to="/register"
            className="text-green-600 font-semibold hover:text-green-700"
          >
            Create an account
          </Link>
        </p>

        {/* Footer */}
        <p className="text-center text-xs text-gray-400 mt-8">
          © 2026 Sweety. All rights reserved.
        </p>

      </div>
    </div>
  )
}

export default Login
