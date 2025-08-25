import { Calendar, User, ToggleLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { JobAssignment } from '@/types/candidate';

interface JobAssignmentCardProps {
  job: JobAssignment;
}

const JobAssignmentCard = ({ job }: JobAssignmentCardProps) => {
  return (
    <div className="flex items-center justify-between p-4 bg-crm-bg-light rounded-lg border border-gray-200">
      <div className="flex items-center space-x-4">
        <div className="w-10 h-10 bg-orange-400 rounded-full flex items-center justify-center">
          <span className="text-white font-semibold text-sm">M</span>
        </div>
        
        <div>
          <h4 className="font-medium text-crm-text-primary">{job.title}</h4>
          <p className="text-sm text-crm-text-secondary">{job.company}</p>
        </div>
      </div>
      
      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-2 text-sm text-crm-text-secondary">
          <User className="w-4 h-4" />
          <span>William Sample</span>
        </div>
        
        <div className="flex items-center space-x-2 text-sm text-crm-text-secondary">
          <Calendar className="w-4 h-4" />
          <span>{job.assignedDate}</span>
        </div>
        
        <Badge 
          variant="secondary" 
          className="bg-blue-50 text-blue-700 border-blue-200 capitalize"
        >
          {job.status}
        </Badge>
        
        <Button variant="outline" size="sm">
          View Files
        </Button>
        
        <ToggleLeft className="w-6 h-6 text-crm-blue cursor-pointer" />
      </div>
    </div>
  );
};

export default JobAssignmentCard;