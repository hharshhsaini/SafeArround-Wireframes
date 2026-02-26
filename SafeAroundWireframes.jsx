import React, { useState } from 'react';
import { AlertCircle, MapPin, Shield, Users, Bell, Settings, Phone, Navigation, Radio, Clock, ChevronRight, Search, Menu, X, CheckCircle, AlertTriangle } from 'lucide-react';

// Design System Constants
const COLORS = {
  primary: '#D32F2F',      // Emergency Red
  secondary: '#1976D2',    // Trust Blue
  success: '#388E3C',      // Safe Green
  warning: '#F57C00',      // Caution Orange
  danger: '#C62828',       // Critical Red
  gray: {
    50: '#FAFAFA',
    100: '#F5F5F5',
    200: '#EEEEEE',
    300: '#E0E0E0',
    400: '#BDBDBD',
    500: '#9E9E9E',
    600: '#757575',
    700: '#616161',
    800: '#424242',
    900: '#212121'
  }
};

// Utility Components
const Button = ({ children, variant = 'primary', size = 'md', icon, fullWidth, ...props }) => {
  const baseClasses = 'font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2';
  
  const variants = {
    primary: 'bg-red-600 text-white hover:bg-red-700 active:scale-95 shadow-lg',
    secondary: 'bg-blue-600 text-white hover:bg-blue-700 active:scale-95 shadow-lg',
    outline: 'border-2 border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50',
    ghost: 'text-gray-700 hover:bg-gray-100',
    danger: 'bg-red-700 text-white hover:bg-red-800 shadow-lg'
  };
  
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  };
  
  return (
    <button 
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''}`}
      {...props}
    >
      {icon && <span>{icon}</span>}
      {children}
    </button>
  );
};

const Input = ({ label, icon, error, ...props }) => (
  <div className="flex flex-col gap-2">
    {label && <label className="text-sm font-semibold text-gray-700">{label}</label>}
    <div className="relative">
      {icon && (
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
          {icon}
        </div>
      )}
      <input
        className={`w-full px-4 ${icon ? 'pl-12' : ''} py-3 rounded-lg border-2 ${
          error ? 'border-red-500' : 'border-gray-200'
        } focus:border-blue-500 focus:outline-none transition-colors`}
        {...props}
      />
    </div>
    {error && <span className="text-sm text-red-600">{error}</span>}
  </div>
);

const Card = ({ children, className = '' }) => (
  <div className={`bg-white rounded-xl shadow-md p-6 ${className}`}>
    {children}
  </div>
);

// 1. Splash Screen
const SplashScreen = () => (
  <div className="h-screen w-full bg-gradient-to-br from-red-600 via-red-700 to-red-900 flex items-center justify-center">
    <div className="text-center space-y-8 animate-fade-in">
      <div className="relative">
        <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center mx-auto shadow-2xl">
          <Shield className="w-20 h-20 text-red-600" strokeWidth={2} />
        </div>
        <div className="absolute inset-0 w-32 h-32 mx-auto rounded-full border-4 border-white/30 animate-pulse"></div>
      </div>
      <div>
        <h1 className="text-5xl font-bold text-white tracking-tight">SafeAround</h1>
        <p className="text-red-100 text-lg mt-2">Your Personal Safety Network</p>
      </div>
      <div className="flex justify-center">
        <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
      </div>
    </div>
  </div>
);

// 2. Login Screen
const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="flex-1 flex flex-col justify-center px-6 py-12">
        <div className="max-w-md w-full mx-auto space-y-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-red-600 rounded-full mb-4">
              <Shield className="w-12 h-12 text-white" strokeWidth={2} />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Welcome Back</h2>
            <p className="mt-2 text-gray-600">Sign in to access your safety network</p>
          </div>

          <Card>
            <form className="space-y-6">
              <Input
                label="Email Address"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              
              <Input
                label="Password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4 text-red-600 rounded" />
                  <span className="text-sm text-gray-600">Remember me</span>
                </label>
                <a href="#" className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                  Forgot password?
                </a>
              </div>

              <Button variant="primary" fullWidth size="lg">
                Sign In
              </Button>
            </form>
          </Card>

          <div className="text-center">
            <p className="text-gray-600">
              Don't have an account?{' '}
              <a href="#" className="text-blue-600 hover:text-blue-700 font-semibold">
                Sign Up
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// 3. Signup Screen
const SignupScreen = () => (
  <div className="min-h-screen bg-gray-50 flex flex-col">
    <div className="flex-1 flex flex-col justify-center px-6 py-12">
      <div className="max-w-md w-full mx-auto space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900">Create Account</h2>
          <p className="mt-2 text-gray-600">Join the safety community</p>
        </div>

        <Card>
          <form className="space-y-5">
            <Input
              label="Full Name"
              placeholder="John Doe"
            />
            
            <Input
              label="Email Address"
              type="email"
              placeholder="you@example.com"
            />

            <Input
              label="Phone Number"
              type="tel"
              placeholder="+1 (555) 000-0000"
            />
            
            <Input
              label="Password"
              type="password"
              placeholder="Minimum 8 characters"
            />

            <Input
              label="Confirm Password"
              type="password"
              placeholder="Re-enter password"
            />

            <div className="pt-2">
              <label className="flex items-start gap-3">
                <input type="checkbox" className="w-5 h-5 text-red-600 rounded mt-0.5" />
                <span className="text-sm text-gray-600">
                  I agree to the <a href="#" className="text-blue-600 hover:underline">Terms of Service</a> and{' '}
                  <a href="#" className="text-blue-600 hover:underline">Privacy Policy</a>
                </span>
              </label>
            </div>

            <Button variant="primary" fullWidth size="lg">
              Create Account
            </Button>
          </form>
        </Card>

        <div className="text-center">
          <p className="text-gray-600">
            Already have an account?{' '}
            <a href="#" className="text-blue-600 hover:text-blue-700 font-semibold">
              Sign In
            </a>
          </p>
        </div>
      </div>
    </div>
  </div>
);

// 4. Map Dashboard (Main Screen)
const MapDashboard = () => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* Top Bar */}
      <div className="bg-white shadow-md px-4 py-3 flex items-center justify-between z-10">
        <button className="p-2 hover:bg-gray-100 rounded-lg">
          <Menu className="w-6 h-6 text-gray-700" />
        </button>
        
        <div className="flex-1 max-w-xl mx-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none"
            />
          </div>
        </div>

        <button className="p-2 hover:bg-gray-100 rounded-lg relative">
          <Bell className="w-6 h-6 text-gray-700" />
          <span className="absolute top-1 right-1 w-3 h-3 bg-red-600 rounded-full border-2 border-white"></span>
        </button>
      </div>

      {/* Map Area */}
      <div className="flex-1 relative bg-gradient-to-br from-blue-50 to-green-50">
        {/* Map Placeholder */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center space-y-4">
            <MapPin className="w-16 h-16 text-blue-600 mx-auto" />
            <div>
              <p className="text-xl font-semibold text-gray-700">Interactive Map View</p>
              <p className="text-gray-500">Heatmap overlay showing crime density</p>
            </div>
          </div>
        </div>

        {/* Heatmap Legend */}
        <div className="absolute top-4 left-4 bg-white rounded-lg shadow-lg p-4 space-y-2">
          <p className="text-sm font-semibold text-gray-700">Crime Density</p>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-green-500"></div>
              <span className="text-xs text-gray-600">Safe</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-yellow-500"></div>
              <span className="text-xs text-gray-600">Caution</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-orange-500"></div>
              <span className="text-xs text-gray-600">Risky</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-red-600"></div>
              <span className="text-xs text-gray-600">Danger</span>
            </div>
          </div>
        </div>

        {/* Current Location Indicator */}
        <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-3 flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-600 rounded-full animate-pulse"></div>
          <span className="text-sm font-medium text-gray-700">Live Location</span>
        </div>

        {/* Quick Stats */}
        <div className="absolute bottom-32 left-4 right-4 grid grid-cols-3 gap-3">
          <div className="bg-white rounded-lg shadow-md p-3 text-center">
            <p className="text-2xl font-bold text-green-600">95%</p>
            <p className="text-xs text-gray-600">Safety Score</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-3 text-center">
            <p className="text-2xl font-bold text-blue-600">24</p>
            <p className="text-xs text-gray-600">Nearby Users</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-3 text-center">
            <p className="text-2xl font-bold text-orange-600">3</p>
            <p className="text-xs text-gray-600">Recent Alerts</p>
          </div>
        </div>

        {/* Emergency SOS Button */}
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2">
          <button className="relative w-20 h-20 bg-red-600 hover:bg-red-700 rounded-full shadow-2xl flex items-center justify-center transition-all active:scale-95 group">
            <AlertCircle className="w-10 h-10 text-white animate-pulse" strokeWidth={3} />
            <div className="absolute inset-0 rounded-full border-4 border-red-400 animate-ping"></div>
          </button>
          <p className="text-center mt-2 text-sm font-bold text-red-600">SOS</p>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="bg-white border-t border-gray-200 px-6 py-3">
        <div className="flex items-center justify-around">
          <button className="flex flex-col items-center gap-1 text-blue-600">
            <MapPin className="w-6 h-6" />
            <span className="text-xs font-medium">Map</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-400 hover:text-gray-600">
            <Navigation className="w-6 h-6" />
            <span className="text-xs font-medium">Routes</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-400 hover:text-gray-600">
            <Users className="w-6 h-6" />
            <span className="text-xs font-medium">Contacts</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-400 hover:text-gray-600">
            <Settings className="w-6 h-6" />
            <span className="text-xs font-medium">Settings</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// 5. Emergency Alert Active Screen
const EmergencyAlertScreen = () => {
  const [timer, setTimer] = useState(45);

  return (
    <div className="h-screen bg-red-600 flex flex-col">
      {/* Header */}
      <div className="bg-red-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center animate-pulse">
              <AlertCircle className="w-8 h-8 text-red-600" strokeWidth={3} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Emergency Alert Active</h1>
              <p className="text-red-100 text-sm">Help is on the way</p>
            </div>
          </div>
          <button className="p-2 hover:bg-red-800 rounded-lg">
            <X className="w-6 h-6 text-white" />
          </button>
        </div>
      </div>

      {/* Timer */}
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="w-48 h-48 rounded-full border-8 border-white/30 flex items-center justify-center mb-8 relative">
          <div className="text-center">
            <p className="text-7xl font-bold text-white">{timer}</p>
            <p className="text-white text-lg">seconds</p>
          </div>
          <svg className="absolute inset-0 -rotate-90" viewBox="0 0 192 192">
            <circle
              cx="96"
              cy="96"
              r="88"
              fill="none"
              stroke="white"
              strokeWidth="8"
              strokeDasharray="552"
              strokeDashoffset="138"
              className="transition-all duration-1000"
            />
          </svg>
        </div>

        <div className="text-center space-y-4 mb-8">
          <p className="text-2xl font-bold text-white">Notifying nearby users</p>
          <p className="text-red-100 text-lg">Current radius: 250m</p>
        </div>

        {/* Status Cards */}
        <div className="w-full max-w-md space-y-3">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-white" />
                <span className="text-white font-medium">Location shared</span>
              </div>
              <span className="text-white text-sm">T+0s</span>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-white" />
                <span className="text-white font-medium">100m radius notified</span>
              </div>
              <span className="text-white text-sm">T+0s</span>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Radio className="w-5 h-5 text-white animate-pulse" />
                <span className="text-white font-medium">250m radius expanded</span>
              </div>
              <span className="text-white text-sm">T+30s</span>
            </div>
          </div>

          <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 border border-white/30">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-white" />
                <span className="text-white font-medium">8 users notified</span>
              </div>
              <span className="text-green-300 text-sm font-semibold">2 responding</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="px-6 pb-8 space-y-3">
        <Button variant="danger" fullWidth size="lg">
          I'm Safe Now
        </Button>
        <Button variant="outline" fullWidth className="bg-white/10 border-white text-white hover:bg-white/20">
          Cancel Alert
        </Button>
      </div>
    </div>
  );
};

// 6. Responder Alert Notification
const ResponderAlertScreen = () => (
  <div className="h-screen bg-gray-50 flex flex-col">
    {/* Header */}
    <div className="bg-red-600 px-6 py-6 text-white">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center animate-pulse">
          <AlertTriangle className="w-6 h-6 text-red-600" strokeWidth={3} />
        </div>
        <div>
          <h1 className="text-xl font-bold">Emergency Alert</h1>
          <p className="text-red-100 text-sm">Someone needs help nearby</p>
        </div>
      </div>
    </div>

    {/* Map Preview */}
    <div className="h-64 bg-gradient-to-br from-blue-100 to-green-100 relative">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <MapPin className="w-12 h-12 text-red-600 mx-auto mb-2 animate-bounce" />
          <p className="text-gray-700 font-semibold">150m away</p>
        </div>
      </div>
      
      {/* Distance Indicator */}
      <div className="absolute top-4 left-4 bg-white rounded-lg shadow-lg px-4 py-2">
        <p className="text-sm font-semibold text-gray-700">Distance: 150m</p>
        <p className="text-xs text-gray-500">ETA: 2 minutes</p>
      </div>
    </div>

    {/* Alert Details */}
    <div className="flex-1 px-6 py-6 space-y-6 overflow-auto">
      <Card>
        <div className="flex items-start gap-4 mb-4">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
            <Users className="w-6 h-6 text-blue-600" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 mb-1">Sarah K. needs help</h3>
            <p className="text-sm text-gray-600">Female, 28 years old</p>
            <p className="text-sm text-gray-500 mt-2">Alert sent 45 seconds ago</p>
          </div>
        </div>

        <div className="space-y-3 pt-4 border-t border-gray-100">
          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-gray-400" />
            <span className="text-sm text-gray-700">Location: Main St & 5th Ave</span>
          </div>
          <div className="flex items-center gap-3">
            <Clock className="w-5 h-5 text-gray-400" />
            <span className="text-sm text-gray-700">Time: 8:45 PM</span>
          </div>
          <div className="flex items-center gap-3">
            <Users className="w-5 h-5 text-gray-400" />
            <span className="text-sm text-gray-700">2 others responding</span>
          </div>
        </div>
      </Card>

      <Card className="bg-blue-50 border border-blue-200">
        <div className="flex items-start gap-3">
          <Shield className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-blue-900 mb-1">Safety Tips</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Stay in well-lit areas</li>
              <li>• Call 911 if situation escalates</li>
              <li>• Keep your phone accessible</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>

    {/* Action Buttons */}
    <div className="px-6 pb-6 space-y-3 border-t border-gray-200 pt-4 bg-white">
      <Button variant="primary" fullWidth size="lg" icon={<Navigation className="w-5 h-5" />}>
        I'm On My Way
      </Button>
      <Button variant="outline" fullWidth>
        Decline
      </Button>
    </div>
  </div>
);

// 7. Profile & Settings Screen
const ProfileScreen = () => (
  <div className="min-h-screen bg-gray-50">
    {/* Header */}
    <div className="bg-gradient-to-br from-blue-600 to-blue-700 px-6 py-8 text-white">
      <div className="flex items-center justify-between mb-6">
        <button className="p-2 hover:bg-white/10 rounded-lg">
          <ChevronRight className="w-6 h-6 rotate-180" />
        </button>
        <h1 className="text-xl font-bold">Profile</h1>
        <button className="p-2 hover:bg-white/10 rounded-lg">
          <Settings className="w-6 h-6" />
        </button>
      </div>

      <div className="flex items-center gap-4">
        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-blue-600 text-2xl font-bold">
          JD
        </div>
        <div>
          <h2 className="text-2xl font-bold">John Doe</h2>
          <p className="text-blue-100">john.doe@example.com</p>
          <div className="flex items-center gap-2 mt-2">
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            <span className="text-sm text-blue-100">Active</span>
          </div>
        </div>
      </div>
    </div>

    {/* Stats */}
    <div className="px-6 -mt-6">
      <div className="bg-white rounded-xl shadow-lg p-6 grid grid-cols-3 gap-4">
        <div className="text-center">
          <p className="text-2xl font-bold text-blue-600">24</p>
          <p className="text-xs text-gray-600">Alerts Sent</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-green-600">12</p>
          <p className="text-xs text-gray-600">Helped Others</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-orange-600">98%</p>
          <p className="text-xs text-gray-600">Safety Score</p>
        </div>
      </div>
    </div>

    {/* Menu Items */}
    <div className="px-6 py-6 space-y-4">
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <MenuItem icon={<Phone className="w-5 h-5" />} label="Emergency Contacts" badge="5" />
        <MenuItem icon={<Bell className="w-5 h-5" />} label="Notifications" />
        <MenuItem icon={<MapPin className="w-5 h-5" />} label="Location Sharing" toggle />
        <MenuItem icon={<Shield className="w-5 h-5" />} label="Privacy Settings" />
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <MenuItem icon={<Users className="w-5 h-5" />} label="Nearby Users" badge="24" />
        <MenuItem icon={<Navigation className="w-5 h-5" />} label="Saved Routes" badge="3" />
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <MenuItem icon={<Settings className="w-5 h-5" />} label="App Settings" />
      </div>
    </div>
  </div>
);

const MenuItem = ({ icon, label, badge, toggle }) => (
  <button className="w-full flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-0">
    <div className="flex items-center gap-3">
      <div className="text-gray-600">{icon}</div>
      <span className="font-medium text-gray-700">{label}</span>
    </div>
    <div className="flex items-center gap-2">
      {badge && (
        <span className="px-2 py-1 bg-blue-100 text-blue-600 text-xs font-semibold rounded-full">
          {badge}
        </span>
      )}
      {toggle ? (
        <div className="w-11 h-6 bg-blue-600 rounded-full relative">
          <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
        </div>
      ) : (
        <ChevronRight className="w-5 h-5 text-gray-400" />
      )}
    </div>
  </button>
);

// 8. Emergency Contacts Screen
const EmergencyContactsScreen = () => (
  <div className="min-h-screen bg-gray-50">
    <div className="bg-white px-6 py-4 flex items-center justify-between border-b border-gray-200">
      <button className="p-2 hover:bg-gray-100 rounded-lg">
        <ChevronRight className="w-6 h-6 rotate-180 text-gray-700" />
      </button>
      <h1 className="text-xl font-bold text-gray-900">Emergency Contacts</h1>
      <button className="p-2 hover:bg-gray-100 rounded-lg">
        <Users className="w-6 h-6 text-gray-700" />
      </button>
    </div>

    <div className="px-6 py-6 space-y-4">
      <Button variant="primary" fullWidth icon={<Users className="w-5 h-5" />}>
        Add New Contact
      </Button>

      <div className="space-y-3">
        <ContactCard
          name="Mom"
          phone="+1 (555) 123-4567"
          relationship="Mother"
          primary
        />
        <ContactCard
          name="Dad"
          phone="+1 (555) 987-6543"
          relationship="Father"
        />
        <ContactCard
          name="Sarah K."
          phone="+1 (555) 555-0123"
          relationship="Friend"
        />
      </div>
    </div>
  </div>
);

const ContactCard = ({ name, phone, relationship, primary }) => (
  <Card className="hover:shadow-lg transition-shadow">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
          <span className="text-blue-600 font-bold text-lg">
            {name.charAt(0)}
          </span>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-gray-900">{name}</h3>
            {primary && (
              <span className="px-2 py-0.5 bg-blue-100 text-blue-600 text-xs font-semibold rounded">
                Primary
              </span>
            )}
          </div>
          <p className="text-sm text-gray-600">{phone}</p>
          <p className="text-xs text-gray-500 mt-1">{relationship}</p>
        </div>
      </div>
      <button className="p-2 hover:bg-gray-100 rounded-lg">
        <Phone className="w-5 h-5 text-green-600" />
      </button>
    </div>
  </Card>
);

// Main App Component
export default function SafeAroundWireframes() {
  const [currentScreen, setCurrentScreen] = useState('splash');

  const screens = {
    splash: <SplashScreen />,
    login: <LoginScreen />,
    signup: <SignupScreen />,
    map: <MapDashboard />,
    alert: <EmergencyAlertScreen />,
    responder: <ResponderAlertScreen />,
    profile: <ProfileScreen />,
    contacts: <EmergencyContactsScreen />
  };

  return (
    <div className="font-sans antialiased">
      {/* Screen Selector */}
      <div className="fixed top-4 left-4 z-50 bg-white rounded-lg shadow-lg p-3">
        <select
          value={currentScreen}
          onChange={(e) => setCurrentScreen(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium focus:outline-none focus:border-blue-500"
        >
          <option value="splash">Splash Screen</option>
          <option value="login">Login</option>
          <option value="signup">Sign Up</option>
          <option value="map">Map Dashboard</option>
          <option value="alert">Emergency Alert</option>
          <option value="responder">Responder Alert</option>
          <option value="profile">Profile</option>
          <option value="contacts">Emergency Contacts</option>
        </select>
      </div>

      {/* Current Screen */}
      <div className="w-full max-w-md mx-auto bg-white shadow-2xl">
        {screens[currentScreen]}
      </div>
    </div>
  );
}
