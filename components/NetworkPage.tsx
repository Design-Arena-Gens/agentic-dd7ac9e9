'use client';

import { useState } from 'react';
import { Search, UserPlus, UserCheck, Filter, MapPin, Briefcase, Users } from 'lucide-react';

interface Connection {
  id: number;
  name: string;
  title: string;
  company: string;
  location: string;
  avatar: string;
  mutualConnections: number;
  connected: boolean;
  industry?: string;
}

export default function NetworkPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'suggestions' | 'connections'>('suggestions');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    industry: 'all',
    location: '',
    connections: 'all',
  });

  const [people, setPeople] = useState<Connection[]>([
    {
      id: 1,
      name: 'Jennifer Williams',
      title: 'Product Designer',
      company: 'Adobe',
      location: 'San Jose, CA',
      avatar: '👩‍💼',
      mutualConnections: 12,
      connected: false,
      industry: 'Design',
    },
    {
      id: 2,
      name: 'Robert Taylor',
      title: 'Software Engineer',
      company: 'Google',
      location: 'Mountain View, CA',
      avatar: '👨‍💻',
      mutualConnections: 8,
      connected: false,
      industry: 'Technology',
    },
    {
      id: 3,
      name: 'Amanda Garcia',
      title: 'Marketing Director',
      company: 'HubSpot',
      location: 'Boston, MA',
      avatar: '👩‍💼',
      mutualConnections: 15,
      connected: false,
      industry: 'Marketing',
    },
    {
      id: 4,
      name: 'James Anderson',
      title: 'Data Analyst',
      company: 'Microsoft',
      location: 'Seattle, WA',
      avatar: '👨‍💼',
      mutualConnections: 5,
      connected: false,
      industry: 'Technology',
    },
    {
      id: 5,
      name: 'Lisa Chen',
      title: 'VP of Sales',
      company: 'Salesforce',
      location: 'San Francisco, CA',
      avatar: '👩',
      mutualConnections: 23,
      connected: false,
      industry: 'Sales',
    },
    {
      id: 6,
      name: 'Sarah Johnson',
      title: 'Senior Product Manager',
      company: 'TechCorp',
      location: 'San Francisco, CA',
      avatar: '👩‍💼',
      mutualConnections: 34,
      connected: true,
      industry: 'Technology',
    },
    {
      id: 7,
      name: 'Michael Chen',
      title: 'Software Engineer',
      company: 'Stripe',
      location: 'Remote',
      avatar: '👨‍💻',
      mutualConnections: 18,
      connected: true,
      industry: 'Technology',
    },
    {
      id: 8,
      name: 'Emily Rodriguez',
      title: 'UX Designer',
      company: 'Figma',
      location: 'New York, NY',
      avatar: '👩‍🎨',
      mutualConnections: 27,
      connected: true,
      industry: 'Design',
    },
  ]);

  const handleConnect = (personId: number) => {
    setPeople(people.map(person =>
      person.id === personId ? { ...person, connected: !person.connected } : person
    ));
  };

  const filteredPeople = people.filter(person => {
    const matchesSearch = person.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         person.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         person.company.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = activeTab === 'suggestions' ? !person.connected : person.connected;
    const matchesIndustry = filters.industry === 'all' || person.industry === filters.industry;
    const matchesLocation = !filters.location || person.location.toLowerCase().includes(filters.location.toLowerCase());
    const matchesConnections = filters.connections === 'all' ||
      (filters.connections === 'high' && person.mutualConnections >= 10) ||
      (filters.connections === 'low' && person.mutualConnections < 10);

    return matchesSearch && matchesTab && matchesIndustry && matchesLocation && matchesConnections;
  });

  const connectionCount = people.filter(p => p.connected).length;

  return (
    <div className="max-w-2xl mx-auto bg-white min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 sticky top-0 z-10">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-2xl font-bold text-gray-900">Network</h1>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 text-primary-600 hover:text-primary-700"
          >
            <Filter size={20} />
            Filters
          </button>
        </div>

        {/* Stats */}
        <div className="bg-primary-50 rounded-lg p-3 mb-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Your connections</p>
              <p className="text-2xl font-bold text-primary-600">{connectionCount}</p>
            </div>
            <Users size={40} className="text-primary-600 opacity-50" />
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search people..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        {/* Tabs */}
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('suggestions')}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'suggestions'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Suggestions
          </button>
          <button
            onClick={() => setActiveTab('connections')}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'connections'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            My Connections
          </button>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="mt-3 p-4 bg-gray-50 rounded-lg space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Industry</label>
              <select
                value={filters.industry}
                onChange={(e) => setFilters({ ...filters, industry: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="all">All Industries</option>
                <option value="Technology">Technology</option>
                <option value="Design">Design</option>
                <option value="Marketing">Marketing</option>
                <option value="Sales">Sales</option>
                <option value="Finance">Finance</option>
              </select>
            </div>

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
              <label className="block text-sm font-medium text-gray-700 mb-1">Mutual Connections</label>
              <select
                value={filters.connections}
                onChange={(e) => setFilters({ ...filters, connections: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="all">All</option>
                <option value="high">10+ mutual connections</option>
                <option value="low">Less than 10</option>
              </select>
            </div>

            <button
              onClick={() => setFilters({ industry: 'all', location: '', connections: 'all' })}
              className="w-full text-sm text-primary-600 hover:text-primary-700 font-medium"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>

      {/* People You May Know */}
      {activeTab === 'suggestions' && (
        <div className="bg-primary-50 px-4 py-3 border-b border-primary-100">
          <h2 className="text-sm font-semibold text-primary-900 mb-1">People You May Know</h2>
          <p className="text-xs text-primary-700">Based on your profile, industry, and mutual connections</p>
        </div>
      )}

      {/* People List */}
      <div className="divide-y divide-gray-200 pb-16">
        {filteredPeople.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            <Users size={48} className="mx-auto mb-3 opacity-50" />
            <p>No people found matching your criteria</p>
          </div>
        ) : (
          filteredPeople.map((person) => (
            <div key={person.id} className="p-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-start gap-3">
                <div className="text-4xl">{person.avatar}</div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 mb-1">{person.name}</h3>
                  <p className="text-sm text-gray-700 mb-1">{person.title}</p>
                  <p className="text-sm text-gray-600 mb-2">{person.company}</p>
                  <div className="flex flex-wrap gap-2 text-xs text-gray-600 mb-3">
                    <span className="flex items-center gap-1">
                      <MapPin size={14} />
                      {person.location}
                    </span>
                    {person.industry && (
                      <span className="flex items-center gap-1">
                        <Briefcase size={14} />
                        {person.industry}
                      </span>
                    )}
                  </div>
                  {person.mutualConnections > 0 && (
                    <p className="text-xs text-gray-600 mb-3">
                      {person.mutualConnections} mutual connection{person.mutualConnections !== 1 ? 's' : ''}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => handleConnect(person.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                    person.connected
                      ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      : 'bg-primary-600 text-white hover:bg-primary-700'
                  }`}
                >
                  {person.connected ? (
                    <>
                      <UserCheck size={18} />
                      <span className="hidden sm:inline">Connected</span>
                    </>
                  ) : (
                    <>
                      <UserPlus size={18} />
                      <span className="hidden sm:inline">Connect</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
