import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { JobAssignment } from '@/types/candidate';
import JobAssignmentCard from './JobAssignmentCard';

interface TabNavigationProps {
  jobAssignments: JobAssignment[];
}

const TabNavigation = ({ jobAssignments }: TabNavigationProps) => {
  const [activeTab, setActiveTab] = useState('all-details');

  const tabs = [
    { id: 'all-details', label: 'All Details', count: null },
    { id: 'assigned-jobs', label: 'Assigned Jobs', count: jobAssignments.length },
    { id: 'related-emails', label: 'Related Emails', count: 0 },
    { id: 'candidate-questions', label: 'Candidate Questions', count: 0 },
    { id: 'hotlists', label: 'Hotlists', count: 0 },
    { id: 'related-deals', label: 'Related Deals', count: 0 },
    { id: 'contacts-pitched', label: 'Contact(s) Pitched', count: 0 }
  ];

  return (
    <div className="bg-white">
      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8 px-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab.id
                  ? 'border-crm-blue text-crm-blue'
                  : 'border-transparent text-crm-text-secondary hover:text-crm-text-primary hover:border-gray-300'
              }`}
            >
              {tab.label}
              {tab.count !== null && (
                <span className="ml-2 bg-gray-100 text-crm-text-secondary px-2 py-0.5 rounded-full text-xs">
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="px-6 py-6">
        {activeTab === 'assigned-jobs' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium text-crm-text-primary">
                Assigned Job to William Sample
              </h3>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm">Assign To Job</Button>
                <Button variant="outline" size="sm">View All Assigned Jobs</Button>
              </div>
            </div>
            
            <div className="space-y-3">
              {jobAssignments.map((job) => (
                <JobAssignmentCard key={job.id} job={job} />
              ))}
            </div>
          </div>
        )}
        
        {activeTab !== 'assigned-jobs' && (
          <div className="text-center py-12 text-crm-text-secondary">
            <p>No {tabs.find(t => t.id === activeTab)?.label.toLowerCase()} available.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TabNavigation;