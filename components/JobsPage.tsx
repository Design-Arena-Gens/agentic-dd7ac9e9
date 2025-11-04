'use client';

import { useState } from 'react';
import { Search, MapPin, Briefcase, DollarSign, Clock, Bookmark, ExternalLink, Filter, X } from 'lucide-react';

interface Job {
  id: number;
  title: string;
  company: string;
  logo: string;
  location: string;
  type: string;
  experience: string;
  salary: string;
  posted: string;
  description: string;
  saved: boolean;
  applicants: number;
}

export default function JobsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedJob, setSelectedJob] = useState<number | null>(null);
  const [filters, setFilters] = useState({
    location: '',
    type: 'all',
    experience: 'all',
    salary: 'all',
  });

  const [jobs, setJobs] = useState<Job[]>([
    {
      id: 1,
      title: 'Senior Product Manager',
      company: 'TechCorp',
      logo: '🏢',
      location: 'San Francisco, CA',
      type: 'Full-time',
      experience: '5+ years',
      salary: '$140k - $180k',
      posted: '2 days ago',
      description: 'We are looking for an experienced Product Manager to lead our core product initiatives. You will work closely with engineering, design, and business teams to define and execute product strategy.',
      saved: false,
      applicants: 45,
    },
    {
      id: 2,
      title: 'Frontend Developer',
      company: 'StartupX',
      logo: '🚀',
      location: 'Remote',
      type: 'Full-time',
      experience: '3+ years',
      salary: '$100k - $140k',
      posted: '1 week ago',
      description: 'Join our fast-growing startup as a Frontend Developer. Build beautiful, responsive web applications using React, TypeScript, and modern web technologies.',
      saved: true,
      applicants: 123,
    },
    {
      id: 3,
      title: 'UX Designer',
      company: 'DesignCo',
      logo: '🎨',
      location: 'New York, NY',
      type: 'Contract',
      experience: '2+ years',
      salary: '$80k - $100k',
      posted: '3 days ago',
      description: 'We need a talented UX Designer to help us reimagine our user experience. You will conduct user research, create wireframes, and collaborate with our product team.',
      saved: false,
      applicants: 67,
    },
    {
      id: 4,
      title: 'DevOps Engineer',
      company: 'CloudTech',
      logo: '☁️',
      location: 'Austin, TX',
      type: 'Full-time',
      experience: '4+ years',
      salary: '$120k - $160k',
      posted: '5 days ago',
      description: 'Looking for a DevOps Engineer to build and maintain our cloud infrastructure. Experience with AWS, Docker, Kubernetes, and CI/CD pipelines required.',
      saved: false,
      applicants: 89,
    },
    {
      id: 5,
      title: 'Data Scientist',
      company: 'DataMinds',
      logo: '📊',
      location: 'Boston, MA',
      type: 'Full-time',
      experience: '3+ years',
      salary: '$110k - $150k',
      posted: '1 day ago',
      description: 'Join our data science team to build machine learning models and derive insights from large datasets. Strong Python and SQL skills required.',
      saved: true,
      applicants: 201,
    },
    {
      id: 6,
      title: 'Marketing Manager',
      company: 'GrowthLabs',
      logo: '📈',
      location: 'Los Angeles, CA',
      type: 'Full-time',
      experience: '5+ years',
      salary: '$90k - $130k',
      posted: '1 week ago',
      description: 'Lead our marketing initiatives and drive customer acquisition. Experience with digital marketing, content strategy, and analytics required.',
      saved: false,
      applicants: 156,
    },
  ]);

  const handleSaveJob = (jobId: number) => {
    setJobs(jobs.map(job =>
      job.id === jobId ? { ...job, saved: !job.saved } : job
    ));
  };

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLocation = !filters.location || job.location.toLowerCase().includes(filters.location.toLowerCase());
    const matchesType = filters.type === 'all' || job.type === filters.type;
    const matchesExperience = filters.experience === 'all' || job.experience.includes(filters.experience);

    return matchesSearch && matchesLocation && matchesType && matchesExperience;
  });

  const selectedJobData = jobs.find(j => j.id === selectedJob);

  if (selectedJob && selectedJobData) {
    return (
      <div className="max-w-2xl mx-auto bg-white min-h-screen">
        {/* Job Detail Header */}
        <div className="bg-white border-b border-gray-200 px-4 py-3 sticky top-0 z-10">
          <button
            onClick={() => setSelectedJob(null)}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-3"
          >
            <X size={24} />
            <span>Back to jobs</span>
          </button>
        </div>

        <div className="p-4">
          {/* Company & Title */}
          <div className="flex items-start gap-4 mb-6">
            <div className="text-5xl">{selectedJobData.logo}</div>
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-gray-900 mb-1">{selectedJobData.title}</h1>
              <p className="text-lg text-gray-700 mb-2">{selectedJobData.company}</p>
              <div className="flex flex-wrap gap-2 text-sm text-gray-600">
                <span className="flex items-center gap-1">
                  <MapPin size={16} />
                  {selectedJobData.location}
                </span>
                <span className="flex items-center gap-1">
                  <Briefcase size={16} />
                  {selectedJobData.type}
                </span>
                <span className="flex items-center gap-1">
                  <Clock size={16} />
                  {selectedJobData.experience}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Info */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-700 font-medium">Salary Range</span>
              <span className="text-gray-900 font-semibold">{selectedJobData.salary}</span>
            </div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-700 font-medium">Posted</span>
              <span className="text-gray-900">{selectedJobData.posted}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-700 font-medium">Applicants</span>
              <span className="text-gray-900">{selectedJobData.applicants} applicants</span>
            </div>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-900 mb-3">Job Description</h2>
            <p className="text-gray-700 leading-relaxed">{selectedJobData.description}</p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pb-20">
            <button className="flex-1 btn-primary flex items-center justify-center gap-2">
              <ExternalLink size={20} />
              Quick Apply
            </button>
            <button
              onClick={() => handleSaveJob(selectedJobData.id)}
              className={`btn-secondary flex items-center justify-center gap-2 ${
                selectedJobData.saved ? 'bg-primary-100 text-primary-700' : ''
              }`}
            >
              <Bookmark size={20} fill={selectedJobData.saved ? 'currentColor' : 'none'} />
              {selectedJobData.saved ? 'Saved' : 'Save'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto bg-white min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 sticky top-0 z-10">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-2xl font-bold text-gray-900">Jobs</h1>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 text-primary-600 hover:text-primary-700"
          >
            <Filter size={20} />
            Filters
          </button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search jobs or companies..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="mt-3 p-4 bg-gray-50 rounded-lg space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
              <input
                type="text"
                value={filters.location}
                onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                placeholder="e.g., San Francisco"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Job Type</label>
              <select
                value={filters.type}
                onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="all">All Types</option>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Remote">Remote</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Experience Level</label>
              <select
                value={filters.experience}
                onChange={(e) => setFilters({ ...filters, experience: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="all">All Levels</option>
                <option value="0-1">Entry Level (0-1 years)</option>
                <option value="2">Junior (2+ years)</option>
                <option value="3">Mid-level (3+ years)</option>
                <option value="5">Senior (5+ years)</option>
              </select>
            </div>

            <button
              onClick={() => setFilters({ location: '', type: 'all', experience: 'all', salary: 'all' })}
              className="w-full text-sm text-primary-600 hover:text-primary-700 font-medium"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>

      {/* Recommended Section */}
      <div className="bg-primary-50 px-4 py-3 border-b border-primary-100">
        <h2 className="text-sm font-semibold text-primary-900 mb-1">Recommended for you</h2>
        <p className="text-xs text-primary-700">Based on your profile and activity</p>
      </div>

      {/* Job List */}
      <div className="divide-y divide-gray-200 pb-16">
        {filteredJobs.map((job) => (
          <div key={job.id} className="p-4 hover:bg-gray-50 transition-colors">
            <div className="flex items-start gap-3">
              <div className="text-4xl">{job.logo}</div>
              <div className="flex-1 min-w-0">
                <button
                  onClick={() => setSelectedJob(job.id)}
                  className="text-left w-full"
                >
                  <h3 className="font-semibold text-gray-900 mb-1">{job.title}</h3>
                  <p className="text-sm text-gray-700 mb-2">{job.company}</p>
                  <div className="flex flex-wrap gap-2 text-xs text-gray-600 mb-2">
                    <span className="flex items-center gap-1">
                      <MapPin size={14} />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Briefcase size={14} />
                      {job.type}
                    </span>
                    <span className="flex items-center gap-1">
                      <DollarSign size={14} />
                      {job.salary}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 line-clamp-2 mb-2">{job.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">{job.posted}</span>
                    <span className="text-xs text-gray-500">{job.applicants} applicants</span>
                  </div>
                </button>
              </div>
              <button
                onClick={() => handleSaveJob(job.id)}
                className="text-gray-400 hover:text-primary-600 transition-colors"
              >
                <Bookmark size={24} fill={job.saved ? 'currentColor' : 'none'} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
