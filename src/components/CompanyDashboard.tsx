import React, { useState } from 'react';
import { 
  Building, 
  Briefcase, 
  Users, 
  FileText,
  Plus,
  Eye,
  Edit,
  Calendar,
  MapPin,
  DollarSign,
  Clock,
  UserCheck,
  TrendingUp
} from 'lucide-react';
import { User as UserType } from '../App';

interface CompanyDashboardProps {
  user: UserType;
}

const CompanyDashboard: React.FC<CompanyDashboardProps> = ({ user }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'jobs' | 'candidates' | 'analytics'>('overview');
  const [showCreateJob, setShowCreateJob] = useState(false);

  const companyProfile = {
    name: 'PT. Teknologi Maju',
    industry: 'Technology & Software',
    location: 'Jakarta',
    employees: '500-1000',
    website: 'www.teknologimaju.com',
    description: 'Leading technology company specializing in industrial automation and digital transformation.'
  };

  const jobPostings = [
    {
      id: 1,
      title: 'Senior Industrial Engineer',
      location: 'Jakarta',
      type: 'Full Time',
      salary: 'Rp 12.000.000 - 18.000.000',
      postedDate: '2024-01-15',
      applications: 23,
      views: 145,
      status: 'Active'
    },
    {
      id: 2,
      title: 'Quality Assurance Manager',
      location: 'Surabaya',
      type: 'Full Time',
      salary: 'Rp 10.000.000 - 15.000.000',
      postedDate: '2024-01-10',
      applications: 17,
      views: 98,
      status: 'Active'
    }
  ];

  const candidates = [
    {
      id: 1,
      name: 'Budi Santoso',
      graduationYear: '2023',
      gpa: 3.75,
      position: 'Senior Industrial Engineer',
      status: 'Interview Scheduled',
      appliedDate: '2024-01-16',
      experience: '2 years'
    },
    {
      id: 2,
      name: 'Sari Wijaya',
      graduationYear: '2022',
      gpa: 3.85,
      position: 'Quality Assurance Manager',
      status: 'Under Review',
      appliedDate: '2024-01-14',
      experience: '3 years'
    }
  ];

  const renderOverview = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center">
              <Building className="h-8 w-8 text-blue-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">{companyProfile.name}</h2>
              <p className="text-gray-600">{companyProfile.industry}</p>
              <p className="text-sm text-gray-500">{companyProfile.location} • {companyProfile.employees} karyawan</p>
            </div>
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
            <Edit className="h-4 w-4" />
            Edit Profile
          </button>
        </div>
        
        <p className="text-gray-700 mb-4">{companyProfile.description}</p>
        <a href={`https://${companyProfile.website}`} className="text-blue-600 hover:underline">
          {companyProfile.website}
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center">
              <Briefcase className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">Lowongan Aktif</h3>
              <p className="text-2xl font-bold text-green-600">{jobPostings.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">Total Pelamar</h3>
              <p className="text-2xl font-bold text-blue-600">
                {jobPostings.reduce((total, job) => total + job.applications, 0)}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center">
              <TrendingUp className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">Total Views</h3>
              <p className="text-2xl font-bold text-purple-600">
                {jobPostings.reduce((total, job) => total + job.views, 0)}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold mb-4">Lowongan Terbaru</h3>
        <div className="space-y-4">
          {jobPostings.slice(0, 3).map((job) => (
            <div key={job.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-semibold text-gray-800">{job.title}</h4>
                  <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {job.postedDate}
                    </span>
                  </div>
                  <p className="text-green-600 font-medium mt-1">{job.salary}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">{job.applications} pelamar</p>
                  <p className="text-xs text-gray-500">{job.views} views</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderJobs = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Kelola Lowongan</h2>
        <button
          onClick={() => setShowCreateJob(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          Buat Lowongan Baru
        </button>
      </div>

      {showCreateJob && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Buat Lowongan Baru</h3>
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Judul Posisi</label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g. Senior Industrial Engineer"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Lokasi</label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g. Jakarta"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tipe Pekerjaan</label>
                <select className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                  <option>Full Time</option>
                  <option>Part Time</option>
                  <option>Contract</option>
                  <option>Internship</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Rentang Gaji</label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g. Rp 8.000.000 - 12.000.000"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Deskripsi Pekerjaan</label>
              <textarea
                rows={4}
                className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Deskripsikan tanggung jawab, kualifikasi, dan benefit..."
              />
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Publikasikan
              </button>
              <button
                type="button"
                onClick={() => setShowCreateJob(false)}
                className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Batal
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="space-y-4">
        {jobPostings.map((job) => (
          <div key={job.id} className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-800">{job.title}</h3>
                <div className="flex items-center gap-4 text-gray-600 mt-2">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {job.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {job.type}
                  </span>
                  <span className="flex items-center gap-1">
                    <DollarSign className="h-4 w-4" />
                    {job.salary}
                  </span>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="bg-blue-100 text-blue-700 px-3 py-1 rounded-lg hover:bg-blue-200 transition-colors flex items-center gap-1">
                  <Eye className="h-4 w-4" />
                  View
                </button>
                <button className="bg-green-100 text-green-700 px-3 py-1 rounded-lg hover:bg-green-200 transition-colors flex items-center gap-1">
                  <Edit className="h-4 w-4" />
                  Edit
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-600">{job.applications}</p>
                <p className="text-sm text-gray-600">Pelamar</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">{job.views}</p>
                <p className="text-sm text-gray-600">Views</p>
              </div>
              <div className="text-center">
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                  {job.status}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderCandidates = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Kandidat & Pelamar</h2>
      
      <div className="space-y-4">
        {candidates.map((candidate) => (
          <div key={candidate.id} className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-4">
                <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">{candidate.name}</h3>
                  <p className="text-gray-600">Lulusan {candidate.graduationYear} • IPK: {candidate.gpa}</p>
                  <p className="text-sm text-gray-500">
                    Melamar sebagai {candidate.position} • {candidate.experience} pengalaman
                  </p>
                  <p className="text-xs text-gray-400">Dilamar pada {candidate.appliedDate}</p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  candidate.status === 'Interview Scheduled' 
                    ? 'bg-yellow-100 text-yellow-800' 
                    : 'bg-blue-100 text-blue-800'
                }`}>
                  {candidate.status}
                </span>
                <div className="flex gap-2">
                  <button className="bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-700 transition-colors text-sm">
                    Accept
                  </button>
                  <button className="bg-gray-200 text-gray-700 px-3 py-1 rounded-lg hover:bg-gray-300 transition-colors text-sm">
                    Review
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderAnalytics = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Analytics & Insights</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Application Trends</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span>This Month</span>
              <span className="font-bold text-blue-600">40 applications</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Last Month</span>
              <span className="font-bold text-gray-600">35 applications</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Growth</span>
              <span className="font-bold text-green-600">+14%</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Top Performing Jobs</h3>
          <div className="space-y-3">
            {jobPostings.map((job, index) => (
              <div key={job.id} className="flex justify-between items-center">
                <span className="truncate">{job.title}</span>
                <span className="font-bold text-blue-600">{job.applications} apps</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold mb-4">Candidate Quality Metrics</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">3.7</div>
            <div className="text-gray-600">Average GPA</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">2.5</div>
            <div className="text-gray-600">Avg. Experience (years)</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">78%</div>
            <div className="text-gray-600">Interview Success Rate</div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Company Dashboard</h1>
        <p className="text-gray-600">Selamat datang, {user.name}!</p>
      </div>

      {/* Navigation */}
      <div className="mb-8">
        <nav className="flex space-x-1 bg-white p-1 rounded-xl shadow-sm">
          {[
            { key: 'overview', label: 'Overview', icon: Building },
            { key: 'jobs', label: 'Kelola Lowongan', icon: Briefcase },
            { key: 'candidates', label: 'Kandidat', icon: Users },
            { key: 'analytics', label: 'Analytics', icon: TrendingUp }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                activeTab === tab.key
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Content */}
      {activeTab === 'overview' && renderOverview()}
      {activeTab === 'jobs' && renderJobs()}
      {activeTab === 'candidates' && renderCandidates()}
      {activeTab === 'analytics' && renderAnalytics()}
    </div>
  );
};

export default CompanyDashboard;