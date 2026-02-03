import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useLeads } from '@/hooks/useLeads';
import { Sidebar } from '@/components/Sidebar';
import { StatsCard } from '@/components/StatsCard';
import { LeadTable } from '@/components/LeadTable';
import { AddLeadDialog } from '@/components/AddLeadDialog';
import { 
  Users, 
  UserCheck, 
  Phone, 
  TrendingUp, 
  Loader2,
  Sparkles,
  ArrowUpRight
} from 'lucide-react';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, isAdmin, isLoading: authLoading } = useAuth();
  const { leads, isLoading: leadsLoading } = useLeads();

  useEffect(() => {
    if (!authLoading && (!user || !isAdmin)) {
      navigate('/auth');
    }
  }, [user, isAdmin, authLoading, navigate]);

  if (authLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background gap-4">
        <div className="w-16 h-16 rounded-2xl bg-gradient-primary flex items-center justify-center animate-pulse">
          <Users className="w-8 h-8 text-primary-foreground" />
        </div>
        <Loader2 className="w-6 h-6 animate-spin text-primary" />
      </div>
    );
  }

  if (!user || !isAdmin) {
    return null;
  }

  const totalLeads = leads.length;
  const newLeads = leads.filter((l) => l.status === 'new').length;
  const contactedLeads = leads.filter((l) => l.status === 'contacted').length;
  const convertedLeads = leads.filter((l) => l.status === 'converted').length;
  const conversionRate = totalLeads > 0 ? Math.round((convertedLeads / totalLeads) * 100) : 0;

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      
      <main className="ml-72 p-8 lg:p-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10 animate-fade-in">
          <div>
            <div className="flex items-center gap-2 text-primary mb-2">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">Welcome back</span>
            </div>
            <h1 className="text-3xl lg:text-4xl font-display font-bold text-foreground tracking-tight">
              Dashboard
            </h1>
            <p className="text-muted-foreground mt-2 text-lg">
              Track your leads and monitor conversions
            </p>
          </div>
          <AddLeadDialog />
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
          <div className="animate-fade-in" style={{ animationDelay: '0ms' }}>
            <StatsCard
              title="Total Leads"
              value={totalLeads}
              icon={Users}
              iconClassName="bg-primary/10 text-primary"
            />
          </div>
          <div className="animate-fade-in" style={{ animationDelay: '100ms' }}>
            <StatsCard
              title="New Leads"
              value={newLeads}
              icon={TrendingUp}
              iconClassName="bg-status-new/10 text-status-new"
            />
          </div>
          <div className="animate-fade-in" style={{ animationDelay: '200ms' }}>
            <StatsCard
              title="Contacted"
              value={contactedLeads}
              icon={Phone}
              iconClassName="bg-status-contacted/10 text-status-contacted"
            />
          </div>
          <div className="animate-fade-in" style={{ animationDelay: '300ms' }}>
            <StatsCard
              title="Converted"
              value={convertedLeads}
              icon={UserCheck}
              iconClassName="bg-status-converted/10 text-status-converted"
            />
          </div>
        </div>

        {/* Conversion Rate Banner */}
        <div 
          className="relative overflow-hidden bg-gradient-primary rounded-3xl p-8 mb-10 text-primary-foreground animate-fade-in shadow-xl"
          style={{ animationDelay: '400ms' }}
        >
          {/* Background pattern */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djZoNnYtNmgtNnptMCAwdi02aC02djZoNnptLTYgMGgtNnY2aDZ2LTZ6bTAgMGgtNnYtNmg2djZ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-50" />
          
          <div className="relative flex items-center justify-between">
            <div>
              <p className="text-sm font-medium opacity-90 mb-1 flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                Conversion Rate
              </p>
              <div className="flex items-baseline gap-3">
                <p className="text-5xl lg:text-6xl font-display font-bold tracking-tight">{conversionRate}%</p>
                {conversionRate > 0 && (
                  <span className="flex items-center gap-1 text-sm bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm">
                    <ArrowUpRight className="w-4 h-4" />
                    Growing
                  </span>
                )}
              </div>
              <p className="text-sm opacity-80 mt-2">
                {convertedLeads} of {totalLeads} leads converted
              </p>
            </div>
            <div className="hidden lg:flex w-28 h-28 rounded-3xl bg-white/10 backdrop-blur-sm items-center justify-center">
              <TrendingUp className="w-14 h-14" />
            </div>
          </div>

          {/* Decorative elements */}
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
          <div className="absolute top-0 right-1/4 w-20 h-20 bg-white/5 rounded-full blur-xl" />
        </div>

        {/* Leads Table */}
        <div className="animate-fade-in" style={{ animationDelay: '500ms' }}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-display font-semibold text-foreground">All Leads</h2>
              <p className="text-muted-foreground text-sm mt-1">Manage and track your sales pipeline</p>
            </div>
          </div>
          <LeadTable leads={leads} isLoading={leadsLoading} />
        </div>
      </main>
    </div>
  );
};

export default Dashboard;