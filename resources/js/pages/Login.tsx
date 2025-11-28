import React, { useState } from 'react';
import { User, Lock, AlertCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface LoginProps {
  onLogin: (username: string, userDetails: any) => void;
}

// System users - password is their phone number without spaces/special characters
const systemUsers = [
  {
    id: 1,
    username: 'admin',
    fullName: 'John Doe',
    email: 'john.doe@haratan.com.sg',
    phone: '+65 9123 4567',
    password: '6591234567', // Phone without spaces/special chars
    userGroup: 'Administrator',
    location: 'L001 - Main Office',
    isActive: true,
  },
  {
    id: 2,
    username: 'manager1',
    fullName: 'Sarah Lee',
    email: 'sarah.lee@haratan.com.sg',
    phone: '+65 9234 5678',
    password: '6592345678',
    userGroup: 'Manager',
    location: 'L001 - Main Office',
    isActive: true,
  },
  {
    id: 3,
    username: 'operator1',
    fullName: 'Michael Tan',
    email: 'michael.tan@haratan.com.sg',
    phone: '+65 9345 6789',
    password: '6593456789',
    userGroup: 'Operator',
    location: 'L002 - Branch A',
    isActive: true,
  },
  {
    id: 4,
    username: 'viewer1',
    fullName: 'Emily Wong',
    email: 'emily.wong@haratan.com.sg',
    phone: '+65 9456 7890',
    password: '6594567890',
    userGroup: 'Viewer',
    location: 'L001 - Main Office',
    isActive: true,
  },
  {
    id: 5,
    username: 'operator2',
    fullName: 'David Chen',
    email: 'david.chen@haratan.com.sg',
    phone: '+65 9567 8901',
    password: '6595678901',
    userGroup: 'Operator',
    location: 'L003 - Branch B',
    isActive: false,
  },
];

export default function LoginPage({ onLogin }: LoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate a small delay for authentication
    setTimeout(() => {
      const user = systemUsers.find(
        (u) => u.username.toLowerCase() === username.toLowerCase()
      );

      if (!user) {
        setError('Invalid username or password');
        setIsLoading(false);
        return;
      }

      if (!user.isActive) {
        setError('Account is inactive. Please contact administrator.');
        setIsLoading(false);
        return;
      }

      // Check password (phone number without spaces/special chars)
      const cleanPassword = password.replace(/[\s\-\+]/g, '');
      if (cleanPassword !== user.password) {
        setError('Invalid username or password');
        setIsLoading(false);
        return;
      }

      // Successful login
      setIsLoading(false);
      onLogin(username, user);
    }, 800);
  };

  const handleQuickLogin = () => {
    setUsername('admin');
    setPassword('6591234567');
    setError('');
    setIsLoading(true);

    // Simulate a small delay for authentication
    setTimeout(() => {
      const user = systemUsers[0]; // Admin user
      setIsLoading(false);
      onLogin('admin', user);
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-[#1a2847] via-[#2d4575] to-[#1a2847]">
      {/* Animated background circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl animate-pulse delay-700"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-3xl"></div>
      </div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md px-6">
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8">
          {/* Logo/Brand */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center mb-4">
              <img 
                src={'/logo.png'} 
                alt="Haratan Servicing Logo" 
                className="h-20 w-auto object-contain"
              />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Haratan Servicing Pte Ltd</h1>
            <p className="text-sm text-gray-600">FinanceHub Collections Platform</p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <Alert variant="destructive" className="bg-red-50 border-red-200">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="space-y-2">
              <Label htmlFor="username" className="text-gray-700">
                User Name
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-500 w-5 h-5" />
                <Input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your username"
                  className="pl-11 h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  required
                  disabled={isLoading}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-700">
                Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-500 w-5 h-5" />
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="pl-11 h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  required
                  disabled={isLoading}
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Password is your phone number
              </p>
            </div>

            <Button
              type="submit"
              className="w-full h-12 bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white shadow-lg hover:shadow-xl transition-all duration-200"
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Logging in...
                </span>
              ) : (
                'LOGIN'
              )}
            </Button>
          </form>

          {/* Footer */}
          <div className="mt-8 text-center">
            <p className="text-xs text-gray-500">Powered by</p>
            <p className="text-xs text-gray-600 font-medium">Haratan Servicing Pte Ltd</p>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-6 text-center">
          <p className="text-xs text-blue-100">
            © 2024 Haratan Servicing Pte Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}