import "../styles/button.css";

export default function Button({ title, Icon: Icon, href, target, className, style }) {
  const cls = `button-default${className ? ` ${className}` : ""}`;

  if (href) {
    return (
      <a
        className={cls}
        href={href}
        target={target}
        rel={target === "_blank" ? "noopener noreferrer" : undefined}
        style={style}
      >
        {Icon && <Icon/>} {title}
      </a>
    );
  }

  return (
    <button className={cls} style={style}>
      {Icon && <Icon/>} {title}
    </button>
  );
}
