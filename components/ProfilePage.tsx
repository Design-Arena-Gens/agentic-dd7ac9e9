'use client';

import { useState } from 'react';
import { MapPin, Briefcase, Calendar, Mail, Phone, Edit2, Share2, Settings, Award, BookOpen } from 'lucide-react';

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: 'Alex Thompson',
    title: 'Senior Software Engineer',
    company: 'Tech Innovations Inc.',
    location: 'San Francisco, CA',
    email: 'alex.thompson@email.com',
    phone: '+1 (555) 123-4567',
    joinDate: 'January 2020',
    bio: 'Passionate software engineer with 8+ years of experience building scalable web applications. Specializing in React, Node.js, and cloud architecture. Always eager to learn new technologies and mentor junior developers.',
    avatar: '😊',
  });

  const stats = [
    { label: 'Connections', value: '842' },
    { label: 'Posts', value: '156' },
    { label: 'Profile Views', value: '2.3K' },
  ];

  const experience = [
    {
      id: 1,
      title: 'Senior Software Engineer',
      company: 'Tech Innovations Inc.',
      period: '2021 - Present',
      description: 'Leading development of cloud-based SaaS platform. Managing team of 5 engineers.',
    },
    {
      id: 2,
      title: 'Software Engineer',
      company: 'StartupX',
      period: '2018 - 2021',
      description: 'Built and maintained microservices architecture. Implemented CI/CD pipelines.',
    },
    {
      id: 3,
      title: 'Junior Developer',
      company: 'WebDev Solutions',
      period: '2016 - 2018',
      description: 'Developed responsive web applications using React and Node.js.',
    },
  ];

  const skills = [
    'JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'AWS',
    'Docker', 'Kubernetes', 'PostgreSQL', 'MongoDB', 'GraphQL', 'REST APIs'
  ];

  const education = [
    {
      id: 1,
      degree: 'Bachelor of Science in Computer Science',
      school: 'University of California, Berkeley',
      period: '2012 - 2016',
    },
  ];

  return (
    <div className="max-w-2xl mx-auto bg-gray-50 min-h-screen pb-16">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 h-32"></div>

      {/* Profile Card */}
      <div className="bg-white border-b border-gray-200 px-4 pb-4 -mt-16">
        <div className="flex items-end justify-between mb-4">
          <div className="text-7xl bg-white rounded-full border-4 border-white shadow-lg">
            {profile.avatar}
          </div>
          <div className="flex gap-2">
            <button className="bg-gray-100 text-gray-700 p-2 rounded-lg hover:bg-gray-200 transition-colors">
              <Share2 size={20} />
            </button>
            <button className="bg-gray-100 text-gray-700 p-2 rounded-lg hover:bg-gray-200 transition-colors">
              <Settings size={20} />
            </button>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors flex items-center gap-2"
            >
              <Edit2 size={18} />
              Edit Profile
            </button>
          </div>
        </div>

        <h1 className="text-2xl font-bold text-gray-900 mb-1">{profile.name}</h1>
        <p className="text-lg text-gray-700 mb-1">{profile.title}</p>
        <p className="text-gray-600 mb-3">{profile.company}</p>

        <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
          <span className="flex items-center gap-1">
            <MapPin size={16} />
            {profile.location}
          </span>
          <span className="flex items-center gap-1">
            <Mail size={16} />
            {profile.email}
          </span>
          <span className="flex items-center gap-1">
            <Phone size={16} />
            {profile.phone}
          </span>
          <span className="flex items-center gap-1">
            <Calendar size={16} />
            Joined {profile.joinDate}
          </span>
        </div>

        {/* Stats */}
        <div className="flex gap-6 pt-4 border-t border-gray-200">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-xl font-bold text-primary-600">{stat.value}</p>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* About Section */}
      <div className="bg-white p-4 mb-3">
        <h2 className="text-lg font-bold text-gray-900 mb-3">About</h2>
        <p className="text-gray-700 leading-relaxed">{profile.bio}</p>
      </div>

      {/* Experience Section */}
      <div className="bg-white p-4 mb-3">
        <div className="flex items-center gap-2 mb-4">
          <Briefcase size={20} className="text-gray-600" />
          <h2 className="text-lg font-bold text-gray-900">Experience</h2>
        </div>
        <div className="space-y-4">
          {experience.map((exp) => (
            <div key={exp.id} className="pb-4 border-b border-gray-200 last:border-0 last:pb-0">
              <h3 className="font-semibold text-gray-900 mb-1">{exp.title}</h3>
              <p className="text-gray-700 mb-1">{exp.company}</p>
              <p className="text-sm text-gray-600 mb-2">{exp.period}</p>
              <p className="text-sm text-gray-700">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Education Section */}
      <div className="bg-white p-4 mb-3">
        <div className="flex items-center gap-2 mb-4">
          <BookOpen size={20} className="text-gray-600" />
          <h2 className="text-lg font-bold text-gray-900">Education</h2>
        </div>
        <div className="space-y-4">
          {education.map((edu) => (
            <div key={edu.id}>
              <h3 className="font-semibold text-gray-900 mb-1">{edu.degree}</h3>
              <p className="text-gray-700 mb-1">{edu.school}</p>
              <p className="text-sm text-gray-600">{edu.period}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Skills Section */}
      <div className="bg-white p-4 mb-3">
        <div className="flex items-center gap-2 mb-4">
          <Award size={20} className="text-gray-600" />
          <h2 className="text-lg font-bold text-gray-900">Skills</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-medium"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
