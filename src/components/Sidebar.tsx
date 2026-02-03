import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { 
  LayoutDashboard, 
  Users, 
  LogOut,
  Loader2,
  TrendingUp,
  Settings,
  HelpCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarProps {
  className?: string;
}

export const Sidebar = ({ className }: SidebarProps) => {
  const { user, signOut, isLoading } = useAuth();

  return (
    <aside className={cn(
      'fixed left-0 top-0 h-screen w-72 bg-sidebar flex flex-col border-r border-sidebar-border',
      className
    )}>
      {/* Logo */}
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow">
            <Users className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-display font-bold text-lg text-sidebar-foreground tracking-tight">LeadFlow</h1>
            <p className="text-xs text-sidebar-foreground/50">CRM Dashboard</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto custom-scrollbar">
        <p className="text-xs font-medium text-sidebar-foreground/40 uppercase tracking-wider px-3 mb-3">
          Main Menu
        </p>
        
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-sidebar-foreground bg-sidebar-accent text-sidebar-accent-foreground sidebar-link-active h-11"
        >
          <LayoutDashboard className="w-5 h-5" />
          <span className="font-medium">Dashboard</span>
        </Button>

        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground h-11 transition-all duration-200"
        >
          <TrendingUp className="w-5 h-5" />
          <span>Analytics</span>
          <span className="ml-auto text-[10px] font-medium bg-accent/20 text-accent px-2 py-0.5 rounded-full">
            Soon
          </span>
        </Button>

        <p className="text-xs font-medium text-sidebar-foreground/40 uppercase tracking-wider px-3 mb-3 mt-6">
          Settings
        </p>

        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground h-11 transition-all duration-200"
        >
          <Settings className="w-5 h-5" />
          <span>Preferences</span>
        </Button>

        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground h-11 transition-all duration-200"
        >
          <HelpCircle className="w-5 h-5" />
          <span>Help & Support</span>
        </Button>
      </nav>

      {/* User section */}
      <div className="p-4 border-t border-sidebar-border bg-sidebar-accent/30">
        <div className="flex items-center gap-3 mb-4 px-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center shadow-sm">
            <span className="text-sm font-semibold text-primary-foreground">
              {user?.email?.[0].toUpperCase()}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-sidebar-foreground truncate">
              {user?.email}
            </p>
            <p className="text-xs text-sidebar-foreground/50 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-status-converted animate-pulse" />
              Admin
            </p>
          </div>
        </div>
        <Button
          variant="ghost"
          onClick={signOut}
          disabled={isLoading}
          className="w-full justify-start gap-3 text-sidebar-foreground/60 hover:bg-destructive/10 hover:text-destructive h-10 transition-all duration-200"
        >
          {isLoading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <LogOut className="w-4 h-4" />
          )}
          Sign Out
        </Button>
      </div>
    </aside>
  );
};