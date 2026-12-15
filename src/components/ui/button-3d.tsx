import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Icon, type IconName } from './icon';
import { Tactile } from './tactile';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  icon?: IconName;
  href?: string;
};

export function Button3D({ children, variant = 'primary', icon, href, className = '', ...props }: ButtonProps) {
  const face = <span className="button-face"><span>{children}</span>{icon && <Icon name={icon} />}</span>;
  return <Tactile className={`button-wrap ${className}`}>
    {href ? <a className={`button-3d button-3d--${variant}`} href={href}>{face}</a> : <button type="button" className={`button-3d button-3d--${variant}`} {...props}>{face}</button>}
  </Tactile>;
}
