import { useState } from 'react';
import { Edit, Mail, Phone, Star, Bookmark, MoreVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Candidate } from '@/types/candidate';
import EditCandidateModal from './EditCandidateModal';

interface CandidateProfileProps {
  candidate: Candidate;
  onUpdateCandidate: (updatedCandidate: Candidate) => void;
}

const CandidateProfile = ({ candidate, onUpdateCandidate }: CandidateProfileProps) => {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const socialIcons = [
    { name: 'twitter', icon: '𝕏', color: 'bg-black' },
    { name: 'linkedin', icon: '𝗶𝗻', color: 'bg-blue-700' },
    { name: 'github', icon: '⚡', color: 'bg-gray-800' },
    { name: 'portfolio', icon: '🌐', color: 'bg-green-600' }
  ];

  return (
    <>
      <div className="bg-white">
        {/* Header */}
        <div className="border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">Request Profile Update</Button>
              <Button variant="outline" size="sm">Previous</Button>
              <Button variant="outline" size="sm">Next</Button>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Phone className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm">
                <Mail className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm">
                <Bookmark className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Profile Header */}
        <div className="px-6 py-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-crm-success rounded-full flex items-center justify-center">
                <span className="text-white text-xl font-semibold">
                  {candidate.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <div>
                <div className="flex items-center space-x-3 mb-2">
                  <h1 className="text-2xl font-semibold text-crm-text-primary">{candidate.name}</h1>
                  <div className="flex items-center space-x-1">
                    {socialIcons.map((social) => (
                      <div key={social.name} className={`w-6 h-6 ${social.color} rounded text-white text-xs flex items-center justify-center`}>
                        {social.icon}
                      </div>
                    ))}
                  </div>
                </div>
                <p className="text-crm-text-secondary mb-1">{candidate.title}</p>
                <p className="text-crm-text-secondary">{candidate.location}</p>
                <div className="flex items-center space-x-4 mt-2 text-sm text-crm-text-secondary">
                  <span className="flex items-center">
                    <Mail className="w-4 h-4 mr-1" />
                    {candidate.email}
                  </span>
                  <span className="flex items-center">
                    <Phone className="w-4 h-4 mr-1" />
                    {candidate.phone}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="secondary" className="bg-red-50 text-red-700 border-red-200">
                {candidate.status}
              </Badge>
              <Button variant="ghost" size="sm">
                <Star className="w-4 h-4 text-gray-400" />
              </Button>
              <Button variant="ghost" size="sm">
                <Bookmark className="w-4 h-4 text-gray-400" />
              </Button>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setIsEditModalOpen(true)}
              >
                <Edit className="w-4 h-4 text-gray-400" />
              </Button>
              <Button variant="ghost" size="sm">
                <MoreVertical className="w-4 h-4 text-gray-400" />
              </Button>
            </div>
          </div>
        </div>

        {/* Details Grid */}
        <div className="px-6 pb-6">
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-medium text-crm-text-secondary mb-1">Current Organization</h3>
                <p className="text-crm-text-primary">{candidate.currentOrganization}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-crm-text-secondary mb-1">Skills</h3>
                <p className="text-crm-text-primary">{candidate.skills.join(', ')}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-crm-text-secondary mb-1">Available From</h3>
                <p className="text-crm-text-primary">{candidate.availableFrom}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-crm-text-secondary mb-1">Current Salary</h3>
                <p className="text-crm-text-primary">${candidate.currentSalary}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-crm-text-secondary mb-1">Notice Period</h3>
                <p className="text-crm-text-primary">{candidate.noticePeriod}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-crm-text-secondary mb-1">Full Address</h3>
                <p className="text-crm-text-primary">{candidate.fullAddress}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-crm-text-secondary mb-1">Resume</h3>
                <p className="text-crm-blue cursor-pointer hover:underline">{candidate.resume}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-crm-text-secondary mb-1">Total Experience</h3>
                <p className="text-crm-text-primary">{candidate.totalExperience}</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-medium text-crm-text-secondary mb-1">Summary</h3>
                <p className="text-crm-text-primary">{candidate.summary}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-crm-text-secondary mb-1">Current Employment Status</h3>
                <p className="text-crm-text-primary">{candidate.currentEmploymentStatus}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-crm-text-secondary mb-1">Date of Birth</h3>
                <p className="text-crm-text-primary">{candidate.dateOfBirth}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-crm-text-secondary mb-1">Relevant Experience</h3>
                <p className="text-crm-text-primary">{candidate.relevantExperience}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-crm-text-secondary mb-1">Salary Expectation</h3>
                <p className="text-crm-text-primary">${candidate.salaryExpectation}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-crm-text-secondary mb-1">Status</h3>
                <p className="text-crm-text-primary">Submitted to Client</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-crm-text-secondary mb-1">Salary Type</h3>
                <p className="text-crm-text-primary">{candidate.salaryType}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-crm-text-secondary mb-1">Language Skills</h3>
                <p className="text-crm-text-primary">{candidate.languageSkills}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <EditCandidateModal
        candidate={candidate}
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSave={onUpdateCandidate}
      />
    </>
  );
};

export default CandidateProfile;