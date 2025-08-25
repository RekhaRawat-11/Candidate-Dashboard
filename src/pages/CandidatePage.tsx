import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import CandidateProfile from '@/components/CandidateProfile';
import TabNavigation from '@/components/TabNavigation';
import NotesActivity from '@/components/NotesActivity';
import { mockCandidate, mockJobAssignments, mockNotes } from '@/data/mockData';
import { Candidate } from '@/types/candidate';

const CandidatePage = () => {
  const [candidate, setCandidate] = useState<Candidate>(mockCandidate);

  const handleUpdateCandidate = (updatedCandidate: Candidate) => {
    setCandidate(updatedCandidate);
    // Here you would typically make an API call to update the candidate
    console.log('Candidate updated:', updatedCandidate);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar />
      
      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Candidate Details */}
        <div className="flex-1 overflow-y-auto">
          <div className="flex flex-col">
            {/* Breadcrumb */}
            <div className="bg-white px-6 py-3 border-b border-gray-200">
              <div className="flex items-center space-x-2 text-sm text-crm-text-secondary">
                <span className="text-crm-blue cursor-pointer hover:underline">Candidates</span>
                <span>›</span>
                <span>Robert Hardy</span>
                <span>›</span>
                <span className="text-crm-text-primary">ID - {candidate.id}</span>
              </div>
            </div>
            
            {/* Profile Section */}
            <CandidateProfile 
              candidate={candidate} 
              onUpdateCandidate={handleUpdateCandidate}
            />
            
            {/* Tabs Section */}
            <TabNavigation jobAssignments={mockJobAssignments} />
          </div>
        </div>
        
        {/* Notes & Activity Sidebar */}
        <NotesActivity notes={mockNotes} />
      </div>
    </div>
  );
};

export default CandidatePage;