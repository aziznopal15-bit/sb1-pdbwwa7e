import React, { useState } from 'react';
import { 
  GraduationCap, 
  Briefcase, 
  Users, 
  TrendingUp, 
  MapPin, 
  Calendar,
  Building,
  Award,
  Search,
  Filter
} from 'lucide-react';

interface PublicInterfaceProps {
  onNavigateToLogin: () => void;
}

const PublicInterface: React.FC<PublicInterfaceProps> = ({ onNavigateToLogin }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'jobs' | 'alumni' | 'statistics'>('overview');

  const jobListings = [
    {
      id: 1,
      title: 'Industrial Engineer',
      company: 'PT. Astra International',
      location: 'Jakarta',
      salary: 'Rp 8.000.000 - 12.000.000',
      posted: '2 hari yang lalu',
      type: 'Full Time'
    },
    {
      id: 2,
      title: 'Quality Control Specialist',
      company: 'PT. Unilever Indonesia',
      location: 'Surabaya',
      salary: 'Rp 6.500.000 - 9.000.000',
      posted: '1 minggu yang lalu',
      type: 'Full Time'
    },
    {
      id: 3,
      title: 'Production Manager',
      company: 'PT. Toyota Motor Manufacturing',
      location: 'Karawang',
      salary: 'Rp 15.000.000 - 20.000.000',
      posted: '3 hari yang lalu',
      type: 'Full Time'
    }
  ];

  const featuredAlumni = [
    {
      id: 1,
      name: 'Dr. Sari Wijaya, M.T.',
      graduation: '2010',
      position: 'Chief Operating Officer',
      company: 'PT. Pertamina',
      achievement: 'Penghargaan Young Executive of the Year 2023'
    },
    {
      id: 2,
      name: 'Andi Pratama, S.T., M.M.',
      graduation: '2015',
      position: 'Senior Process Engineer',
      company: 'ExxonMobil Indonesia',
      achievement: 'Best Innovation Award 2022'
    }
  ];

  const renderOverview = () => (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center py-16 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-2xl">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-5xl font-bold mb-6">
            Selamat Datang di SIMANTIK
          </h1>
          <p className="text-xl mb-8 opacity-90">
            Sistem Informasi Manajemen Alumni Teknik Industri UNY - 
            Menghubungkan alumni, mahasiswa, dan dunia industri dalam satu platform terintegrasi.
          </p>
          <button
            onClick={onNavigateToLogin}
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Bergabung Sekarang
          </button>
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { icon: Users, label: 'Total Alumni', value: '1,247', color: 'bg-blue-500' },
          { icon: Building, label: 'Perusahaan Partner', value: '156', color: 'bg-green-500' },
          { icon: Briefcase, label: 'Lowongan Tersedia', value: '23', color: 'bg-purple-500' },
          { icon: TrendingUp, label: 'Tingkat Penempatan', value: '94%', color: 'bg-orange-500' }
        ].map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
              <stat.icon className="h-6 w-6 text-white" />
            </div>
            <div className="text-3xl font-bold text-gray-800 mb-1">{stat.value}</div>
            <div className="text-gray-600">{stat.label}</div>
          </div>
        ))}
      </section>

      {/* Features Section */}
      <section>
        <h2 className="text-3xl font-bold text-center mb-12">Fitur Utama SIMANTIK</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              icon: Users,
              title: 'Manajemen Alumni',
              description: 'Platform terpusat untuk mengelola data dan profil alumni TI UNY'
            },
            {
              icon: Briefcase,
              title: 'Portal Lowongan Kerja',
              description: 'Akses eksklusif ke peluang karir dari perusahaan partner'
            },
            {
              icon: TrendingUp,
              title: 'Tracer Study',
              description: 'Pelacakan karir alumni untuk evaluasi program studi'
            },
            {
              icon: Building,
              title: 'Partnership Industri',
              description: 'Kolaborasi strategis dengan perusahaan dan industri'
            },
            {
              icon: Award,
              title: 'Alumni Achievement',
              description: 'Showcase prestasi dan pencapaian alumni terkemuka'
            },
            {
              icon: GraduationCap,
              title: 'Academic Support',
              description: 'Dukungan data untuk akreditasi dan peningkatan kurikulum'
            }
          ].map((feature, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-50 p-8 rounded-2xl text-center">
        <h2 className="text-3xl font-bold mb-4">Bergabunglah dengan Komunitas SIMANTIK</h2>
        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
          Menjadi bagian dari jaringan alumni Teknik Industri UNY yang terus berkembang. 
          Dapatkan akses ke peluang karir, networking, dan berbagi pengalaman profesional.
        </p>
        <button
          onClick={onNavigateToLogin}
          className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Mulai Sekarang
        </button>
      </section>
    </div>
  );

  const renderJobs = () => (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <h2 className="text-3xl font-bold">Lowongan Kerja Terbaru</h2>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Cari lowongan..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <button className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors">
            <Filter className="h-4 w-4" />
            Filter
          </button>
        </div>
      </div>

      <div className="grid gap-6">
        {jobListings.map((job) => (
          <div key={job.id} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{job.title}</h3>
                <div className="flex items-center gap-4 text-gray-600">
                  <div className="flex items-center gap-1">
                    <Building className="h-4 w-4" />
                    <span>{job.company}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    <span>{job.location}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium mb-2">
                  {job.type}
                </div>
                <div className="text-sm text-gray-500 flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {job.posted}
                </div>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <div className="text-lg font-semibold text-blue-600">{job.salary}</div>
              <button
                onClick={onNavigateToLogin}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Lihat Detail
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center">
        <button
          onClick={onNavigateToLogin}
          className="bg-gray-100 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-200 transition-colors"
        >
          Lihat Semua Lowongan
        </button>
      </div>
    </div>
  );

  const renderAlumni = () => (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">Alumni Berprestasi</h2>
      
      <div className="grid gap-6">
        {featuredAlumni.map((alumni) => (
          <div key={alumni.id} className="bg-white p-6 rounded-xl shadow-lg">
            <div className="flex items-start gap-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center">
                <Users className="h-8 w-8 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{alumni.name}</h3>
                <p className="text-gray-600 mb-1">Lulusan {alumni.graduation}</p>
                <p className="text-blue-600 font-medium mb-1">{alumni.position}</p>
                <p className="text-gray-600 mb-3">{alumni.company}</p>
                <div className="bg-yellow-50 border border-yellow-200 p-3 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-yellow-600" />
                    <span className="text-yellow-800 font-medium">Prestasi Terkini</span>
                  </div>
                  <p className="text-yellow-700 mt-1">{alumni.achievement}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderStatistics = () => (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold">Statistik Alumni</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-xl font-semibold mb-4">Distribusi Alumni per Tahun</h3>
          <div className="space-y-3">
            {[
              { year: '2020-2024', count: 312, percentage: 25 },
              { year: '2015-2019', count: 425, percentage: 34 },
              { year: '2010-2014', count: 298, percentage: 24 },
              { year: '2005-2009', count: 212, percentage: 17 }
            ].map((data, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="font-medium">{data.year}</span>
                <div className="flex items-center gap-4">
                  <div className="bg-gray-200 w-32 h-2 rounded-full">
                    <div 
                      className="bg-blue-600 h-2 rounded-full" 
                      style={{ width: `${data.percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-gray-600 w-16 text-right">{data.count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-xl font-semibold mb-4">Status Pekerjaan</h3>
          <div className="space-y-3">
            {[
              { status: 'Bekerja di Industri', count: 847, percentage: 68 },
              { status: 'Wirausaha', count: 187, percentage: 15 },
              { status: 'Melanjutkan Studi', count: 125, percentage: 10 },
              { status: 'Lainnya', count: 88, percentage: 7 }
            ].map((data, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="font-medium">{data.status}</span>
                <div className="flex items-center gap-4">
                  <div className="bg-gray-200 w-32 h-2 rounded-full">
                    <div 
                      className="bg-green-600 h-2 rounded-full" 
                      style={{ width: `${data.percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-gray-600 w-16 text-right">{data.count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-xl font-semibold mb-4">Sektor Industri Pilihan</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { sector: 'Manufaktur', count: 423, color: 'bg-blue-500' },
            { sector: 'Teknologi', count: 287, color: 'bg-purple-500' },
            { sector: 'Konsultan', count: 198, color: 'bg-green-500' },
            { sector: 'BUMN/BUMD', count: 156, color: 'bg-orange-500' },
            { sector: 'Startup', count: 134, color: 'bg-pink-500' },
            { sector: 'Lainnya', count: 49, color: 'bg-gray-500' }
          ].map((data, index) => (
            <div key={index} className="text-center">
              <div className={`${data.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3`}>
                <span className="text-white font-bold text-xl">{data.count}</span>
              </div>
              <h4 className="font-medium text-gray-800">{data.sector}</h4>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto">
      {/* Navigation Tabs */}
      <div className="mb-8">
        <nav className="flex space-x-1 bg-white p-1 rounded-xl shadow-sm">
          {[
            { key: 'overview', label: 'Beranda', icon: GraduationCap },
            { key: 'jobs', label: 'Lowongan Kerja', icon: Briefcase },
            { key: 'alumni', label: 'Alumni', icon: Users },
            { key: 'statistics', label: 'Statistik', icon: TrendingUp }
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
      {activeTab === 'alumni' && renderAlumni()}
      {activeTab === 'statistics' && renderStatistics()}
    </div>
  );
};

export default PublicInterface;