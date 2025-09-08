import React, { useState } from 'react';
import { User, Lock, ArrowLeft } from 'lucide-react';
import { User as UserType, UserRole } from '../App';

interface LoginFormProps {
  onLogin: (user: UserType) => void;
  onBack: () => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ onLogin, onBack }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('alumni');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Demo login - in real app, this would make API call
    const demoUsers: Record<UserRole, UserType> = {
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

export default LoginForm;