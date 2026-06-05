import { ReactNode } from 'react';

interface Props {
  title: string;
  icon?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}

const DashboardCard = ({ title, icon, actions, children, className = '', bodyClassName = '' }: Props) => {
  return (
    <div className={`backdrop-blur-md bg-ocean-800/60 border border-ocean-700/50 rounded-xl flex flex-col overflow-hidden shadow-lg transition-all duration-300 hover:border-ocean-700 ${className}`}>
      <div className="flex items-center justify-between px-4 py-3 border-b border-ocean-700/40 shrink-0">
        <div className="flex items-center gap-2 text-sm font-semibold text-white">
          {icon && <span className="text-neon-cyan">{icon}</span>}
          <span>{title}</span>
        </div>
        {actions && <div className="flex items-center gap-1.5">{actions}</div>}
      </div>
      <div className={`flex-1 overflow-hidden flex flex-col ${bodyClassName}`}>{children}</div>
    </div>
  );
};

export default DashboardCard;
