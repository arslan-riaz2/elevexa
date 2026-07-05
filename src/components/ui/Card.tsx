import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glass?: boolean;
  onClick?: () => void;
  to?: string;
}

export default function Card({
  children,
  className = '',
  hover = true,
  glass = false,
  onClick,
  to,
}: CardProps) {
  const baseClasses = `${
    glass
      ? 'bg-white/80 backdrop-blur-lg border border-white/20'
      : 'bg-white'
  } rounded-2xl shadow-card ${
    hover ? 'transition-all duration-300 hover:shadow-card-hover' : ''
  } ${className}`;

  const motionProps = hover
    ? {
        whileHover: { y: -4 },
        transition: { duration: 0.3 },
      }
    : {};

  if (to) {
    return (
      <Link to={to}>
        <motion.div className={baseClasses} {...motionProps}>
          {children}
        </motion.div>
      </Link>
    );
  }

  return (
    <motion.div
      className={`${baseClasses} ${onClick ? 'cursor-pointer' : ''}`}
      onClick={onClick}
      {...motionProps}
    >
      {children}
    </motion.div>
  );
}
