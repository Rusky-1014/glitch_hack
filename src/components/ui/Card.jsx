import React from 'react'

const Card = ({
  children,
  variant = 'default',
  hover = false,
  padding = 'default',
  className = '',
  ...props
}) => {
  const baseClasses = 'bg-background-card rounded-xl'

  const variants = {
    default: 'shadow-soft',
    elevated: 'shadow-soft-md',
    bordered: 'border-2 border-gray-200',
  }

  const paddings = {
    none: '',
    sm: 'p-4',
    default: 'p-6',
    lg: 'p-8',
  }

  const hoverClass = hover ? 'hover:shadow-soft-md transition-shadow duration-200' : ''

  return (
    <div
      className={`${baseClasses} ${variants[variant]} ${paddings[padding]} ${hoverClass} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card
