export default function Container({ children, className, ...props }) {
  return <section className={className ? `inner ${className}` : 'inner'} {...props}>{children}</section>;
}
