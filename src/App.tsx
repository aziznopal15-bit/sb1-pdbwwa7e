import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Briefcase, 
  Shield, 
  Globe, 
  GraduationCap, 
  Building, 
  BarChart3, 
  UserCheck,
  User,
  Lock,
  ArrowLeft,
  TrendingUp,
  MapPin,
  Calendar,
  Award,
  Phone,
  Mail,
  Edit3,
  BookOpen,
  Plus,
  Eye,
  Edit,
  DollarSign,
  Clock,
  FileText,
  Bell,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Download,
  Search,
  Filter,
  Home,
  LogOut
} from 'lucide-react';

export type UserRole = 'alumni' | 'company' | 'admin' | 'guest';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  verified?: boolean;
}

// Data Alumni
const alumniData = [
  {
    id: '1',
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
    thesis: 'Optimasi Proses Produksi dengan Lean Manufacturing',
    salary: 'Rp 8.500.000',
    workStatus: 'Bekerja',
    verified: true
  },
  {
    id: '2',
    name: 'Sari Wijaya',
    nim: '18511241015',
    graduationYear: '2022',
    currentJob: 'Quality Assurance Manager',
    company: 'PT. Unilever Indonesia',
    location: 'Surabaya',
    email: 'sari.wijaya@alumni.uny.ac.id',
    phone: '+62 813-7890-1234',
    linkedIn: 'linkedin.com/in/sariwijaya',
    gpa: '3.85',
    thesis: 'Implementasi Six Sigma dalam Pengendalian Kualitas',
    salary: 'Rp 12.000.000',
    workStatus: 'Bekerja',
    verified: true
  },
  {
    id: '3',
    name: 'Andi Pratama',
    nim: '17511241008',
    graduationYear: '2021',
    currentJob: 'Senior Process Engineer',
    company: 'ExxonMobil Indonesia',
    location: 'Batam',
    email: 'andi.pratama@alumni.uny.ac.id',
    phone: '+62 814-5678-9012',
    linkedIn: 'linkedin.com/in/andipratama',
    gpa: '3.92',
    thesis: 'Analisis Efisiensi Energi pada Sistem Produksi',
    salary: 'Rp 15.000.000',
    workStatus: 'Bekerja',
    verified: true
  },
  {
    id: '4',
    name: 'Maya Dewi',
    nim: '19511241010',
    graduationYear: '2023',
    currentJob: 'Production Planner',
    company: 'PT. Toyota Motor Manufacturing',
    location: 'Karawang',
    email: 'maya.dewi@alumni.uny.ac.id',
    phone: '+62 815-2345-6789',
    linkedIn: 'linkedin.com/in/mayadewi',
    gpa: '3.68',
    thesis: 'Perencanaan Produksi dengan Metode MRP',
    salary: 'Rp 9.500.000',
    workStatus: 'Bekerja',
    verified: false
  },
  {
    id: '5',
    name: 'Rizki Hakim',
    nim: '16511241022',
    graduationYear: '2020',
    currentJob: 'Founder & CEO',
    company: 'TechStart Indonesia',
    location: 'Yogyakarta',
    email: 'rizki.hakim@alumni.uny.ac.id',
    phone: '+62 816-9876-5432',
    linkedIn: 'linkedin.com/in/rizkihakim',
    gpa: '3.71',
    thesis: 'Sistem Informasi Manajemen Inventori Berbasis Web',
    salary: 'Rp 20.000.000',
    workStatus: 'Wirausaha',
    verified: true
  }
];

