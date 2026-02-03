import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Lead } from '@/types/lead';
import { useLeads } from '@/hooks/useLeads';
import { StatusBadge } from '@/components/StatusBadge';
import { format } from 'date-fns';
import { Save, Loader2, MessageSquare, Mail, Calendar, Globe } from 'lucide-react';

interface LeadNotesDialogProps {
  lead: Lead | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const LeadNotesDialog = ({ lead, open, onOpenChange }: LeadNotesDialogProps) => {
  const [notes, setNotes] = useState('');
  const { updateLead } = useLeads();

  useEffect(() => {
    if (lead) {
      setNotes(lead.notes || '');
    }
  }, [lead]);

  const handleSave = () => {
    if (lead) {
      updateLead.mutate(
        { id: lead.id, notes },
        {
          onSuccess: () => {
            onOpenChange(false);
          },
        }
      );
    }
  };

  if (!lead) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[560px] border-0 shadow-xl">
        <DialogHeader className="pb-4">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-primary flex items-center justify-center text-primary-foreground font-bold text-xl shadow-glow flex-shrink-0">
              {lead.name.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-2">
                <DialogTitle className="text-xl font-display truncate">
                  {lead.name}
                </DialogTitle>
                <StatusBadge status={lead.status} showIcon={false} />
              </div>
              <DialogDescription className="space-y-1">
                <span className="flex items-center gap-2 text-sm">
                  <Mail className="w-3.5 h-3.5" />
                  {lead.email}
                </span>
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {/* Lead details */}
        <div className="grid grid-cols-2 gap-4 py-4 px-4 bg-muted/30 rounded-xl mb-4">
          <div className="flex items-center gap-2 text-sm">
            <Globe className="w-4 h-4 text-muted-foreground" />
            <span className="text-muted-foreground">Source:</span>
            <span className="font-medium capitalize">{lead.source}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="w-4 h-4 text-muted-foreground" />
            <span className="text-muted-foreground">Created:</span>
            <span className="font-medium">{format(new Date(lead.created_at), 'MMM d, yyyy')}</span>
          </div>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-muted-foreground" />
            <label className="text-sm font-medium text-foreground">
              Notes & Follow-ups
            </label>
          </div>
          <Textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Add notes about this lead, follow-up actions, meeting summaries..."
            className="min-h-[180px] resize-none input-focus"
          />
          <p className="text-xs text-muted-foreground">
            Keep track of all interactions and next steps for this lead.
          </p>
        </div>

        <DialogFooter className="gap-3 sm:gap-3 pt-4">
          <Button variant="outline" onClick={() => onOpenChange(false)} className="h-11 font-medium">
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={updateLead.isPending} className="h-11 font-medium gap-2 shadow-md">
            {updateLead.isPending ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            Save Notes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};