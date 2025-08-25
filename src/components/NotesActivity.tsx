import { useState } from 'react';
import { Calendar, FileText, Phone, User, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Note } from '@/types/candidate';

interface NotesActivityProps {
  notes: Note[];
}

const NotesActivity = ({ notes }: NotesActivityProps) => {
  const [activeTab, setActiveTab] = useState('all');

  const tabs = [
    { id: 'all', label: 'All' },
    { id: 'notes', label: 'Notes & Calls' },
    { id: 'tasks', label: 'Tasks' },
    { id: 'meetings', label: 'Meeting' },
    { id: 'files', label: 'Files' }
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'call':
        return <Phone className="w-4 h-4 text-crm-blue" />;
      case 'meeting':
        return <Calendar className="w-4 h-4 text-crm-success" />;
      default:
        return <FileText className="w-4 h-4 text-crm-text-secondary" />;
    }
  };

  return (
    <div className="w-80 bg-white border-l border-gray-200 flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 px-3 py-2 text-xs font-medium rounded-md transition-colors ${
                activeTab === tab.id
                  ? 'bg-white text-crm-text-primary shadow-sm'
                  : 'text-crm-text-secondary hover:text-crm-text-primary'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 space-y-4">
          {notes.map((note) => (
            <Card key={note.id} className="border border-gray-200">
              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 mt-1">
                    {getActivityIcon(note.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="text-crm-blue text-sm font-medium capitalize">
                        {note.type}
                      </span>
                      <span className="text-crm-text-secondary text-sm">To Do</span>
                    </div>
                    <p className="text-sm text-crm-text-primary mb-3">
                      {note.content}
                    </p>
                    <div className="flex items-center space-x-4 text-xs text-crm-text-secondary">
                      <div className="flex items-center space-x-1">
                        <User className="w-3 h-3" />
                        <span>{note.author}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>{note.createdAt}</span>
                      </div>
                    </div>
                    
                    {/* Association */}
                    <div className="mt-3 pt-3 border-t border-gray-100">
                      <div className="flex items-center space-x-2">
                        <span className="text-crm-blue text-xs font-medium">1 Association(s)</span>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center space-x-2">
                          <User className="w-3 h-3 text-crm-text-secondary" />
                          <span className="text-xs text-crm-text-secondary">{note.author}</span>
                        </div>
                        <span className="text-xs text-crm-text-secondary">{note.createdAt}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Add Note Button */}
      <div className="p-4 border-t border-gray-200">
        <Button className="w-full bg-crm-blue hover:bg-crm-blue-dark">
          Add Note
        </Button>
      </div>
    </div>
  );
};

export default NotesActivity;