// Data Perusahaan
const companyData = [
  {
    id: '1',
    name: 'PT. Astra International',
    industry: 'Otomotif',
    location: 'Jakarta',
    employees: '5000+',
    website: 'www.astra.co.id',
    email: 'hr@astra.co.id',
    description: 'Perusahaan otomotif terkemuka di Indonesia dengan berbagai lini bisnis.',
    verified: true,
    jobsPosted: 5,
    totalApplications: 87
  },
  {
    id: '2',
    name: 'PT. Unilever Indonesia',
    industry: 'FMCG',
    location: 'Surabaya',
    employees: '1000-5000',
    website: 'www.unilever.co.id',
    email: 'recruitment@unilever.co.id',
    description: 'Perusahaan multinasional yang bergerak di bidang produk konsumen.',
    verified: true,
    jobsPosted: 3,
    totalApplications: 45
  },
  {
    id: '3',
    name: 'PT. Pertamina Hulu Energi',
    industry: 'Migas',
    location: 'Jakarta',
    employees: '1000-5000',
    website: 'www.phe.pertamina.com',
    email: 'career@phe.pertamina.com',
    description: 'Anak perusahaan Pertamina yang bergerak di bidang hulu migas.',
    verified: true,
    jobsPosted: 4,
    totalApplications: 62
  },
  {
    id: '4',
    name: 'PT. Teknologi Maju',
    industry: 'Teknologi',
    location: 'Bandung',
    employees: '500-1000',
    website: 'www.teknologimaju.com',
    email: 'hr@teknologimaju.com',
    description: 'Perusahaan teknologi yang fokus pada otomasi industri dan transformasi digital.',
    verified: false,
    jobsPosted: 2,
    totalApplications: 23
  }
];

// Data Lowongan Kerja
const jobData = [
  {
    id: '1',
    title: 'Industrial Engineer',
    company: 'PT. Astra International',
    companyId: '1',
    location: 'Jakarta',
    salary: 'Rp 8.000.000 - 12.000.000',
    type: 'Full Time',
    posted: '2024-01-15',
    deadline: '2024-02-15',
    description: 'Bertanggung jawab dalam optimasi proses produksi dan peningkatan efisiensi operasional.',
    requirements: [
      'S1 Teknik Industri dari universitas terakreditasi',
      'IPK minimal 3.25',
      'Pengalaman kerja minimal 1 tahun',
      'Menguasai software AutoCAD dan MS Office',
      'Memiliki kemampuan analisis yang baik'
    ],
    benefits: [
      'Gaji kompetitif sesuai pengalaman',
      'Tunjangan kesehatan dan keluarga',
      'Bonus kinerja tahunan',
      'Program pengembangan karir',
      'Cuti tahunan 12 hari'
    ],
    applications: 23,
    views: 145,
    status: 'Aktif'
  },
  {
    id: '2',
    title: 'Quality Control Specialist',
    company: 'PT. Unilever Indonesia',
    companyId: '2',
    location: 'Surabaya',
    salary: 'Rp 6.500.000 - 9.000.000',
    type: 'Full Time',
    posted: '2024-01-10',
    deadline: '2024-02-10',
    description: 'Melakukan kontrol kualitas produk dan memastikan standar kualitas terpenuhi.',
    requirements: [
      'S1 Teknik Industri atau Teknik Kimia',
      'IPK minimal 3.00',
      'Fresh graduate atau pengalaman 1-2 tahun',
      'Memahami sistem manajemen kualitas ISO 9001',
      'Detail oriented dan teliti'
    ],
    benefits: [
      'Gaji pokok + tunjangan',
      'BPJS Kesehatan dan Ketenagakerjaan',
      'Training dan sertifikasi',
      'Meal allowance',
      'Transport allowance'
    ],
    applications: 17,
    views: 98,
    status: 'Aktif'
  },
  {
    id: '3',
    title: 'Production Manager',
    company: 'PT. Toyota Motor Manufacturing',
    companyId: '3',
    location: 'Karawang',
    salary: 'Rp 15.000.000 - 20.000.000',
    type: 'Full Time',
    posted: '2024-01-08',
    deadline: '2024-02-08',
    description: 'Memimpin tim produksi dan bertanggung jawab terhadap pencapaian target produksi.',
    requirements: [
      'S1 Teknik Industri dengan pengalaman minimal 5 tahun',
      'Pengalaman sebagai supervisor/manager minimal 3 tahun',
      'Menguasai lean manufacturing dan kaizen',
      'Leadership dan communication skills yang baik',
      'Bersedia bekerja shift'
    ],
    benefits: [
      'Gaji manager level',
      'Bonus tahunan 2-4 bulan gaji',
      'Asuransi kesehatan keluarga',
      'Company car atau transport allowance',
      'Housing allowance'
    ],
    applications: 31,
    views: 187,
    status: 'Aktif'
  },
  {
    id: '4',
    title: 'Process Improvement Analyst',
    company: 'PT. Pertamina Hulu Energi',
    companyId: '3',
    location: 'Jakarta',
    salary: 'Rp 10.000.000 - 14.000.000',
    type: 'Full Time',
    posted: '2024-01-12',
    deadline: '2024-02-12',
    description: 'Menganalisis dan mengoptimalkan proses bisnis untuk meningkatkan efisiensi operasional.',
    requirements: [
      'S1 Teknik Industri IPK minimal 3.50',
      'Pengalaman 2-4 tahun di bidang process improvement',
      'Menguasai Six Sigma (Green Belt preferred)',
      'Familiar dengan tools seperti Minitab, Visio',
      'Analytical thinking dan problem solving'
    ],
    benefits: [
      'Gaji kompetitif + bonus',
      'Medical coverage untuk keluarga',
      'Retirement plan',
      'Professional development program',
      'Flexible working arrangement'
    ],
    applications: 19,
    views: 112,
    status: 'Aktif'
  },
  {
    id: '5',
    title: 'Supply Chain Coordinator',
    company: 'PT. Teknologi Maju',
    companyId: '4',
    location: 'Bandung',
    salary: 'Rp 7.000.000 - 10.000.000',
    type: 'Full Time',
    posted: '2024-01-14',
    deadline: '2024-02-14',
    description: 'Mengelola koordinasi supply chain dan memastikan kelancaran rantai pasok.',
    requirements: [
      'S1 Teknik Industri atau Manajemen Logistik',
      'Fresh graduate atau pengalaman 1-2 tahun',
      'Memahami konsep supply chain management',
      'Menguasai Excel advanced dan ERP system',
      'Komunikasi yang baik dengan supplier'
    ],
    benefits: [
      'Gaji sesuai standar industri',
      'Health insurance',
      'Annual leave 12 days',
      'Training dan workshop',
      'Career development path'
    ],
    applications: 14,
    views: 76,
    status: 'Aktif'
  }
];

