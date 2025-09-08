import React, { useState } from 'react';
import { 
  User, 
  Briefcase, 
  FileText, 
  Settings, 
  Bell,
  MapPin,
  Calendar,
  Award,
  Building,
  Phone,
  Mail,
  Edit3,
  BookOpen,
  TrendingUp
} from 'lucide-react';
import { User as UserType } from '../App';

interface AlumniDashboardProps {
  user: UserType;
}

const AlumniDashboard: React.FC<AlumniDashboardProps> = ({ user }) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'jobs' | 'tracer' | 'network'>('profile');
  const [isEditingProfile, setIsEditingProfile] = useState(false);

  const alumniProfile = {
    name: 'Budi Santoso',
    nim: '19511241001',
    graduationYear: '2023',
    currentJob: 'Process Engineer',
    company: 'PT. Pertamina Hulu Energi',
    location: 'Jakarta',
    email: 'budi.santoso@alumni.uny.ac.id',
    phone: '+62 812-3456-7890',
    linkedIn: 'linkedin.com/in/budisantoso',
    gpa: '3.75',
    thesis: 'Optimasi Proses Produksi dengan Lean Manufacturing'
  };

  const appliedJobs = [
    {
      id: 1,
      title: 'Senior Industrial Engineer',
      company: 'PT. Astra International',
      status: 'Interview',
      appliedDate: '2024-01-15',
      statusColor: 'bg-yellow-100 text-yellow-800'
    },
    {
      id: 2,
      title: 'Quality Assurance Manager',
      company: 'PT. Unilever Indonesia',
      status: 'Pending Review',
      appliedDate: '2024-01-10',
      statusColor: 'bg-blue-100 text-blue-800'
    }
  ];

  const tracerStudyQuestions = [
    { id: 1, question: 'Berapa lama Anda mencari pekerjaan pertama setelah lulus?', type: 'radio' },
    { id: 2, question: 'Seberapa relevan pekerjaan Anda dengan program studi?', type: 'scale' },
    { id: 3, question: 'Apa saran Anda untuk pengembangan kurikulum?', type: 'text' }
  ];

  const networkConnections = [
    { name: 'Sari Wijaya', class: '2020', position: 'COO at Pertamina', mutual: 5 },
    { name: 'Andi Pratama', class: '2019', position: 'Senior Engineer at ExxonMobil', mutual: 3 },
    { name: 'Maya Sari', class: '2021', position: 'Consultant at McKinsey', mutual: 8 }
  ];

  const renderProfile = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-green-600 px-6 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center">
                <User className="h-10 w-10 text-blue-600" />
              </div>
              <div className="text-white">
                <h2 className="text-2xl font-bold">{alumniProfile.name}</h2>
                <p className="opacity-90">NIM: {alumniProfile.nim}</p>
                <p className="opacity-90">Lulusan {alumniProfile.graduationYear}</p>
              </div>
            </div>
            <button
              onClick={() => setIsEditingProfile(!isEditingProfile)}
              className="bg-white text-blue-600 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors flex items-center gap-2"
            >
              <Edit3 className="h-4 w-4" />
              Edit Profile
            </button>
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Informasi Pekerjaan</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Briefcase className="h-5 w-5 text-gray-500" />
                  <div>
                    <p className="font-medium">{alumniProfile.currentJob}</p>
                    <p className="text-gray-600 text-sm">{alumniProfile.company}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-gray-500" />
                  <span>{alumniProfile.location}</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Kontak</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-gray-500" />
                  <span>{alumniProfile.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-gray-500" />
                  <span>{alumniProfile.phone}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Informasi Akademik</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Award className="h-5 w-5 text-blue-600" />
                    <span className="font-medium">IPK</span>
                  </div>
                  <p className="text-2xl font-bold text-blue-600">{alumniProfile.gpa}</p>
                </div>
              </div>
              <div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <BookOpen className="h-5 w-5 text-green-600" />
                    <span className="font-medium">Tugas Akhir</span>
                  </div>
                  <p className="text-sm text-gray-700">{alumniProfile.thesis}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderJobs = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Lowongan & Lamaran Saya</h2>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          Cari Lowongan
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold mb-4">Status Lamaran</h3>
        <div className="space-y-4">
          {appliedJobs.map((job) => (
            <div key={job.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-semibold text-gray-800">{job.title}</h4>
                  <p className="text-gray-600 flex items-center gap-1 mt-1">
                    <Building className="h-4 w-4" />
                    {job.company}
                  </p>
                  <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                    <Calendar className="h-4 w-4" />
                    Dilamar pada {job.appliedDate}
                  </p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${job.statusColor}`}>
                  {job.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold mb-4">Rekomendasi Lowongan</h3>
        <div className="space-y-4">
          <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <h4 className="font-semibold text-gray-800">Production Planning Specialist</h4>
            <p className="text-gray-600 flex items-center gap-1 mt-1">
              <Building className="h-4 w-4" />
              PT. Toyota Motor Manufacturing
            </p>
            <p className="text-green-600 font-medium mt-2">Rp 9.000.000 - 12.000.000</p>
            <button className="mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              Lihat Detail
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTracer = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center gap-3 mb-6">
          <TrendingUp className="h-6 w-6 text-blue-600" />
          <h2 className="text-2xl font-bold">Tracer Study</h2>
        </div>
        
        <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg mb-6">
          <h3 className="font-semibold text-blue-800 mb-2">Pentingnya Tracer Study</h3>
          <p className="text-blue-700 text-sm">
            Tracer study membantu program studi dalam mengevaluasi kualitas lulusan dan 
            mengembangkan kurikulum yang sesuai dengan kebutuhan industri.
          </p>
        </div>

        <form className="space-y-6">
          {tracerStudyQuestions.map((question) => (
            <div key={question.id} className="border-b border-gray-200 pb-6">
              <h4 className="font-medium text-gray-800 mb-3">{question.question}</h4>
              
              {question.type === 'radio' && (
                <div className="space-y-2">
                  {['< 3 bulan', '3-6 bulan', '6-12 bulan', '> 12 bulan'].map((option, index) => (
                    <label key={index} className="flex items-center gap-2">
                      <input type="radio" name={`q${question.id}`} className="text-blue-600" />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              )}
              
              {question.type === 'scale' && (
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <label key={num} className="flex flex-col items-center gap-1">
                      <input type="radio" name={`q${question.id}`} className="text-blue-600" />
                      <span className="text-sm">{num}</span>
                    </label>
                  ))}
                  <div className="ml-4 text-sm text-gray-600">
                    <span>1 = Tidak Relevan, 5 = Sangat Relevan</span>
                  </div>
                </div>
              )}
              
              {question.type === 'text' && (
                <textarea
                  rows={3}
                  className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Tuliskan saran Anda..."
                />
              )}
            </div>
          ))}
          
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Kirim Tracer Study
          </button>
        </form>
      </div>
    </div>
  );

  const renderNetwork = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Network Alumni</h2>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          Cari Alumni
        </button>
      </div>

      <div className="grid gap-4">
        {networkConnections.map((connection, index) => (
          <div key={index} className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center">
                  <User className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">{connection.name}</h3>
                  <p className="text-gray-600">Angkatan {connection.class}</p>
                  <p className="text-sm text-blue-600">{connection.position}</p>
                  <p className="text-xs text-gray-500">{connection.mutual} koneksi bersama</p>
                </div>
              </div>
              <button className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg hover:bg-blue-200 transition-colors">
                Connect
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Dashboard Alumni</h1>
        <p className="text-gray-600">Selamat datang kembali, {user.name}!</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Profile Lengkap', value: '85%', icon: User, color: 'bg-blue-500' },
          { label: 'Lamaran Aktif', value: '2', icon: Briefcase, color: 'bg-green-500' },
          { label: 'Network', value: '47', icon: User, color: 'bg-purple-500' },
          { label: 'Notifikasi', value: '3', icon: Bell, color: 'bg-orange-500' }
        ].map((stat, index) => (
          <div key={index} className="bg-white p-4 rounded-xl shadow-lg">
            <div className={`${stat.color} w-10 h-10 rounded-lg flex items-center justify-center mb-3`}>
              <stat.icon className="h-5 w-5 text-white" />
            </div>
            <div className="text-2xl font-bold text-gray-800">{stat.value}</div>
            <div className="text-gray-600 text-sm">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Navigation */}
      <div className="mb-8">
        <nav className="flex space-x-1 bg-white p-1 rounded-xl shadow-sm">
          {[
            { key: 'profile', label: 'Profil', icon: User },
            { key: 'jobs', label: 'Lowongan', icon: Briefcase },
            { key: 'tracer', label: 'Tracer Study', icon: FileText },
            { key: 'network', label: 'Network', icon: User }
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
      {activeTab === 'profile' && renderProfile()}
      {activeTab === 'jobs' && renderJobs()}
      {activeTab === 'tracer' && renderTracer()}
      {activeTab === 'network' && renderNetwork()}
    </div>
  );
};

export default AlumniDashboard;