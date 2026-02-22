import { Lead, supabase } from '../lib/supabase';
import { Mail, Calendar, Tag, Trash2 } from 'lucide-react';

interface LeadCardProps {
  lead: Lead;
  onClick: () => void;
  onUpdate: () => void;
}

export function LeadCard({ lead, onClick, onUpdate }: LeadCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new':
        return 'bg-blue-100 text-blue-800';
      case 'contacted':
        return 'bg-amber-100 text-amber-800';
      case 'converted':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleStatusChange = async (e: React.MouseEvent, newStatus: string) => {
    e.stopPropagation();
    try {
      const { error } = await supabase
        .from('leads')
        .update({ status: newStatus })
        .eq('id', lead.id);

      if (error) throw error;
      onUpdate();
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm('Are you sure you want to delete this lead?')) return;

    try {
      const { error } = await supabase.from('leads').delete().eq('id', lead.id);

      if (error) throw error;
      onUpdate();
    } catch (error) {
      console.error('Error deleting lead:', error);
    }
  };

  return (
    <div
      onClick={onClick}
      className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition cursor-pointer"
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 mb-1">{lead.name}</h3>
          <div className="flex items-center text-sm text-gray-600 mb-2">
            <Mail className="w-4 h-4 mr-1" />
            {lead.email}
          </div>
        </div>
        <button
          onClick={handleDelete}
          className="text-gray-400 hover:text-red-600 transition"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {lead.source && (
        <div className="flex items-center text-sm text-gray-600 mb-3">
          <Tag className="w-4 h-4 mr-1" />
          {lead.source}
        </div>
      )}

      <div className="flex items-center justify-between">
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(lead.status)}`}>
          {lead.status.charAt(0).toUpperCase() + lead.status.slice(1)}
        </span>
        <div className="flex items-center text-xs text-gray-500">
          <Calendar className="w-3 h-3 mr-1" />
          {new Date(lead.created_at).toLocaleDateString()}
        </div>
      </div>

      <div className="mt-3 flex gap-2">
        {lead.status !== 'contacted' && (
          <button
            onClick={(e) => handleStatusChange(e, 'contacted')}
            className="flex-1 text-xs px-3 py-1 bg-amber-50 text-amber-700 rounded hover:bg-amber-100 transition"
          >
            Mark Contacted
          </button>
        )}
        {lead.status !== 'converted' && (
          <button
            onClick={(e) => handleStatusChange(e, 'converted')}
            className="flex-1 text-xs px-3 py-1 bg-green-50 text-green-700 rounded hover:bg-green-100 transition"
          >
            Mark Converted
          </button>
        )}
      </div>
    </div>
  );
}