// Data Tracer Study
const tracerStudyData = [
  {
    alumniId: '1',
    alumniName: 'Budi Santoso',
    responses: {
      jobSearchDuration: '< 3 bulan',
      jobRelevance: 5,
      salaryRange: 'Rp 8.000.000 - 12.000.000',
      workLocation: 'Jakarta',
      companyType: 'BUMN',
      suggestions: 'Perbanyak praktikum industri dan kerjasama dengan perusahaan',
      curriculumRating: 4,
      skillsNeeded: ['Lean Manufacturing', 'Project Management', 'Data Analysis'],
      overallSatisfaction: 5
    },
    submittedAt: '2024-01-10'
  },
  {
    alumniId: '2',
    alumniName: 'Sari Wijaya',
    responses: {
      jobSearchDuration: '3-6 bulan',
      jobRelevance: 4,
      salaryRange: 'Rp 12.000.000 - 16.000.000',
      workLocation: 'Surabaya',
      companyType: 'Multinasional',
      suggestions: 'Tambahkan mata kuliah tentang quality management dan sertifikasi',
      curriculumRating: 4,
      skillsNeeded: ['Six Sigma', 'Quality Control', 'Statistical Analysis'],
      overallSatisfaction: 4
    },
    submittedAt: '2024-01-08'
  },
  {
    alumniId: '3',
    alumniName: 'Andi Pratama',
    responses: {
      jobSearchDuration: '< 3 bulan',
      jobRelevance: 5,
      salaryRange: '> Rp 16.000.000',
      workLocation: 'Batam',
      companyType: 'Multinasional',
      suggestions: 'Kurikulum sudah baik, pertahankan focus pada teknologi terbaru',
      curriculumRating: 5,
      skillsNeeded: ['Process Engineering', 'Energy Management', 'Automation'],
      overallSatisfaction: 5
    },
    submittedAt: '2024-01-05'
  }
];

