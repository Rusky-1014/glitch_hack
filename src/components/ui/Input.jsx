import React from 'react'

const Input = ({
  label,
  error,
  type = 'text',
  placeholder,
  value,
  onChange,
  id,
  name,
  required = false,
  className = '',
  ...props
}) => {
  const inputId = id || name

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-semibold text-text-primary mb-2"
        >
          {label}
          {required && <span className="text-risk-danger ml-1">*</span>}
        </label>
      )}
      <input
        id={inputId}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        className={`w-full px-4 py-3 rounded-lg border-2 ${
          error ? 'border-risk-danger' : 'border-gray-200'
        } focus:border-primary-500 focus:outline-none transition-colors bg-white text-text-primary placeholder:text-text-muted ${className}`}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-risk-danger">{error}</p>
      )}
    </div>
  )
}

export default Input
