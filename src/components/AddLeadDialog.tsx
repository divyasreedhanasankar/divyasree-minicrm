import { useState } from 'react';
import { z } from 'zod';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useLeads } from '@/hooks/useLeads';
import { LeadStatus } from '@/types/lead';
import { Plus, Loader2, UserPlus, Sparkles } from 'lucide-react';

const leadSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(100, 'Name must be less than 100 characters'),
  email: z.string().trim().email('Invalid email address').max(255, 'Email must be less than 255 characters'),
  source: z.string().trim().min(1, 'Source is required').max(50, 'Source must be less than 50 characters'),
  notes: z.string().max(1000, 'Notes must be less than 1000 characters').optional(),
});

const sourceOptions = [
  { value: 'website', label: 'Website', emoji: '🌐' },
  { value: 'referral', label: 'Referral', emoji: '👥' },
  { value: 'social', label: 'Social Media', emoji: '📱' },
  { value: 'advertisement', label: 'Advertisement', emoji: '📢' },
  { value: 'cold-call', label: 'Cold Call', emoji: '📞' },
  { value: 'event', label: 'Event', emoji: '🎪' },
  { value: 'other', label: 'Other', emoji: '📋' },
];

export const AddLeadDialog = () => {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [source, setSource] = useState('website');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { createLead } = useLeads();

  const resetForm = () => {
    setName('');
    setEmail('');
    setSource('website');
    setNotes('');
    setErrors({});
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const result = leadSchema.safeParse({ name, email, source, notes });
    
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as string;
        fieldErrors[field] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }

    createLead.mutate(
      {
        name: result.data.name,
        email: result.data.email,
        source: result.data.source,
        status: 'new' as LeadStatus,
        notes: result.data.notes || undefined,
      },
      {
        onSuccess: () => {
          setOpen(false);
          resetForm();
        },
      }
    );
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => {
      setOpen(isOpen);
      if (!isOpen) resetForm();
    }}>
      <DialogTrigger asChild>
        <Button className="gap-2 h-11 px-5 font-medium shadow-md hover:shadow-lg transition-all duration-200">
          <Plus className="w-4 h-4" />
          Add Lead
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[480px] border-0 shadow-xl">
        <form onSubmit={handleSubmit}>
          <DialogHeader className="pb-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-primary flex items-center justify-center mb-4 shadow-glow">
              <UserPlus className="w-7 h-7 text-primary-foreground" />
            </div>
            <DialogTitle className="text-xl font-display">Add New Lead</DialogTitle>
            <DialogDescription>
              Add a new lead to your CRM pipeline. Fill in the details below.
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-5 py-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm font-medium">Full Name *</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className={`h-11 input-focus ${errors.name ? 'border-destructive' : ''}`}
              />
              {errors.name && <p className="text-sm text-destructive animate-fade-in">{errors.name}</p>}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">Email Address *</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="john@example.com"
                className={`h-11 input-focus ${errors.email ? 'border-destructive' : ''}`}
              />
              {errors.email && <p className="text-sm text-destructive animate-fade-in">{errors.email}</p>}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="source" className="text-sm font-medium">Lead Source *</Label>
              <Select value={source} onValueChange={setSource}>
                <SelectTrigger className={`h-11 ${errors.source ? 'border-destructive' : ''}`}>
                  <SelectValue placeholder="Select source" />
                </SelectTrigger>
                <SelectContent>
                  {sourceOptions.map((s) => (
                    <SelectItem key={s.value} value={s.value} className="cursor-pointer">
                      <span className="flex items-center gap-2">
                        <span>{s.emoji}</span>
                        <span>{s.label}</span>
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.source && <p className="text-sm text-destructive animate-fade-in">{errors.source}</p>}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="notes" className="text-sm font-medium">
                Notes <span className="text-muted-foreground font-normal">(optional)</span>
              </Label>
              <Textarea
                id="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Initial contact notes, meeting details..."
                className={`min-h-[100px] resize-none input-focus ${errors.notes ? 'border-destructive' : ''}`}
              />
              {errors.notes && <p className="text-sm text-destructive animate-fade-in">{errors.notes}</p>}
            </div>
          </div>

          <DialogFooter className="gap-3 sm:gap-3">
            <Button type="button" variant="outline" onClick={() => setOpen(false)} className="h-11 font-medium">
              Cancel
            </Button>
            <Button type="submit" disabled={createLead.isPending} className="h-11 font-medium gap-2 shadow-md">
              {createLead.isPending ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4" />
              )}
              Add Lead
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};