// Header Component
const Header: React.FC<{
  user: User | null;
  onLogout: () => void;
  onNavigateToLogin: () => void;
  onNavigateHome: () => void;
}> = ({ user, onLogout, onNavigateToLogin, onNavigateHome }) => {
  return (
    <header className="bg-white shadow-sm border-b-2 border-blue-600">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <button 
            onClick={onNavigateHome}
            className="flex items-center gap-3 hover:opacity-80 transition-opacity"
          >
            <div className="bg-blue-600 text-white p-2 rounded-lg">
              <GraduationCap className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">SIMANTIK</h1>
              <p className="text-sm text-gray-600">Sistem Manajemen Alumni TI UNY</p>
            </div>
          </button>

          <div className="flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-lg">
                  <User className="h-4 w-4 text-gray-600" />
                  <span className="text-sm font-medium">{user.name}</span>
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full capitalize">
                    {user.role}
                  </span>
                </div>
                <button
                  onClick={onLogout}
                  className="flex items-center gap-2 bg-red-100 text-red-700 px-4 py-2 rounded-lg hover:bg-red-200 transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <button
                  onClick={onNavigateHome}
                  className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors"
                >
                  <Home className="h-4 w-4" />
                  Beranda
                </button>
                <button
                  onClick={onNavigateToLogin}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  Masuk
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

// Login Form Component
const LoginForm: React.FC<{
  onLogin: (user: User) => void;
  onBack: () => void;
}> = ({ onLogin, onBack }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('alumni');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const demoUsers: Record<UserRole, User> = {
      alumni: {
        id: '1',
        name: 'Budi Santoso',
        email: 'budi@alumni.uny.ac.id',
        role: 'alumni',
        verified: true
      },
      company: {
        id: '2',
        name: 'PT. Teknologi Maju',
        email: 'hr@teknologimaju.com',
        role: 'company',
        verified: true
      },
      admin: {
        id: '3',
        name: 'Admin TI UNY',
        email: 'admin@ti.uny.ac.id',
        role: 'admin'
      },
      guest: {
        id: '4',
        name: 'Guest',
        email: 'guest@example.com',
        role: 'guest'
      }
    };

    onLogin(demoUsers[role]);
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="flex items-center gap-2 mb-6">
          <button
            onClick={onBack}
            className="text-gray-500 hover:text-gray-700"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h2 className="text-2xl font-bold text-gray-800">Masuk ke SIMANTIK</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-2">
              Masuk Sebagai
            </label>
            <select
              id="role"
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="alumni">Alumni</option>
              <option value="company">Perusahaan</option>
              <option value="admin">Administrator</option>
            </select>
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Masukkan email Anda"
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Masukkan password Anda"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Masuk
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-gray-200">
          <p className="text-center text-sm text-gray-600">
            Belum punya akun?{' '}
            <span className="text-blue-600 hover:text-blue-700 cursor-pointer font-medium">
              Daftar sebagai Alumni
            </span>
          </p>
        </div>

        <div className="mt-4 bg-gray-50 p-4 rounded-lg">
          <h3 className="font-medium text-gray-800 mb-2">Demo Login:</h3>
          <p className="text-sm text-gray-600">
            Pilih role dan klik "Masuk" untuk demo. Email dan password bisa diisi apa saja.
          </p>
        </div>
      </div>
    </div>
  );
};

// Public Interface Component
const PublicInterface: React.FC<{
  onNavigateToLogin: () => void;
}> = ({ onNavigateToLogin }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'jobs' | 'alumni' | 'statistics'>('overview');

  const renderOverview = () => (
    <div className="space-y-12">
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

      <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { icon: Users, label: 'Total Alumni', value: alumniData.length.toString(), color: 'bg-blue-500' },
          { icon: Building, label: 'Perusahaan Partner', value: companyData.length.toString(), color: 'bg-green-500' },
          { icon: Briefcase, label: 'Lowongan Tersedia', value: jobData.length.toString(), color: 'bg-purple-500' },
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
        {jobData.slice(0, 3).map((job) => (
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
    </div>
  );

  const renderAlumni = () => (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">Alumni Berprestasi</h2>
      
      <div className="grid gap-6">
        {alumniData.filter(alumni => alumni.verified).slice(0, 3).map((alumni) => (
          <div key={alumni.id} className="bg-white p-6 rounded-xl shadow-lg">
            <div className="flex items-start gap-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center">
                <Users className="h-8 w-8 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{alumni.name}</h3>
                <p className="text-gray-600 mb-1">Lulusan {alumni.graduationYear} • NIM: {alumni.nim}</p>
                <p className="text-blue-600 font-medium mb-1">{alumni.currentJob}</p>
                <p className="text-gray-600 mb-3">{alumni.company}</p>
                <div className="bg-yellow-50 border border-yellow-200 p-3 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-yellow-600" />
                    <span className="text-yellow-800 font-medium">Informasi Akademik</span>
                  </div>
                  <p className="text-yellow-700 mt-1">IPK: {alumni.gpa} • {alumni.thesis}</p>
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
          <h3 className="text-xl font-semibold mb-4">Status Pekerjaan Alumni</h3>
          <div className="space-y-3">
            {[
              { status: 'Bekerja di Industri', count: alumniData.filter(a => a.workStatus === 'Bekerja').length, percentage: 80 },
              { status: 'Wirausaha', count: alumniData.filter(a => a.workStatus === 'Wirausaha').length, percentage: 20 },
              { status: 'Melanjutkan Studi', count: 0, percentage: 0 },
              { status: 'Lainnya', count: 0, percentage: 0 }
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

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-xl font-semibold mb-4">Distribusi Lokasi Kerja</h3>
          <div className="space-y-3">
            {[
              { location: 'Jakarta', count: 2 },
              { location: 'Surabaya', count: 1 },
              { location: 'Batam', count: 1 },
              { location: 'Karawang', count: 1 },
              { location: 'Yogyakarta', count: 1 }
            ].map((data, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="font-medium">{data.location}</span>
                <span className="text-gray-600">{data.count} alumni</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-xl font-semibold mb-4">Perusahaan Tempat Bekerja</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {alumniData.filter(a => a.verified).map((alumni, index) => (
            <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="bg-blue-100 w-10 h-10 rounded-full flex items-center justify-center">
                <Building className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-800">{alumni.company}</h4>
                <p className="text-sm text-gray-600">{alumni.name} - {alumni.currentJob}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto">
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

      {activeTab === 'overview' && renderOverview()}
      {activeTab === 'jobs' && renderJobs()}
      {activeTab === 'alumni' && renderAlumni()}
      {activeTab === 'statistics' && renderStatistics()}
    </div>
  );
};

// Alumni Dashboard Component
const AlumniDashboard: React.FC<{ user: User }> = ({ user }) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'jobs' | 'tracer' | 'network'>('profile');
  const [isEditingProfile, setIsEditingProfile] = useState(false);

  const currentAlumni = alumniData.find(a => a.id === user.id) || alumniData[0];
  const appliedJobs = jobData.slice(0, 2);
  const networkConnections = alumniData.filter(a => a.id !== user.id).slice(0, 3);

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
                <h2 className="text-2xl font-bold">{currentAlumni.name}</h2>
                <p className="opacity-90">NIM: {currentAlumni.nim}</p>
                <p className="opacity-90">Lulusan {currentAlumni.graduationYear}</p>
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
                    <p className="font-medium">{currentAlumni.currentJob}</p>
                    <p className="text-gray-600 text-sm">{currentAlumni.company}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-gray-500" />
                  <span>{currentAlumni.location}</span>
                </div>
                <div className="flex items-center gap-3">
                  <DollarSign className="h-5 w-5 text-gray-500" />
                  <span>{currentAlumni.salary}</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Kontak</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-gray-500" />
                  <span>{currentAlumni.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-gray-500" />
                  <span>{currentAlumni.phone}</span>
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
                  <p className="text-2xl font-bold text-blue-600">{currentAlumni.gpa}</p>
                </div>
              </div>
              <div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <BookOpen className="h-5 w-5 text-green-600" />
                    <span className="font-medium">Tugas Akhir</span>
                  </div>
                  <p className="text-sm text-gray-700">{currentAlumni.thesis}</p>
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
                    Dilamar pada {job.posted}
                  </p>
                </div>
                <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">
                  Under Review
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold mb-4">Rekomendasi Lowongan</h3>
        <div className="space-y-4">
          {jobData.slice(2, 4).map((job) => (
            <div key={job.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <h4 className="font-semibold text-gray-800">{job.title}</h4>
              <p className="text-gray-600 flex items-center gap-1 mt-1">
                <Building className="h-4 w-4" />
                {job.company}
              </p>
              <p className="text-green-600 font-medium mt-2">{job.salary}</p>
              <button className="mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                Lihat Detail
              </button>
            </div>
          ))}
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
          <div className="border-b border-gray-200 pb-6">
            <h4 className="font-medium text-gray-800 mb-3">Berapa lama Anda mencari pekerjaan pertama setelah lulus?</h4>
            <div className="space-y-2">
              {['< 3 bulan', '3-6 bulan', '6-12 bulan', '> 12 bulan'].map((option, index) => (
                <label key={index} className="flex items-center gap-2">
                  <input type="radio" name="jobSearch" className="text-blue-600" />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="border-b border-gray-200 pb-6">
            <h4 className="font-medium text-gray-800 mb-3">Seberapa relevan pekerjaan Anda dengan program studi?</h4>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((num) => (
                <label key={num} className="flex flex-col items-center gap-1">
                  <input type="radio" name="relevance" className="text-blue-600" />
                  <span className="text-sm">{num}</span>
                </label>
              ))}
              <div className="ml-4 text-sm text-gray-600">
                <span>1 = Tidak Relevan, 5 = Sangat Relevan</span>
              </div>
            </div>
          </div>

          <div className="border-b border-gray-200 pb-6">
            <h4 className="font-medium text-gray-800 mb-3">Apa saran Anda untuk pengembangan kurikulum?</h4>
            <textarea
              rows={3}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Tuliskan saran Anda..."
            />
          </div>
          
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
                  <p className="text-gray-600">Angkatan {connection.graduationYear}</p>
                  <p className="text-sm text-blue-600">{connection.currentJob}</p>
                  <p className="text-xs text-gray-500">{connection.company}</p>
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

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Profile Lengkap', value: '85%', icon: User, color: 'bg-blue-500' },
          { label: 'Lamaran Aktif', value: '2', icon: Briefcase, color: 'bg-green-500' },
          { label: 'Network', value: networkConnections.length.toString(), icon: Users, color: 'bg-purple-500' },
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

      <div className="mb-8">
        <nav className="flex space-x-1 bg-white p-1 rounded-xl shadow-sm">
          {[
            { key: 'profile', label: 'Profil', icon: User },
            { key: 'jobs', label: 'Lowongan', icon: Briefcase },
            { key: 'tracer', label: 'Tracer Study', icon: FileText },
            { key: 'network', label: 'Network', icon: Users }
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

      {activeTab === 'profile' && renderProfile()}
      {activeTab === 'jobs' && renderJobs()}
      {activeTab === 'tracer' && renderTracer()}
      {activeTab === 'network' && renderNetwork()}
    </div>
  );
};

// Company Dashboard Component
const CompanyDashboard: React.FC<{ user: User }> = ({ user }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'jobs' | 'candidates' | 'analytics'>('overview');
  const [showCreateJob, setShowCreateJob] = useState(false);

  const currentCompany = companyData.find(c => c.id === user.id) || companyData[0];
  const companyJobs = jobData.filter(job => job.companyId === currentCompany.id);
  const candidates = alumniData.slice(0, 3);

  const renderOverview = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center">
              <Building className="h-8 w-8 text-blue-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">{currentCompany.name}</h2>
              <p className="text-gray-600">{currentCompany.industry}</p>
              <p className="text-sm text-gray-500">{currentCompany.location} • {currentCompany.employees} karyawan</p>
            </div>
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
            <Edit className="h-4 w-4" />
            Edit Profile
          </button>
        </div>
        
        <p className="text-gray-700 mb-4">{currentCompany.description}</p>
        <a href={`https://${currentCompany.website}`} className="text-blue-600 hover:underline">
          {currentCompany.website}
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
              <p className="text-2xl font-bold text-green-600">{companyJobs.length}</p>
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
                {companyJobs.reduce((total, job) => total + job.applications, 0)}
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
                {companyJobs.reduce((total, job) => total + job.views, 0)}
              </p>
            </div>
          </div>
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
        {companyJobs.map((job) => (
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
                  <User className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">{candidate.name}</h3>
                  <p className="text-gray-600">Lulusan {candidate.graduationYear} • IPK: {candidate.gpa}</p>
                  <p className="text-sm text-gray-500">
                    {candidate.currentJob} di {candidate.company}
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                  Under Review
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
          <h3 className="text-lg font-semibold mb-4">Tren Aplikasi</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span>Bulan Ini</span>
              <span className="font-bold text-blue-600">
                {companyJobs.reduce((total, job) => total + job.applications, 0)} aplikasi
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span>Bulan Lalu</span>
              <span className="font-bold text-gray-600">35 aplikasi</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Pertumbuhan</span>
              <span className="font-bold text-green-600">+14%</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Lowongan Terpopuler</h3>
          <div className="space-y-3">
            {companyJobs.map((job, index) => (
              <div key={job.id} className="flex justify-between items-center">
                <span className="truncate">{job.title}</span>
                <span className="font-bold text-blue-600">{job.applications} apps</span>
              </div>
            ))}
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

      {activeTab === 'overview' && renderOverview()}
      {activeTab === 'jobs' && renderJobs()}
      {activeTab === 'candidates' && renderCandidates()}
      {activeTab === 'analytics' && renderAnalytics()}
    </div>
  );
};

// Admin Dashboard Component
const AdminDashboard: React.FC<{ user: User }> = ({ user }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'alumni' | 'companies' | 'reports'>('overview');

  const pendingAlumni = alumniData.filter(a => !a.verified);
  const pendingCompanies = companyData.filter(c => !c.verified);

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
              <p className="text-2xl font-bold text-blue-600">{alumniData.length}</p>
            </div>
          </div>
          <div className="text-sm text-gray-600">
            <span className="text-green-600 font-medium">{alumniData.filter(a => a.verified).length}</span> terverifikasi
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center">
              <Building className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">Perusahaan Partner</h3>
              <p className="text-2xl font-bold text-green-600">{companyData.length}</p>
            </div>
          </div>
          <div className="text-sm text-gray-600">
            <span className="text-green-600 font-medium">{companyData.filter(c => c.verified).length}</span> terverifikasi
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center">
              <FileText className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">Tracer Study</h3>
              <p className="text-2xl font-bold text-purple-600">{tracerStudyData.length}</p>
            </div>
          </div>
          <div className="text-sm text-gray-600">
            Response rate: <span className="text-green-600 font-medium">60%</span>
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
                  Pekerjaan
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {alumniData.map((alumni) => (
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
                    <div className="text-sm text-gray-900">{alumni.currentJob}</div>
                    <div className="text-sm text-gray-500">{alumni.company}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      alumni.verified 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {alumni.verified ? 'Verified' : 'Pending'}
                    </span>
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
                  Lokasi
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Lowongan
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {companyData.map((company) => (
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
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {company.location}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      company.verified 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {company.verified ? 'Verified' : 'Pending'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {company.jobsPosted}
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
              <span className="font-bold text-green-600">60%</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Employment Rate</span>
              <span className="font-bold text-blue-600">100%</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Relevant Job Match</span>
              <span className="font-bold text-purple-600">90%</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Average Salary</span>
              <span className="font-bold text-orange-600">Rp 11.2M</span>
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
                <span className="text-sm">80%</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span>Entrepreneurship</span>
              <div className="flex items-center gap-2">
                <div className="bg-gray-200 w-32 h-2 rounded-full">
                  <div className="bg-green-600 w-6 h-2 rounded-full"></div>
                </div>
                <span className="text-sm">20%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold mb-4">Data Tracer Study</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Alumni</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Durasi Cari Kerja</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Relevansi</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Gaji</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Lokasi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {tracerStudyData.map((data, index) => (
                <tr key={index}>
                  <td className="px-4 py-2 text-sm">{data.alumniName}</td>
                  <td className="px-4 py-2 text-sm">{data.responses.jobSearchDuration}</td>
                  <td className="px-4 py-2 text-sm">{data.responses.jobRelevance}/5</td>
                  <td className="px-4 py-2 text-sm">{data.responses.salaryRange}</td>
                  <td className="px-4 py-2 text-sm">{data.responses.workLocation}</td>
                </tr>
              ))}
            </tbody>
          </table>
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

      {(pendingAlumni.length > 0 || pendingCompanies.length > 0) && (
        <div className="mb-6 bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-yellow-600" />
            <span className="font-medium text-yellow-800">
              {pendingAlumni.length + pendingCompanies.length} verifikasi menunggu approval
            </span>
          </div>
        </div>
      )}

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

      {activeTab === 'overview' && renderOverview()}
      {activeTab === 'alumni' && renderAlumni()}
      {activeTab === 'companies' && renderCompanies()}
      {activeTab === 'reports' && renderReports()}
    </div>
  );
};

// Main App Component
function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<string>('public');

  useEffect(() => {
    const storedUser = localStorage.getItem('simantik_user');
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
      setCurrentView(JSON.parse(storedUser).role);
    }
  }, []);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setCurrentView(user.role);
    localStorage.setItem('simantik_user', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('public');
    localStorage.removeItem('simantik_user');
  };

  const renderMainContent = () => {
    if (currentView === 'login') {
      return <LoginForm onLogin={handleLogin} onBack={() => setCurrentView('public')} />;
    }

    switch (currentUser?.role) {
      case 'alumni':
        return <AlumniDashboard user={currentUser} />;
      case 'company':
        return <CompanyDashboard user={currentUser} />;
      case 'admin':
        return <AdminDashboard user={currentUser} />;
      default:
        return <PublicInterface onNavigateToLogin={() => setCurrentView('login')} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <Header 
        user={currentUser} 
        onLogout={handleLogout}
        onNavigateToLogin={() => setCurrentView('login')}
        onNavigateHome={() => setCurrentView('public')}
      />
      
      <main className="container mx-auto px-4 py-8">
        {renderMainContent()}
      </main>

      <footer className="bg-gray-800 text-white py-8 mt-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <GraduationCap className="h-6 w-6" />
                SIMANTIK
              </h3>
              <p className="text-gray-300">
                Sistem Informasi Manajemen Alumni Teknik Industri UNY - 
                Menghubungkan alumni, mahasiswa, dan industri.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Kontak</h4>
              <p className="text-gray-300">
                Program Studi Teknik Industri<br />
                Universitas Negeri Yogyakarta<br />
                Jl. Colombo No. 1, Karangmalang<br />
                Email: ti@uny.ac.id
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Statistik</h4>
              <div className="space-y-2 text-gray-300">
                <p>Alumni Terdaftar: {alumniData.length}</p>
                <p>Perusahaan Partner: {companyData.length}</p>
                <p>Lowongan Aktif: {jobData.length}</p>
                <p>Tracer Study: {tracerStudyData.length} responses</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-400">
            <p>&copy; 2025 SIMANTIK - Program Studi Teknik Industri UNY. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;