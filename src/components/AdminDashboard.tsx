import React, { useState } from 'react';
import { 
  Shield, 
  Users, 
  Building, 
  FileText, 
  BarChart3,
  UserCheck,
  AlertTriangle,
  CheckCircle,
  XCircle,
  TrendingUp,
  Download,
  Search,
  Filter
} from 'lucide-react';
import { User as UserType } from '../App';

interface AdminDashboardProps {
  user: UserType;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ user }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'alumni' | 'companies' | 'reports'>('overview');

  const pendingAlumni = [
    {
      id: 1,
      name: 'Maya Dewi',
      nim: '19511241010',
      graduationYear: '2023',
      email: 'maya.dewi@student.uny.ac.id',
      registrationDate: '2024-01-16',
      status: 'pending'
    },
    {
      id: 2,
      name: 'Ahmad Fajar',
      nim: '19511241015',
      graduationYear: '2023',
      email: 'ahmad.fajar@student.uny.ac.id',
      registrationDate: '2024-01-15',
      status: 'pending'
    }
  ];

  const pendingCompanies = [
    {
      id: 1,
      name: 'PT. Inovasi Digital',
      industry: 'Technology',
      email: 'hr@inovasidigital.com',
      registrationDate: '2024-01-14',
      status: 'pending'
    }
  ];

  const systemStats = {
    totalAlumni: 1247,
    verifiedAlumni: 1198,
    totalCompanies: 156,
    verifiedCompanies: 142,
    activeJobs: 23,
    tracerStudyResponses: 789
  };

  const renderOverview = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">Total Alumni</h3>
              <p className="text-2xl font-bold text-blue-600">{systemStats.totalAlumni}</p>
            </div>
          </div>
          <div className="text-sm text-gray-600">
            <span className="text-green-600 font-medium">{systemStats.verifiedAlumni}</span> terverifikasi
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center">
              <Building className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">Perusahaan Partner</h3>
              <p className="text-2xl font-bold text-green-600">{systemStats.totalCompanies}</p>
            </div>
          </div>
          <div className="text-sm text-gray-600">
            <span className="text-green-600 font-medium">{systemStats.verifiedCompanies}</span> terverifikasi
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center">
              <FileText className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">Tracer Study</h3>
              <p className="text-2xl font-bold text-purple-600">{systemStats.tracerStudyResponses}</p>
            </div>
          </div>
          <div className="text-sm text-gray-600">
            Response rate: <span className="text-green-600 font-medium">63%</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Pending Verifikasi Alumni</h3>
            <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-sm font-medium">
              {pendingAlumni.length} menunggu
            </span>
          </div>
          <div className="space-y-3">
            {pendingAlumni.map((alumni) => (
              <div key={alumni.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                <div>
                  <h4 className="font-medium text-gray-800">{alumni.name}</h4>
                  <p className="text-sm text-gray-600">NIM: {alumni.nim} • {alumni.graduationYear}</p>
                  <p className="text-xs text-gray-500">{alumni.email}</p>
                </div>
                <div className="flex gap-2">
                  <button className="bg-green-100 text-green-700 p-2 rounded-lg hover:bg-green-200 transition-colors">
                    <CheckCircle className="h-4 w-4" />
                  </button>
                  <button className="bg-red-100 text-red-700 p-2 rounded-lg hover:bg-red-200 transition-colors">
                    <XCircle className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Pending Verifikasi Perusahaan</h3>
            <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-sm font-medium">
              {pendingCompanies.length} menunggu
            </span>
          </div>
          <div className="space-y-3">
            {pendingCompanies.map((company) => (
              <div key={company.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                <div>
                  <h4 className="font-medium text-gray-800">{company.name}</h4>
                  <p className="text-sm text-gray-600">{company.industry}</p>
                  <p className="text-xs text-gray-500">{company.email}</p>
                </div>
                <div className="flex gap-2">
                  <button className="bg-green-100 text-green-700 p-2 rounded-lg hover:bg-green-200 transition-colors">
                    <CheckCircle className="h-4 w-4" />
                  </button>
                  <button className="bg-red-100 text-red-700 p-2 rounded-lg hover:bg-red-200 transition-colors">
                    <XCircle className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold mb-4">Recent Activities</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
            <UserCheck className="h-5 w-5 text-blue-600" />
            <div>
              <p className="text-sm">
                <span className="font-medium">Budi Santoso</span> mendaftar sebagai alumni
              </p>
              <p className="text-xs text-gray-500">2 jam yang lalu</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
            <Building className="h-5 w-5 text-green-600" />
            <div>
              <p className="text-sm">
                <span className="font-medium">PT. Teknologi Maju</span> memposting lowongan baru
              </p>
              <p className="text-xs text-gray-500">5 jam yang lalu</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderAlumni = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Manajemen Alumni</h2>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Cari alumni..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <button className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors">
            <Filter className="h-4 w-4" />
            Filter
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Alumni
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  NIM
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tahun Lulus
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {pendingAlumni.map((alumni) => (
                <tr key={alumni.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{alumni.name}</div>
                      <div className="text-sm text-gray-500">{alumni.email}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {alumni.nim}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {alumni.graduationYear}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                      Pending
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex gap-2">
                      <button className="text-green-600 hover:text-green-900">Approve</button>
                      <button className="text-red-600 hover:text-red-900">Reject</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderCompanies = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Manajemen Perusahaan</h2>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Cari perusahaan..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <button className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors">
            <Filter className="h-4 w-4" />
            Filter
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Perusahaan
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Industri
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Lowongan Aktif
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {pendingCompanies.map((company) => (
                <tr key={company.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{company.name}</div>
                      <div className="text-sm text-gray-500">{company.email}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {company.industry}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                      Pending
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    0
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex gap-2">
                      <button className="text-green-600 hover:text-green-900">Approve</button>
                      <button className="text-red-600 hover:text-red-900">Reject</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderReports = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Laporan & Analytics</h2>
        <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          <Download className="h-4 w-4" />
          Export Data
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Tracer Study Summary</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span>Response Rate</span>
              <span className="font-bold text-green-600">63%</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Employment Rate</span>
              <span className="font-bold text-blue-600">94%</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Relevant Job Match</span>
              <span className="font-bold text-purple-600">87%</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Average Salary</span>
              <span className="font-bold text-orange-600">Rp 8.5M</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Alumni Distribution</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span>Working in Industry</span>
              <div className="flex items-center gap-2">
                <div className="bg-gray-200 w-32 h-2 rounded-full">
                  <div className="bg-blue-600 w-24 h-2 rounded-full"></div>
                </div>
                <span className="text-sm">75%</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span>Entrepreneurship</span>
              <div className="flex items-center gap-2">
                <div className="bg-gray-200 w-32 h-2 rounded-full">
                  <div className="bg-green-600 w-6 h-2 rounded-full"></div>
                </div>
                <span className="text-sm">15%</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span>Further Study</span>
              <div className="flex items-center gap-2">
                <div className="bg-gray-200 w-32 h-2 rounded-full">
                  <div className="bg-purple-600 w-3 h-2 rounded-full"></div>
                </div>
                <span className="text-sm">10%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold mb-4">Monthly Statistics</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600 mb-1">47</div>
            <div className="text-sm text-gray-600">New Alumni Registrations</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600 mb-1">12</div>
            <div className="text-sm text-gray-600">New Company Partners</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600 mb-1">89</div>
            <div className="text-sm text-gray-600">Job Applications</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600 mb-1">156</div>
            <div className="text-sm text-gray-600">Tracer Study Responses</div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Admin Dashboard</h1>
        <p className="text-gray-600">Kelola sistem SIMANTIK, {user.name}!</p>
      </div>

      {/* Quick Stats Alert */}
      <div className="mb-6 bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-yellow-600" />
          <span className="font-medium text-yellow-800">
            {pendingAlumni.length + pendingCompanies.length} verifikasi menunggu approval
          </span>
        </div>
      </div>

      {/* Navigation */}
      <div className="mb-8">
        <nav className="flex space-x-1 bg-white p-1 rounded-xl shadow-sm">
          {[
            { key: 'overview', label: 'Overview', icon: BarChart3 },
            { key: 'alumni', label: 'Alumni', icon: Users },
            { key: 'companies', label: 'Perusahaan', icon: Building },
            { key: 'reports', label: 'Laporan', icon: FileText }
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
      {activeTab === 'alumni' && renderAlumni()}
      {activeTab === 'companies' && renderCompanies()}
      {activeTab === 'reports' && renderReports()}
    </div>
  );
};

export default AdminDashboard;