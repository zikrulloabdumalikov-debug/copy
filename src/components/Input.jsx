import React from 'react'

const Input = React.forwardRef(({
  label,
  error,
  helperText,
  type = 'text',
  placeholder = '',
  value = '',
  onChange,
  disabled = false,
  required = false,
  className = '',
  ...props
}, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-text mb-2">
          {label}
          {required && <span className="text-error ml-1">*</span>}
        </label>
      )}
      <input
        ref={ref}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={`
          w-full px-4 py-2.5 bg-primary border rounded-lg
          text-text placeholder-text-muted
          border-color-border focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-opacity-50
          transition-colors
          disabled:opacity-50 disabled:cursor-not-allowed
          ${error ? 'border-error' : ''}
          ${className}
        `}
        {...props}
      />
      {error && (
        <p className="text-error text-sm mt-1">{error}</p>
      )}
      {helperText && !error && (
        <p className="text-text-muted text-sm mt-1">{helperText}</p>
      )}
    </div>
  )
})

Input.displayName = 'Input'

const Select = React.forwardRef(({
  label,
  error,
  helperText,
  value = '',
  onChange,
  disabled = false,
  required = false,
  options = [],
  className = '',
  ...props
}, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-text mb-2">
          {label}
          {required && <span className="text-error ml-1">*</span>}
        </label>
      )}
      <select
        ref={ref}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={`
          w-full px-4 py-2.5 bg-primary border rounded-lg
          text-text
          border-color-border focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-opacity-50
          transition-colors
          disabled:opacity-50 disabled:cursor-not-allowed
          ${error ? 'border-error' : ''}
          ${className}
        `}
        {...props}
      >
        <option value="">Select {label?.toLowerCase() || 'an option'}</option>
        {options.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <p className="text-error text-sm mt-1">{error}</p>
      )}
      {helperText && !error && (
        <p className="text-text-muted text-sm mt-1">{helperText}</p>
      )}
    </div>
  )
})

Select.displayName = 'Select'

const Textarea = React.forwardRef(({
  label,
  error,
  helperText,
  placeholder = '',
  value = '',
  onChange,
  disabled = false,
  required = false,
  rows = 4,
  className = '',
  ...props
}, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-text mb-2">
          {label}
          {required && <span className="text-error ml-1">*</span>}
        </label>
      )}
      <textarea
        ref={ref}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        rows={rows}
        className={`
          w-full px-4 py-2.5 bg-primary border rounded-lg
          text-text placeholder-text-muted
          border-color-border focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-opacity-50
          transition-colors resize-vertical
          disabled:opacity-50 disabled:cursor-not-allowed
          ${error ? 'border-error' : ''}
          ${className}
        `}
        {...props}
      />
      {error && (
        <p className="text-error text-sm mt-1">{error}</p>
      )}
      {helperText && !error && (
        <p className="text-text-muted text-sm mt-1">{helperText}</p>
      )}
    </div>
  )
})

Textarea.displayName = 'Textarea'

export { Input, Select, Textarea }
export default Input
