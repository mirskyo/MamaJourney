/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Heart, 
  Calendar, 
  User, 
  Settings as SettingsIcon, 
  ChevronRight, 
  ChevronLeft, 
  Plus, 
  Trash, 
  Edit, 
  Bell, 
  Globe, 
  Download, 
  Copy, 
  Check, 
  BookOpen, 
  Sparkles, 
  Smartphone, 
  Lock, 
  Mail, 
  ArrowLeft, 
  LogOut, 
  Info,
  Layers,
  FileText,
  Clock,
  ExternalLink,
  ShieldAlert,
  Search,
  CheckCircle,
  Clock3,
  Flame,
  CalendarCheck
} from 'lucide-react';
import { weeksData, BabyWeekData } from './data/weeksData';
import { flutterCodeFiles, FlutterFile } from './data/flutterCode';

// Complete translation tables for high-fidelity English/Malay simulation
const translations: Record<string, Record<string, string>> = {
  en: {
    appName: "MamaJourney",
    selectLanguage: "Select Language",
    welcome: "Welcome to MamaJourney",
    tagline: "Your beautiful path to motherhood, tracked scientifically and carefully.",
    getStarted: "Get Started",
    login: "Log In",
    register: "Create Account",
    forgotPassword: "Forgot Password?",
    email: "Email Address",
    password: "Password",
    confirmPassword: "Confirm Password",
    name: "Full Name",
    preferredLanguage: "Preferred Language",
    setupTitle: "When was your Last Menstrual Period?",
    setupSubtitle: "We use the First Day of your LMP to calculate your estimated due date (EDD) and current week of pregnancy.",
    calculateEdd: "Calculate My Due Date",
    eddCalculated: "Due Date Calculated!",
    estimateDueDate: "Estimated Due Date (EDD)",
    currentWeek: "Current Week",
    currentDay: "Current Day",
    daysRemaining: "Days Remaining",
    progress: "Pregnancy Progress",
    nextAppointment: "Next Appointment",
    babySizeHighlight: "This Week's Baby Size",
    babySizeComparable: "Baby is about the size of a",
    length: "Length",
    weight: "Weight",
    babyDevelopment: "Baby's Development",
    maternalChanges: "Maternal Body Changes",
    healthTips: "Weekly Health Tips",
    nutritionAdvice: "Nutrition Advice",
    addAppointment: "Schedule Appointment",
    editAppointment: "Edit Appointment",
    title: "Appointment Title (e.g. Scanning, Blood Test)",
    doctor: "Doctor / Clinic Name",
    date: "Date",
    time: "Time",
    notes: "Notes / Reminders",
    save: "Save Appointment",
    delete: "Delete",
    logout: "Log Out",
    alreadyHaveAccount: "Already have an account? Log In",
    dontHaveAccount: "Don't have an account yet? Register",
    resetLinkSent: "A secure reset link has been dispatched to your email address.",
    sendResetLink: "Send Password Reset Link",
    noAppointments: "No upcoming appointments. Live your prenatal journey soundly!",
    babyDetailsTitle: "Week-by-Week Development Guide",
    filterWeeks: "Filter Weeks",
    settingsTitle: "Application Settings",
    profileTitle: "My Maternity Profile",
    calculatedFrom: "Calculated from First Day of LMP",
    weeksAgo: "weeks limit info",
    successSetup: "Maternity record saved successfully into Cloud Firestore!",
    searchFile: "Search Flutter files...",
    copied: "Copied!",
    activeTheme: "Calming Rose Minimalist",
    simulatedNotif: "Simulated Notification Triggered",
    notif24h: "⏰ REMINDER: Your prenatal visit is scheduled in 24 hours!",
    notif2h: "🚨 REMINDER: Your prenatal clinic visit is in exactly 2 hours!",
    allWeeks: "Browse Weeks",
  },
  ms: {
    appName: "MamaJourney",
    selectLanguage: "Pilih Bahasa",
    welcome: "Selamat Datang ke MamaJourney",
    tagline: "Laluan indah anda ke alam keibuan, dipantau secara saintifik dan penuh kasih sayang.",
    getStarted: "Mulakan Langkah",
    login: "Log Masuk",
    register: "Daftar Akaun",
    forgotPassword: "Lupa Kata Laluan?",
    email: "Alamat E-mel",
    password: "Kata Laluan",
    confirmPassword: "Sahkan Kata Laluan",
    name: "Nama Penuh",
    preferredLanguage: "Bahasa Pilihan",
    setupTitle: "Bila Hari Pertama Haid Terakhir Anda (LMP)?",
    setupSubtitle: "Kami menggunakan Hari Pertama LMP anda untuk mengira anggaran tarikh bersalin (EDD) dan minggu semasa kehamilan.",
    calculateEdd: "Kira Tarikh Bersalin Saya",
    eddCalculated: "Tarikh Bersalin Berjaya Dikira!",
    estimateDueDate: "Anggaran Tarikh Bersalin (EDD)",
    currentWeek: "Minggu Semasa",
    currentDay: "Hari Semasa",
    daysRemaining: "Hari Berbaki",
    progress: "Kemajuan Kehamilan",
    nextAppointment: "Temu Janji Seterusnya",
    babySizeHighlight: "Saiz Bayi Minggu Ini",
    babySizeComparable: "Bayi adalah kira-kira saiz",
    length: "Panjang",
    weight: "Berat",
    babyDevelopment: "Perkembangan Bayi",
    maternalChanges: "Perubahan Fizikal Ibu",
    healthTips: "Tips Kesihatan Mingguan",
    nutritionAdvice: "Nasihat Pemakanan",
    addAppointment: "Jadualkan Temu Janji",
    editAppointment: "Kemas Kini Temu Janji",
    title: "Tajuk Temu Janji (contoh: Imbasan, Ujian Darah)",
    doctor: "Nama Doktor / Klinik",
    date: "Tarikh",
    time: "Masa",
    notes: "Nota / Peringatan",
    save: "Simpan Temu Janji",
    delete: "Padam",
    logout: "Log Keluar",
    alreadyHaveAccount: "Sudah mempunyai akaun? Log Masuk",
    dontHaveAccount: "Belum mempunyai akaun? Daftar Sekarang",
    resetLinkSent: "Pautan set semula kata laluan telah dihantar ke alamat e-mel anda.",
    sendResetLink: "Hantar Pautan Set Semula",
    noAppointments: "Tiada temu janji akan datang. Nikmati perjalanan kehamilan anda dengan tenang!",
    babyDetailsTitle: "Panduan Mingguan Perkembangan Bayi",
    filterWeeks: "Tapis Minggu",
    settingsTitle: "Tetapan Aplikasi",
    profileTitle: "Profil Kehamilan Saya",
    calculatedFrom: "Dikira dari Hari Pertama LMP",
    weeksAgo: "had maklumat",
    successSetup: "Rekod kehamilan anda disimpan ke Cloud Firestore secara selamat!",
    searchFile: "Cari fail Flutter...",
    copied: "Berjaya disalin!",
    activeTheme: "Calming Rose Minimalist",
    simulatedNotif: "Notifikasi Peringatan Dicetuskan",
    notif24h: "⏰ PERINGATAN: Temu janji pranatal anda dijadualkan dalam masa 24 jam!",
    notif2h: "🚨 PERINGATAN: Temu janji klinik pranatal anda adalah dalam masa 2 jam sahaja!",
    allWeeks: "Lihat Semua Minggu",
  }
};

interface MockAppointment {
  id: string;
  title: string;
  doctor: string;
  date: string;
  time: string;
  notes: string;
}

export default function App() {
  // Mobile App Core State SIMULATIONS
  const [currentScreen, setCurrentScreen] = useState<'splash' | 'onboarding' | 'login' | 'register' | 'forgot' | 'setup' | 'dashboard' | 'week-details' | 'appointments' | 'appointment-form' | 'profile' | 'settings'>('splash');
  const [language, setLanguage] = useState<'en' | 'ms'>('en');
  const [currentUser, setCurrentUser] = useState<{name: string, email: string} | null>({
    name: "Siti Aminah",
    email: "siti.aminah@gmail.com"
  }); // Seed initial user for demo
  
  // LMP Date setups (Seed Initial pregnancy state to Week 24)
  const [lmpDate, setLmpDate] = useState<string>("2025-12-23"); // Setting 168 days ago from 2026-06-07 gives Week 24
  const [calculatedEdd, setCalculatedEdd] = useState<string>("2026-09-29");
  const [pregnancyWeek, setPregnancyWeek] = useState<number>(24);
  const [pregnancyDay, setPregnancyDay] = useState<number>(6);
  const [progressPercent, setProgressPercent] = useState<number>(60);
  const [daysRemaining, setDaysRemaining] = useState<number>(114);

  // App variables and state arrays
  const [appointments, setAppointments] = useState<MockAppointment[]>([
    {
      id: "demo-1",
      title: "Maternity Scan & Ultrasound",
      doctor: "Dr. Farah (Klinik Kesihatan Ibu & Anak)",
      date: "2026-06-10",
      time: "10:30 AM",
      notes: "Remember to drink water before ultrasound to outline tissues cleanly."
    }
  ]);
  const [editingAppointment, setEditingAppointment] = useState<MockAppointment | null>(null);
  const [formTitle, setFormTitle] = useState("");
  const [formDoctor, setFormDoctor] = useState("");
  const [formDate, setFormDate] = useState("");
  const [formTime, setFormTime] = useState("");
  const [formNotes, setFormNotes] = useState("");

  const [selectedWeekIdx, setSelectedWeekIdx] = useState<number>(23); // Week 24 (index 23)
  const [searchWeekNum, setSearchWeekNum] = useState<string>("24");

  // Notifications alerts variables
  const [triggeredAlert, setTriggeredAlert] = useState<string | null>(null);
  const [firebaseNotificationEnabled, setFirebaseNotificationEnabled] = useState(true);
  const [localNotificationEnabled, setLocalNotificationEnabled] = useState(true);

  // Register & Login variables
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regConfirm, setRegConfirm] = useState("");
  const [loginEmail, setLoginEmail] = useState("siti.aminah@gmail.com");
  const [loginPassword, setLoginPassword] = useState("Maternity2026!");
  const [forgotEmail, setForgotEmail] = useState("");
  const [authError, setAuthError] = useState("");
  const [authSuccess, setAuthSuccess] = useState("");

  // Setup LMP values
  const [setupLmpInput, setSetupLmpInput] = useState("2026-01-01");

  // DEVELOPER Workspace Variables
  const [devTab, setDevTab] = useState<'files' | 'manual' | 'firestore'>('files');
  const [selectedFileIdx, setSelectedFileIdx] = useState<number>(0);
  const [copiedIndex, setCopiedIndex] = useState<boolean>(false);
  const [searchFileText, setSearchFileText] = useState<string>("");

  const activeTranslations = translations[language];

  // Helper timer to progress from Splash to Onboarding
  useEffect(() => {
    if (currentScreen === 'splash') {
      const timer = setTimeout(() => {
        setCurrentScreen('onboarding');
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [currentScreen]);

  // Recalculate pregnancy progress whenever LMP date is modified
  useEffect(() => {
    if (!lmpDate) return;
    
    const lmp = new Date(lmpDate);
    const edd = new Date(lmp.getTime() + 280 * 24 * 60 * 60 * 1000);
    const formattedEdd = edd.toISOString().split('T')[0];
    setCalculatedEdd(formattedEdd);

    const today = new Date("2026-06-07T04:40:37Z"); // Align to environment simulated date
    const diffTime = today.getTime() - lmp.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays >= 0 && diffDays <= 280) {
      const calculatedWeek = Math.floor(diffDays / 7) + 1;
      const calculatedDay = diffDays % 7;
      const percent = (diffDays / 280) * 100;
      const remaining = 280 - diffDays;

      setPregnancyWeek(calculatedWeek > 40 ? 40 : calculatedWeek);
      setPregnancyDay(calculatedDay);
      setProgressPercent(Math.round(percent));
      setDaysRemaining(remaining);
      setSelectedWeekIdx((calculatedWeek > 40 ? 40 : calculatedWeek) - 1);
    } else {
      // Out of bounds mockup settings
      setPregnancyWeek(24);
      setPregnancyDay(0);
      setProgressPercent(60);
      setDaysRemaining(112);
    }
  }, [lmpDate]);

  // Simulating localized Alert notifications trigger
  const triggerSimulatedAlarm24h = () => {
    setTriggeredAlert(activeTranslations.notif24h);
    setTimeout(() => setTriggeredAlert(null), 6000);
  };

  const triggerSimulatedAlarm2h = () => {
    setTriggeredAlert(activeTranslations.notif2h);
    setTimeout(() => setTriggeredAlert(null), 6000);
  };

  // Auth Operations simulation
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail.includes('@') || loginPassword.length < 6) {
      setAuthError(language === 'en' ? "Please enter a valid email and 6+ character password." : "Sila masukkan e-mel yang sah dan kata laluan 6+ aksara.");
      return;
    }
    setAuthError("");
    setCurrentUser({
      name: loginEmail.split('@')[0].toUpperCase(),
      email: loginEmail
    });
    setCurrentScreen('dashboard');
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName || !regEmail || !regPassword) {
      setAuthError(language === 'en' ? "All credentials fields are mandatory to build record." : "Semua medan kelayakan wajib diisi.");
      return;
    }
    if (regPassword !== regConfirm) {
      setAuthError(language === 'en' ? "Passwords mismatched." : "Kata laluan tidak sepadan.");
      return;
    }
    setAuthError("");
    setCurrentUser({
      name: regName,
      email: regEmail
    });
    setCurrentScreen('setup'); // Goes to LMP setup screen
  };

  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail.includes('@')) {
      setAuthError(language === 'en' ? "Enter valid email." : "Masukkan emel sah.");
      return;
    }
    setAuthError("");
    setAuthSuccess(activeTranslations.resetLinkSent);
    setTimeout(() => {
      setAuthSuccess("");
      setCurrentScreen('login');
    }, 4000);
  };

  const handlePregnancySetupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLmpDate(setupLmpInput);
    setAuthSuccess(activeTranslations.successSetup);
    setTimeout(() => {
      setAuthSuccess("");
      setCurrentScreen('dashboard');
    }, 2000);
  };

  // Appointment logs operations
  const triggerAddAppointment = () => {
    setEditingAppointment(null);
    setFormTitle("");
    setFormDoctor("");
    setFormDate("2026-06-15");
    setFormTime("02:00 PM");
    setFormNotes("");
    setCurrentScreen('appointment-form');
  };

  const triggerEditAppointment = (apt: MockAppointment) => {
    setEditingAppointment(apt);
    setFormTitle(apt.title);
    setFormDoctor(apt.doctor);
    setFormDate(apt.date);
    setFormTime(apt.time);
    setFormNotes(apt.notes);
    setCurrentScreen('appointment-form');
  };

  const saveAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle || !formDoctor || !formDate || !formTime) return;

    if (editingAppointment) {
      setAppointments(appointments.map(a => a.id === editingAppointment.id ? {
        ...a,
        title: formTitle,
        doctor: formDoctor,
        date: formDate,
        time: formTime,
        notes: formNotes
      } : a));
    } else {
      const newApt: MockAppointment = {
        id: "apt-" + Date.now(),
        title: formTitle,
        doctor: formDoctor,
        date: formDate,
        time: formTime,
        notes: formNotes
      };
      setAppointments([...appointments, newApt]);
    }
    setCurrentScreen('appointments');
  };

  const deleteAppointment = (id: string) => {
    setAppointments(appointments.filter(a => a.id !== id));
    setCurrentScreen('appointments');
  };

  // Search/Filter Week details
  const handleWeekSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const wNum = parseInt(searchWeekNum);
    if (wNum >= 1 && wNum <= 40) {
      setSelectedWeekIdx(wNum - 1);
    }
  };

  // Copy code utility
  const copyCodeToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(true);
    setTimeout(() => setCopiedIndex(false), 2000);
  };

  const filteredFlutterFiles = flutterCodeFiles.filter(f => 
    f.path.toLowerCase().includes(searchFileText.toLowerCase()) ||
    f.description.toLowerCase().includes(searchFileText.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans selection:bg-rose-500 selection:text-white">
      
      {/* GLOBAL HEADER BAR */}
      <header className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center space-x-3">
          <div className="bg-rose-500 p-2.5 rounded-xl text-white shadow-lg shadow-rose-500/20">
            <Heart className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight text-white flex items-center">
              MamaJourney <span className="ml-2 text-xs bg-rose-500/10 text-rose-400 border border-rose-500/20 px-2 py-0.5 rounded-full font-mono">Flutter Mobile Suite</span>
            </span>
            <p className="text-xs text-slate-400">High-Fidelity Project Blueprint & Live Simulative Suite</p>
          </div>
        </div>

        {/* Global Settings Trigger Shortcuts */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center bg-slate-800 py-1.5 px-3 rounded-lg border border-slate-700">
            <Globe className="w-4 h-4 text-slate-400 mr-2" />
            <select 
              value={language} 
              onChange={(e) => setLanguage(e.target.value as 'en' | 'ms')}
              className="bg-transparent text-xs text-white focus:outline-none cursor-pointer font-medium"
            >
              <option value="en" className="bg-slate-900 text-white">English (EN)</option>
              <option value="ms" className="bg-slate-900 text-white">Malay (Bahasa Melayu)</option>
            </select>
          </div>

          <a 
            href="#developer-workspace" 
            className="flex items-center space-x-1.5 text-xs text-rose-400 bg-rose-500/10 border border-rose-500/20 py-1.5 px-3 rounded-lg font-semibold hover:bg-rose-500/20 transition-all cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Developer Suite</span>
          </a>
        </div>
      </header>

      {/* WORKSPACE MIDDLE BODY ELEMENT - SPLIT SCREEN FOR INTERACTIVE DEVELOPMENT DENSITY */}
      <div className="flex-1 grid grid-cols-1 xl:grid-cols-12 gap-8 p-6 max-w-[1700px] w-full mx-auto">
        
        {/* LEFT COLUMN: THE PREMIUM INTERACTIVE SMARTPHONE WORKSPACE */}
        <div className="xl:col-span-5 flex flex-col items-center justify-start py-4">
          
          <div className="text-center mb-6">
            <span className="text-xs uppercase tracking-wider font-mono text-rose-400 font-semibold bg-rose-500/10 px-2.5 py-1 rounded-full">
              Live Mockup Simulation
            </span>
            <h2 className="text-lg font-bold text-white mt-1.5">Material 3 UI Playground</h2>
            <p className="text-xs text-slate-400">Explore pre-configured user flows, calculations & alert sequences</p>
          </div>

          {/* SIMULATED MATERNITY ALERTS FLOATER */}
          {triggeredAlert && (
            <div className="fixed top-20 right-6 z-50 max-w-sm bg-rose-950 text-rose-200 border border-rose-500/40 p-4 rounded-xl shadow-2xl flex items-start space-x-3 animate-[slideIn_0.3s_ease-out]">
              <div className="bg-rose-500 p-1.5 rounded-lg text-white">
                <Bell className="w-5 h-5 animate-bounce" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-bold text-rose-400 uppercase tracking-wider font-mono">{activeTranslations.simulatedNotif}</p>
                <p className="text-sm mt-0.5 font-medium">{triggeredAlert}</p>
              </div>
            </div>
          )}

          {/* SMARTPHONE IFRAME ENVELOPE */}
          <div className="relative w-[375px] h-[785px] bg-slate-950 rounded-[50px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] border-[12px] border-slate-800 flex flex-col overflow-hidden select-none">
            
            {/* PHONE TOP NOTCH AND SPEAKER */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 h-6 w-40 bg-slate-800 rounded-b-2xl z-30 flex items-center justify-center">
              <div className="h-1.5 w-16 bg-slate-950 rounded-full mb-1"></div>
              <div className="h-2 w-2 bg-slate-900 rounded-full absolute right-6 top-1"></div>
            </div>

            {/* STATUS INFORMATIONAL BAR */}
            <div className="h-11 bg-rose-50 px-6 pt-3 flex items-center justify-between text-[11px] font-semibold text-rose-800 z-20">
              <span className="font-mono">10:30 🎉</span>
              <div className="flex items-center space-x-1.5">
                <span className="bg-rose-100 font-semibold px-1 rounded text-[9px]">5G</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                <span className="text-[10px] uppercase font-mono">MamaJourney</span>
              </div>
            </div>

            {/* INNER SIMULATION VIEW CANVAS */}
            <div className="flex-1 bg-gradient-to-b from-rose-50 to-white text-slate-800 flex flex-col relative overflow-y-auto">
              
              {/* SCREEN 1: SPLASH SCREEN */}
              {currentScreen === 'splash' && (
                <div id="sim-splash" className="flex-1 flex flex-col items-center justify-center p-6 text-center">
                  <div className="w-24 h-24 bg-rose-500/10 rounded-full flex items-center justify-center mb-4 border border-rose-500/20 relative">
                    <Heart className="w-12 h-12 text-rose-500 animate-pulse" />
                    <div className="absolute inset-0 rounded-full border-2 border-rose-500 border-dashed animate-spin"></div>
                  </div>
                  <h1 className="text-3xl font-extrabold tracking-tight text-rose-600 font-sans">MamaJourney</h1>
                  <p className="text-xs tracking-widest uppercase font-semibold text-slate-400 mt-2 font-mono">Maternity Tracker</p>
                  <p className="text-xs text-rose-700/60 mt-12 font-medium">Initializing Secure Firestore Node...</p>
                </div>
              )}

              {/* SCREEN 2: ONBOARDING SCREEN */}
              {currentScreen === 'onboarding' && (
                <div id="sim-onboarding" className="flex-1 flex flex-col justify-between p-6">
                  <div className="flex justify-end">
                    <button onClick={() => setCurrentScreen('login')} className="text-xs font-semibold text-rose-600 bg-rose-100/80 px-3 py-1.5 rounded-full hover:bg-rose-100">
                      Skip
                    </button>
                  </div>

                  <div className="text-center my-auto px-2">
                    <div className="w-48 h-48 bg-rose-100 rounded-3xl mx-auto mb-6 flex items-center justify-center shadow-inner relative overflow-hidden">
                      <div className="absolute inset-6 bg-rose-200/50 rounded-full animate-ping"></div>
                      <Heart className="w-24 h-24 text-rose-500 relative z-10" />
                    </div>
                    <h2 className="text-2xl font-bold text-rose-950 leading-tight">
                      {activeTranslations.welcome}
                    </h2>
                    <p className="text-[13px] text-slate-500 mt-3 leading-relaxed">
                      {activeTranslations.tagline}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <button 
                      onClick={() => setCurrentScreen('register')} 
                      className="w-full bg-rose-500 text-white font-bold py-3.5 px-4 rounded-2xl hover:bg-rose-600 transition-all text-sm shadow-md shadow-rose-500/10 flex items-center justify-center"
                    >
                      <span>{activeTranslations.getStarted}</span>
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </button>
                    <button 
                      onClick={() => setCurrentScreen('login')} 
                      className="w-full bg-white text-rose-600 font-bold py-3.5 px-4 rounded-2xl border border-rose-200 hover:bg-rose-50 text-sm transition-all text-center"
                    >
                      {activeTranslations.login}
                    </button>
                  </div>
                </div>
              )}

              {/* SCREEN 3: LOGIN SCREEN */}
              {currentScreen === 'login' && (
                <div id="sim-login" className="flex-1 flex flex-col justify-between p-6">
                  <div>
                    <button onClick={() => setCurrentScreen('onboarding')} className="p-2 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-700 inline-block mb-4">
                      <ArrowLeft className="w-4 h-4" />
                    </button>

                    <h2 className="text-2xl font-bold text-rose-950">{activeTranslations.login}</h2>
                    <p className="text-xs text-slate-500 mt-1">Access your pregnancy metadata logs securely</p>

                    {authError && (
                      <div className="bg-red-50 text-red-700 p-3 rounded-xl text-xs font-semibold border border-red-100 mt-4 flex items-center">
                        <Info className="w-4 h-4 mr-1.5 flex-shrink-0" />
                        <span>{authError}</span>
                      </div>
                    )}

                    <form onSubmit={handleLogin} className="mt-6 space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">{activeTranslations.email}</label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                          <input 
                            type="email" 
                            required 
                            value={loginEmail}
                            onChange={(e) => setLoginEmail(e.target.value)}
                            className="w-full bg-white text-xs border border-slate-200 rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:border-rose-500 font-medium" 
                            placeholder="your.email@gmail.com" 
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">{activeTranslations.password}</label>
                        <div className="relative">
                          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                          <input 
                            type="password" 
                            required 
                            value={loginPassword}
                            onChange={(e) => setLoginPassword(e.target.value)}
                            className="w-full bg-white text-xs border border-slate-200 rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:border-rose-500 font-mono" 
                            placeholder="••••••••" 
                          />
                        </div>
                      </div>

                      <div className="text-right">
                        <button type="button" onClick={() => setCurrentScreen('forgot')} className="text-xs font-bold text-rose-600 hover:underline">
                          {activeTranslations.forgotPassword}
                        </button>
                      </div>

                      <button 
                        type="submit" 
                        className="w-full bg-rose-500 text-white font-bold py-3.5 px-4 rounded-xl text-xs hover:bg-rose-600 transition-all mt-4"
                      >
                        {activeTranslations.login}
                      </button>
                    </form>
                  </div>

                  <p className="text-center text-xs text-slate-500 mb-2">
                    <button onClick={() => setCurrentScreen('register')} className="text-rose-600 font-bold hover:underline">
                      {activeTranslations.dontHaveAccount}
                    </button>
                  </p>
                </div>
              )}

              {/* SCREEN 4: REGISTER SCREEN */}
              {currentScreen === 'register' && (
                <div id="sim-register" className="flex-1 flex flex-col justify-between p-6">
                  <div>
                    <button onClick={() => setCurrentScreen('onboarding')} className="p-2 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-700 inline-block mb-4">
                      <ArrowLeft className="w-4 h-4" />
                    </button>

                    <h2 className="text-2xl font-bold text-rose-950">{activeTranslations.register}</h2>
                    <p className="text-xs text-slate-500 mt-1">Start your prenatal profile data record</p>

                    {authError && (
                      <div className="bg-red-50 text-red-700 p-3 rounded-xl text-xs font-semibold border border-red-100 mt-4 flex items-center">
                        <Info className="w-4 h-4 mr-1.5 flex-shrink-0" />
                        <span>{authError}</span>
                      </div>
                    )}

                    <form onSubmit={handleRegister} className="mt-4 space-y-3.5">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">{activeTranslations.name}</label>
                        <input 
                          type="text" 
                          value={regName}
                          onChange={(e) => setRegName(e.target.value)}
                          className="w-full bg-white text-xs border border-slate-200 rounded-xl py-3 px-4 focus:outline-none focus:border-rose-500 font-medium" 
                          placeholder="E.g., Siti Aminah" 
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">{activeTranslations.email}</label>
                        <input 
                          type="email" 
                          value={regEmail}
                          onChange={(e) => setRegEmail(e.target.value)}
                          className="w-full bg-white text-xs border border-slate-200 rounded-xl py-3 px-4 focus:outline-none focus:border-rose-500 font-medium" 
                          placeholder="e.g. email@gmail.com" 
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">{activeTranslations.password}</label>
                        <input 
                          type="password" 
                          value={regPassword}
                          onChange={(e) => setRegPassword(e.target.value)}
                          className="w-full bg-white text-xs border border-slate-200 rounded-xl py-3 px-4 focus:outline-none focus:border-rose-500 font-mono" 
                          placeholder="••••••••" 
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">{activeTranslations.confirmPassword}</label>
                        <input 
                          type="password" 
                          value={regConfirm}
                          onChange={(e) => setRegConfirm(e.target.value)}
                          className="w-full bg-white text-xs border border-slate-200 rounded-xl py-3 px-4 focus:outline-none focus:border-rose-500 font-mono" 
                          placeholder="••••••••" 
                        />
                      </div>

                      <button 
                        type="submit" 
                        className="w-full bg-rose-500 text-white font-bold py-3.5 px-4 rounded-xl text-xs hover:bg-rose-600 transition-all mt-2"
                      >
                        {activeTranslations.register}
                      </button>
                    </form>
                  </div>

                  <p className="text-center text-xs text-slate-500 mb-2 mt-4">
                    <button onClick={() => setCurrentScreen('login')} className="text-rose-600 font-bold hover:underline">
                      {activeTranslations.alreadyHaveAccount}
                    </button>
                  </p>
                </div>
              )}

              {/* SCREEN 5: FORGOT PASSWORD */}
              {currentScreen === 'forgot' && (
                <div id="sim-forgot" className="flex-1 flex flex-col p-6">
                  <button onClick={() => setCurrentScreen('login')} className="p-2 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-700 inline-block mb-4 self-start">
                    <ArrowLeft className="w-4 h-4" />
                  </button>

                  <h2 className="text-2xl font-bold text-rose-950">{activeTranslations.forgotPassword}</h2>
                  <p className="text-xs text-slate-500 mt-1">We will transmit a localized Firestore password recovery node immediately</p>

                  {authError && (
                    <div className="bg-red-50 text-red-700 p-3 rounded-xl text-xs font-semibold border border-red-100 mt-4">
                      {authError}
                    </div>
                  )}

                  {authSuccess && (
                    <div className="bg-emerald-50 text-emerald-800 p-3.5 rounded-xl text-xs font-semibold border border-emerald-100 mt-4 flex items-start">
                      <CheckCircle className="w-4 h-4 text-emerald-600 mr-2 flex-shrink-0" />
                      <span>{authSuccess}</span>
                    </div>
                  )}

                  <form onSubmit={handleForgotPassword} className="mt-6 space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">{activeTranslations.email}</label>
                      <input 
                        type="email" 
                        required 
                        value={forgotEmail}
                        onChange={(e) => setForgotEmail(e.target.value)}
                        className="w-full bg-white text-xs border border-slate-200 rounded-xl py-3 px-4 focus:outline-none focus:border-rose-500 font-medium" 
                        placeholder="your.email@gmail.com" 
                      />
                    </div>

                    <button 
                      type="submit" 
                      className="w-full bg-rose-500 text-white font-bold py-3.5 px-4 rounded-xl text-xs hover:bg-rose-600 transition-all mt-2"
                    >
                      {activeTranslations.sendResetLink}
                    </button>
                  </form>
                </div>
              )}

              {/* SCREEN 6: PREGNANCY SETUP SCREEN */}
              {currentScreen === 'setup' && (
                <div id="sim-setup" className="flex-1 flex flex-col p-6 justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-rose-950">{activeTranslations.appName}</h2>
                    <p className="text-xs text-indigo-900 bg-indigo-50 px-2.5 py-1 rounded-md inline-block font-mono mt-1">Phase 4: Setup Engine</p>

                    <h3 className="text-base font-bold text-slate-800 mt-6 leading-tight">
                      {activeTranslations.setupTitle}
                    </h3>
                    <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                      {activeTranslations.setupSubtitle}
                    </p>

                    <form onSubmit={handlePregnancySetupSubmit} className="mt-6 space-y-5">
                      <div>
                        <label className="block text-xs font-bold text-slate-600 uppercase tracking-widest mb-2">First Day of LMP</label>
                        <input 
                          type="date" 
                          required
                          value={setupLmpInput}
                          onChange={(e) => setSetupLmpInput(e.target.value)}
                          className="w-full bg-white text-slate-800 border border-slate-200 rounded-xl py-3 px-4 focus:outline-none focus:border-rose-500 font-mono text-base" 
                        />
                      </div>

                      {/* Immediate dynamic calculation card */}
                      <div className="bg-rose-100/50 p-4 rounded-2xl border border-rose-200/40">
                        <div className="flex items-center space-x-2 text-rose-700">
                          <Sparkles className="w-4 h-4" />
                          <span className="text-xs font-bold uppercase tracking-wider">Estimated Milestones</span>
                        </div>
                        <div className="mt-2.5 grid grid-cols-2 gap-2 text-center text-xs">
                          <div className="bg-white p-2 rounded-lg">
                            <p className="text-[10px] text-slate-400 uppercase font-semibold">EDD</p>
                            <p className="font-bold text-rose-700 mt-0.5">{calculatedEdd}</p>
                          </div>
                          <div className="bg-white p-2 rounded-lg">
                            <p className="text-[10px] text-slate-400 uppercase font-semibold">Week & Day</p>
                            <p className="font-bold text-rose-700 mt-0.5">W{pregnancyWeek} D{pregnancyDay}</p>
                          </div>
                        </div>
                      </div>

                      {authSuccess && (
                        <div className="bg-emerald-50 text-emerald-800 p-3 rounded-lg text-xs font-semibold select-none">
                          {authSuccess}
                        </div>
                      )}

                      <button 
                        type="submit" 
                        className="w-full bg-rose-500 text-white font-bold py-3.5 px-4 rounded-xl text-xs hover:bg-rose-600 transition-all shadow-md"
                      >
                        {activeTranslations.calculateEdd}
                      </button>
                    </form>
                  </div>

                  <p className="text-center text-[10px] text-slate-400 mt-4 leading-relaxed">
                    Personal dates are safely calculated client-side and saved into your firebase cloud profile.
                  </p>
                </div>
              )}

              {/* MAIN APP SHELL PAGES - DASHBOARD / WEEKLY / APPOINTMENTS / SETTINGS */}
              {/* PAGE 7: DASHBOARD SCREEN */}
              {currentScreen === 'dashboard' && (
                <div id="sim-dashboard" className="flex-1 flex flex-col justify-between">
                  
                  {/* Dashboard Header Banner */}
                  <div className="bg-rose-100 p-5 rounded-b-[32px] border-b border-rose-200/50">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-xs text-rose-800/80 font-medium">{activeTranslations.welcomeBack}</p>
                        <h3 className="text-xl font-bold text-rose-950 font-sans">{currentUser?.name || "Mama"}</h3>
                      </div>
                      <div className="bg-white p-2 rounded-xl text-rose-500 shadow-sm relative">
                        <Bell className="w-4 h-4 cursor-pointer" onClick={triggerSimulatedAlarm24h} />
                        <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-rose-500 rounded-full"></span>
                      </div>
                    </div>

                    {/* Week Display and Day layout */}
                    <div className="mt-5 flex items-center justify-between">
                      <div>
                        <span className="text-[11px] font-bold text-rose-700 uppercase tracking-widest block">Pregnancy Tracker</span>
                        <div className="flex items-baseline space-x-1.5 mt-0.5">
                          <span className="text-4xl font-extrabold text-rose-950">{pregnancyWeek}</span>
                          <span className="text-xs font-bold text-rose-800">Weeks</span>
                          <span className="text-2xl font-bold text-rose-950 ml-2">{pregnancyDay}</span>
                          <span className="text-xs font-semibold text-rose-800">Days</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs bg-white text-rose-600 px-3 py-1.5 rounded-full font-bold shadow-sm font-mono">
                          {daysRemaining} Days Left
                        </span>
                      </div>
                    </div>

                    {/* Progress tracking line */}
                    <div className="mt-4">
                      <div className="flex justify-between text-[10px] text-rose-800 font-bold uppercase mb-1">
                        <span>LMP: {lmpDate}</span>
                        <span>EDD: {calculatedEdd}</span>
                      </div>
                      <div className="w-full h-3 bg-rose-200/60 rounded-full overflow-hidden">
                        <div className="h-full bg-rose-500 rounded-full" style={{ width: `${progressPercent}%` }}></div>
                      </div>
                      <p className="text-right text-[10px] font-bold text-rose-800 mt-1">{progressPercent}% Completed</p>
                    </div>
                  </div>

                  {/* Dashboard Central Scroller */}
                  <div className="flex-1 p-4 space-y-4">
                    
                    {/* Size Comparatives Pill */}
                    <div 
                      onClick={() => {
                        const idx = pregnancyWeek - 1;
                        if (idx >= 0 && idx < 40) {
                          setSelectedWeekIdx(idx);
                          setCurrentScreen('week-details');
                        }
                      }}
                      className="bg-white border border-rose-100 p-4 rounded-2xl flex items-center justify-between hover:border-rose-300 transition-all cursor-pointer shadow-sm"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="bg-rose-50 p-2.5 rounded-lg text-rose-500 text-lg">
                          🍼
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">{activeTranslations.babySizeHighlight}</p>
                          <h4 className="text-sm font-extrabold text-slate-800">
                            {weeksData[pregnancyWeek - 1]?.size || "Developing"}
                          </h4>
                          <p className="text-xs text-slate-500 mt-0.5">
                            {language === 'en' ? weeksData[pregnancyWeek - 1]?.sizeDescription : "Sedang membesar dengan pantas"}
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-rose-400" />
                    </div>

                    {/* Next Appointment Card */}
                    <div className="bg-gradient-to-tr from-slate-900 to-indigo-950 text-white p-4 rounded-2xl shadow-sm border border-slate-800">
                      <div className="flex justify-between items-start">
                        <div className="flex items-center space-x-1.5 text-indigo-300 text-xs font-bold uppercase tracking-wider">
                          <CalendarCheck className="w-4 h-4" />
                          <span>{activeTranslations.nextAppointment}</span>
                        </div>
                        <button 
                          onClick={() => setCurrentScreen('appointments')}
                          className="text-[10px] bg-slate-800 hover:bg-slate-700 text-indigo-200 px-2.5 py-1 rounded-lg"
                        >
                          View All
                        </button>
                      </div>

                      {appointments.length > 0 ? (
                        <div className="mt-3">
                          <h5 className="text-sm font-bold text-white">{appointments[0].title}</h5>
                          <p className="text-xs text-indigo-200 mt-0.5">{appointments[0].doctor}</p>
                          <div className="mt-3 flex items-center space-x-4 text-[11px] font-semibold text-indigo-300 font-mono">
                            <span className="bg-indigo-900/50 px-2 py-0.5 rounded border border-indigo-500/20">{appointments[0].date}</span>
                            <span className="bg-indigo-900/50 px-2 py-0.5 rounded border border-indigo-500/20">{appointments[0].time}</span>
                          </div>
                        </div>
                      ) : (
                        <p className="text-xs text-slate-400 mt-2.5 leading-relaxed">{activeTranslations.noAppointments}</p>
                      )}
                    </div>

                    {/* Quick Trigger Alert Alarm controls */}
                    <div className="bg-white border border-rose-100 p-4 rounded-2xl">
                      <div className="flex items-center space-x-1.5 text-slate-800 text-xs font-bold uppercase tracking-wider">
                        <Bell className="w-3.5 h-3.5 text-rose-500" />
                        <span>Mock Notification Center</span>
                      </div>
                      <p className="text-[11.5px] text-slate-500 mt-1">Test structural 24h & 2h appointment push reminders</p>
                      <div className="mt-2.5 grid grid-cols-2 gap-2">
                        <button 
                          onClick={triggerSimulatedAlarm24h}
                          className="bg-rose-50 text-[10px] text-rose-700 hover:bg-rose-100 py-2 px-2.5 rounded-lg border border-rose-200/30 font-bold"
                        >
                          Trigger 24 Hours Alert
                        </button>
                        <button 
                          onClick={triggerSimulatedAlarm2h}
                          className="bg-amber-50 text-[10px] text-amber-800 hover:bg-amber-100 py-2 px-2.5 rounded-lg border border-amber-200/35 font-bold"
                        >
                          Trigger 2 Hours Alert
                        </button>
                      </div>
                    </div>

                  </div>

                  {/* BOTTOM REUSABLE PHONE NAV BAR */}
                  <div className="h-16 bg-white border-t border-slate-100 px-6 flex justify-between items-center text-slate-400 z-10 select-none">
                    <button onClick={() => setCurrentScreen('dashboard')} className="flex flex-col items-center justify-center text-rose-500">
                      <Heart className="w-5 h-5" />
                      <span className="text-[9px] mt-0.5 font-bold">{activeTranslations.dashboard}</span>
                    </button>
                    <button onClick={() => setCurrentScreen('week-details')} className="flex flex-col items-center justify-center text-slate-400 hover:text-rose-400">
                      <Layers className="w-5 h-5" />
                      <span className="text-[9px] mt-0.5 font-semibold">{activeTranslations.babyWeeks}</span>
                    </button>
                    <button onClick={() => setCurrentScreen('appointments')} className="flex flex-col items-center justify-center text-slate-400 hover:text-rose-400 flex-shrink-0">
                      <Calendar className="w-5 h-5" />
                      <span className="text-[9px] mt-0.5 font-semibold">{activeTranslations.appointments}</span>
                    </button>
                    <button onClick={() => setCurrentScreen('settings')} className="flex flex-col items-center justify-center text-slate-400 hover:text-rose-400">
                      <SettingsIcon className="w-5 h-5" />
                      <span className="text-[9px] mt-0.5 font-semibold">{activeTranslations.settings}</span>
                    </button>
                  </div>

                </div>
              )}

              {/* SCREEN 8: WEEK-BY-WEEK DETAILS SCREEN */}
              {currentScreen === 'week-details' && (
                <div id="sim-week-details" className="flex-1 flex flex-col justify-between">
                  <div className="p-4 flex-1">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
                      <h3 className="text-base font-bold text-slate-800">{activeTranslations.babyDetailsTitle}</h3>
                      <button 
                        onClick={() => setCurrentScreen('dashboard')}
                        className="text-xs text-rose-600 bg-rose-50 px-2.5 py-1 rounded-full font-bold"
                      >
                        Home
                      </button>
                    </div>

                    {/* Week numeric selection selector */}
                    <div className="bg-white p-3 rounded-2xl border border-rose-100/50 flex items-center justify-between gap-2">
                      <button 
                        onClick={() => {
                          if (selectedWeekIdx > 0) setSelectedWeekIdx(selectedWeekIdx - 1);
                        }}
                        disabled={selectedWeekIdx === 0}
                        className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg disabled:opacity-30"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>

                      <div className="text-center">
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{activeTranslations.currentWeek}</p>
                        <span className="text-lg font-extrabold text-rose-950">Week {selectedWeekIdx + 1} / 40</span>
                      </div>

                      <button 
                        onClick={() => {
                          if (selectedWeekIdx < 39) setSelectedWeekIdx(selectedWeekIdx + 1);
                        }}
                        disabled={selectedWeekIdx === 39}
                        className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg disabled:opacity-30"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Filter quick input form */}
                    <form onSubmit={handleWeekSearch} className="flex items-center mt-2.5 gap-2 select-none">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{activeTranslations.filterWeeks}:</span>
                      <input 
                        type="number" 
                        min="1" 
                        max="40" 
                        value={searchWeekNum}
                        onChange={(e) => setSearchWeekNum(e.target.value)}
                        className="bg-white text-xs text-center border border-slate-200 rounded-lg py-1 px-2 w-12 font-bold text-slate-800" 
                      />
                      <button type="submit" className="bg-rose-500 text-white text-[10px] font-bold py-1 px-2.5 rounded-lg">View</button>
                    </form>

                    {/* Active week detailed metrics and information cards */}
                    {weeksData[selectedWeekIdx] ? (
                      <div className="mt-4 space-y-4">
                        
                        {/* Size comparable indicators */}
                        <div className="bg-gradient-to-r from-rose-500 to-rose-400 text-white p-4 rounded-2xl shadow-sm relative overflow-hidden">
                          <p className="text-[9px] uppercase tracking-wider font-mono text-rose-100">Comparing Sizes</p>
                          <h4 className="text-lg font-extrabold mt-0.5">{weeksData[selectedWeekIdx].size}</h4>
                          <p className="text-xs text-white/90 font-medium mt-0.5">{weeksData[selectedWeekIdx].sizeDescription}</p>

                          <div className="mt-3.5 grid grid-cols-2 gap-2 text-xs">
                            <div className="bg-white/10 backdrop-blur-sm p-2 rounded-xl text-center">
                              <p className="text-[9px] text-rose-200 uppercase font-semibold">{activeTranslations.weight}</p>
                              <p className="font-bold text-white mt-0.5">{weeksData[selectedWeekIdx].weight}</p>
                            </div>
                            <div className="bg-white/10 backdrop-blur-sm p-2 rounded-xl text-center">
                              <p className="text-[9px] text-rose-200 uppercase font-semibold">{activeTranslations.length}</p>
                              <p className="font-bold text-white mt-0.5">{weeksData[selectedWeekIdx].length}</p>
                            </div>
                          </div>
                        </div>

                        {/* Development and body changes cards */}
                        <div className="space-y-3 max-h-[290px] overflow-y-auto pr-1">
                          
                          <div className="bg-white p-3.5 rounded-2xl border border-slate-100">
                            <span className="text-[10px] font-bold text-rose-500 uppercase tracking-widest block">{activeTranslations.babyDevelopment}</span>
                            <p className="text-[12px] text-slate-600 mt-1.5 leading-relaxed font-normal">
                              {language === 'en' ? weeksData[selectedWeekIdx].development : weeksData[selectedWeekIdx].developmentMs}
                            </p>
                          </div>

                          <div className="bg-white p-3.5 rounded-2xl border border-slate-100">
                            <span className="text-[10px] font-bold text-amber-500 uppercase tracking-widest block">{activeTranslations.maternalChanges}</span>
                            <p className="text-[12px] text-slate-600 mt-1.5 leading-relaxed font-normal">
                              {language === 'en' ? weeksData[selectedWeekIdx].maternalChanges : weeksData[selectedWeekIdx].maternalChangesMs}
                            </p>
                          </div>

                          {/* Dynamic health tips list */}
                          <div className="bg-emerald-50/55 p-3.5 rounded-2xl border border-emerald-100/50">
                            <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-widest block">{activeTranslations.healthTips}</span>
                            <ul className="mt-2 space-y-1.5">
                              {(language === 'en' ? weeksData[selectedWeekIdx].tips : weeksData[selectedWeekIdx].tipsMs).map((tip, tIdx) => (
                                <li key={tIdx} className="text-[11.5px] text-emerald-800 flex items-start">
                                  <span className="text-emerald-500 mr-1.5">•</span>
                                  <span>{tip}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="bg-white p-3.5 rounded-2xl border border-slate-100">
                            <span className="text-[10px] font-bold text-purple-600 uppercase tracking-widest block">{activeTranslations.nutritionAdvice}</span>
                            <p className="text-[12px] text-slate-600 mt-1.5 leading-relaxed">
                              {language === 'en' ? weeksData[selectedWeekIdx].nutrition : weeksData[selectedWeekIdx].nutritionMs}
                            </p>
                          </div>

                        </div>

                      </div>
                    ) : (
                      <p className="text-xs text-slate-400">Loading week statistics...</p>
                    )}

                  </div>

                  {/* BOTTOM REUSABLE PHONE NAV BAR */}
                  <div className="h-16 bg-white border-t border-slate-100 px-6 flex justify-between items-center text-slate-400 z-10 select-none">
                    <button onClick={() => setCurrentScreen('dashboard')} className="flex flex-col items-center justify-center text-slate-400 hover:text-rose-400">
                      <Heart className="w-5 h-5" />
                      <span className="text-[9px] mt-0.5 font-semibold">{activeTranslations.dashboard}</span>
                    </button>
                    <button onClick={() => setCurrentScreen('week-details')} className="flex flex-col items-center justify-center text-rose-500">
                      <Layers className="w-5 h-5" />
                      <span className="text-[9px] mt-0.5 font-bold">{activeTranslations.babyWeeks}</span>
                    </button>
                    <button onClick={() => setCurrentScreen('appointments')} className="flex flex-col items-center justify-center text-slate-400 hover:text-rose-400">
                      <Calendar className="w-5 h-5" />
                      <span className="text-[9px] mt-0.5 font-semibold">{activeTranslations.appointments}</span>
                    </button>
                    <button onClick={() => setCurrentScreen('settings')} className="flex flex-col items-center justify-center text-slate-400 hover:text-rose-400">
                      <SettingsIcon className="w-5 h-5" />
                      <span className="text-[9px] mt-0.5 font-semibold">{activeTranslations.settings}</span>
                    </button>
                  </div>

                </div>
              )}

              {/* SCREEN 9: APPOINTMENT LIST SCREEN */}
              {currentScreen === 'appointments' && (
                <div id="sim-appointments" className="flex-1 flex flex-col justify-between">
                  <div className="p-4 flex-1">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
                      <h3 className="text-base font-bold text-slate-800">{activeTranslations.appointments}</h3>
                      <button 
                        onClick={triggerAddAppointment}
                        className="bg-rose-500 text-white text-xs font-bold py-1.5 px-3 rounded-full flex items-center space-x-1"
                      >
                        <Plus className="w-3 h-3" />
                        <span>Schedule</span>
                      </button>
                    </div>

                    {appointments.length > 0 ? (
                      <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
                        {appointments.map((apt) => (
                          <div key={apt.id} className="bg-white border border-slate-100 p-4 rounded-2xl relative shadow-sm">
                            <h4 className="text-sm font-extrabold text-slate-800">{apt.title}</h4>
                            <p className="text-xs text-slate-500 mt-0.5 font-medium">{apt.doctor}</p>
                            
                            <div className="mt-3 flex items-center space-x-4 text-[10px] text-indigo-700 font-bold font-mono">
                              <span className="bg-indigo-50 px-2 py-0.5 rounded">{apt.date}</span>
                              <span className="bg-indigo-50 px-2 py-0.5 rounded">{apt.time}</span>
                            </div>

                            {apt.notes && (
                              <p className="text-[11px] text-slate-500 mt-2 italic bg-slate-50 p-2 rounded-lg border-l-2 border-rose-400">
                                {apt.notes}
                              </p>
                            )}

                            <div className="absolute top-3 right-3 flex items-center space-x-1 select-none">
                              <button 
                                onClick={() => triggerEditAppointment(apt)}
                                className="p-1 hover:bg-slate-100 rounded text-slate-500"
                              >
                                <Edit className="w-3.5 h-3.5" />
                              </button>
                              <button 
                                onClick={() => deleteAppointment(apt.id)}
                                className="p-1 hover:bg-red-50 rounded text-red-500"
                              >
                                <Trash className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-20 px-4">
                        <Calendar className="w-12 h-12 text-slate-300 mx-auto" />
                        <p className="text-xs text-slate-500 mt-2">{activeTranslations.noAppointments}</p>
                      </div>
                    )}

                  </div>

                  {/* BOTTOM REUSABLE PHONE NAV BAR */}
                  <div className="h-16 bg-white border-t border-slate-100 px-6 flex justify-between items-center text-slate-400 z-10 select-none">
                    <button onClick={() => setCurrentScreen('dashboard')} className="flex flex-col items-center justify-center text-slate-400 hover:text-rose-400">
                      <Heart className="w-5 h-5" />
                      <span className="text-[9px] mt-0.5 font-semibold">{activeTranslations.dashboard}</span>
                    </button>
                    <button onClick={() => setCurrentScreen('week-details')} className="flex flex-col items-center justify-center text-slate-400 hover:text-rose-400">
                      <Layers className="w-5 h-5" />
                      <span className="text-[9px] mt-0.5 font-semibold">{activeTranslations.babyWeeks}</span>
                    </button>
                    <button onClick={() => setCurrentScreen('appointments')} className="flex flex-col items-center justify-center text-rose-500">
                      <Calendar className="w-5 h-5" />
                      <span className="text-[9px] mt-0.5 font-bold">{activeTranslations.appointments}</span>
                    </button>
                    <button onClick={() => setCurrentScreen('settings')} className="flex flex-col items-center justify-center text-slate-400 hover:text-rose-400">
                      <SettingsIcon className="w-5 h-5" />
                      <span className="text-[9px] mt-0.5 font-semibold">{activeTranslations.settings}</span>
                    </button>
                  </div>

                </div>
              )}

              {/* SCREEN 10: APPOINTMENT FORM SCREEN */}
              {currentScreen === 'appointment-form' && (
                <div id="sim-appointment-form" className="flex-1 flex flex-col p-4 justify-between">
                  <div>
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
                      <h3 className="text-base font-bold text-slate-800">
                        {editingAppointment ? activeTranslations.editAppointment : activeTranslations.addAppointment}
                      </h3>
                      <button 
                        onClick={() => setCurrentScreen('appointments')}
                        className="text-xs text-slate-500 hover:text-slate-800"
                      >
                        Cancel
                      </button>
                    </div>

                    <form onSubmit={saveAppointment} className="space-y-4">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-1">{activeTranslations.title}</label>
                        <input 
                          type="text" 
                          required
                          value={formTitle}
                          onChange={(e) => setFormTitle(e.target.value)}
                          className="w-full bg-white text-xs border border-slate-200 rounded-xl py-2.5 px-3 focus:outline-none focus:border-rose-500 font-medium" 
                          placeholder="e.g. Week 24 Glucose Scan" 
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-1">{activeTranslations.doctor}</label>
                        <input 
                          type="text" 
                          required
                          value={formDoctor}
                          onChange={(e) => setFormDoctor(e.target.value)}
                          className="w-full bg-white text-xs border border-slate-200 rounded-xl py-2.5 px-3 focus:outline-none focus:border-rose-500 font-medium" 
                          placeholder="Dr. Farah (General Hospital)" 
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-1">{activeTranslations.date}</label>
                          <input 
                            type="date" 
                            required
                            value={formDate}
                            onChange={(e) => setFormDate(e.target.value)}
                            className="w-full bg-white text-xs border border-slate-200 rounded-xl py-2.5 px-2 focus:outline-none focus:border-rose-500 font-mono" 
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-1">{activeTranslations.time}</label>
                          <input 
                            type="text" 
                            required
                            value={formTime}
                            onChange={(e) => setFormTime(e.target.value)}
                            className="w-full bg-white text-xs border border-slate-200 rounded-xl py-2.5 px-2 focus:outline-none focus:border-rose-500 font-mono" 
                            placeholder="e.g. 10:00 AM" 
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-1">{activeTranslations.notes}</label>
                        <textarea 
                          value={formNotes}
                          onChange={(e) => setFormNotes(e.target.value)}
                          className="w-full bg-white text-xs border border-slate-200 rounded-xl py-2.5 px-3 focus:outline-none focus:border-rose-500" 
                          rows={3}
                          placeholder="Optional notes or fast tips..." 
                        />
                      </div>

                      <button 
                        type="submit" 
                        className="w-full bg-rose-500 text-white font-bold py-3 px-4 rounded-xl text-xs hover:bg-rose-600 transition-all shadow-md"
                      >
                        {activeTranslations.save}
                      </button>
                    </form>
                  </div>

                  {editingAppointment && (
                    <button 
                      onClick={() => deleteAppointment(editingAppointment.id)}
                      className="w-full bg-red-50 text-red-600 text-[11px] font-bold py-2.5 rounded-lg border border-red-200/50 hover:bg-red-100"
                    >
                      Delete Appointment
                    </button>
                  )}
                </div>
              )}

              {/* SCREEN 11/12: SETTINGS SCREEN & PROFILE BUNDLED FOR COHESIVE FLUTTER LAYOUT */}
              {currentScreen === 'settings' && (
                <div id="sim-settings" className="flex-1 flex flex-col justify-between">
                  <div className="p-4 space-y-4">
                    
                    {/* User Profile Summary */}
                    <div className="bg-white p-4 rounded-2xl border border-slate-100">
                      <p className="text-[10px] font-bold text-rose-500 uppercase tracking-widest block">{activeTranslations.profileTitle}</p>
                      
                      <div className="mt-2.5 flex items-center space-x-3">
                        <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-lg font-bold text-rose-500">
                          SA
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-slate-800">{currentUser?.name}</h4>
                          <p className="text-[11px] text-slate-500">{currentUser?.email}</p>
                        </div>
                      </div>

                      {/* Personal metrics recap */}
                      <div className="mt-3.5 border-t border-slate-50 pt-3 grid grid-cols-2 gap-2 text-[10.5px]">
                        <div>
                          <span className="text-slate-400 font-semibold block">{activeTranslations.estimateDueDate}</span>
                          <span className="font-bold text-slate-700">{calculatedEdd}</span>
                        </div>
                        <div>
                          <span className="text-slate-400 font-semibold block">LMP Calculated</span>
                          <span className="font-bold text-slate-700 font-mono">{lmpDate}</span>
                        </div>
                      </div>
                    </div>

                    {/* Language Preference Section */}
                    <div className="bg-white p-4 rounded-2xl border border-slate-100">
                      <p className="text-[11px] font-bold text-slate-800 uppercase tracking-wider">{activeTranslations.settingsTitle}</p>
                      
                      <div className="mt-3 space-y-3.5 text-xs text-slate-700">
                        {/* Instant Language Toggle */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Globe className="w-4 h-4 text-slate-400" />
                            <span className="font-medium">{activeTranslations.preferredLanguage}</span>
                          </div>
                          
                          <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                            <button 
                              onClick={() => setLanguage('en')}
                              className={`px-2.5 py-1 rounded text-[10px] font-bold transition-all ${language === 'en' ? 'bg-white text-rose-500 shadow-sm' : 'text-slate-500'}`}
                            >
                              EN
                            </button>
                            <button 
                              onClick={() => setLanguage('ms')}
                              className={`px-2.5 py-1 rounded text-[10px] font-bold transition-all ${language === 'ms' ? 'bg-white text-rose-500 shadow-sm' : 'text-slate-500'}`}
                            >
                              BM
                            </button>
                          </div>
                        </div>

                        {/* Local alerts simulation toggle */}
                        <div className="flex items-center justify-between border-t border-slate-50 pt-3">
                          <div className="flex items-center space-x-2">
                            <Bell className="w-4 h-4 text-slate-400" />
                            <span className="font-medium">Firebase Messaging</span>
                          </div>
                          <input 
                            type="checkbox" 
                            checked={firebaseNotificationEnabled} 
                            onChange={(e) => setFirebaseNotificationEnabled(e.target.checked)}
                            className="accent-rose-500 h-4 w-4" 
                          />
                        </div>

                        {/* Local Alerts settings */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Clock3 className="w-4 h-4 text-slate-400" />
                            <span className="font-medium">Local Notifications</span>
                          </div>
                          <input 
                            type="checkbox" 
                            checked={localNotificationEnabled} 
                            onChange={(e) => setLocalNotificationEnabled(e.target.checked)}
                            className="accent-rose-500 h-4 w-4" 
                          />
                        </div>

                      </div>
                    </div>

                    {/* Developer details and Reset controls */}
                    <div className="bg-white p-4 rounded-2xl border border-slate-100">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Firebase Administration</p>
                      <button 
                        onClick={() => {
                          setCurrentScreen('setup');
                        }}
                        className="w-full text-left font-semibold text-rose-600 text-xs hover:underline mt-2.5 block"
                      >
                        Reset pregnancy LMP parameters
                      </button>
                    </div>

                    {/* Simple Logout button */}
                    <button 
                      onClick={() => {
                        setCurrentUser(null);
                        setCurrentScreen('onboarding');
                      }}
                      className="w-full bg-rose-50 text-rose-600 font-bold py-3 rounded-xl text-xs border border-rose-100 hover:bg-rose-100 font-sans flex items-center justify-center space-x-1.5"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>{activeTranslations.logout}</span>
                    </button>

                  </div>

                  {/* BOTTOM REUSABLE PHONE NAV BAR */}
                  <div className="h-16 bg-white border-t border-slate-100 px-6 flex justify-between items-center text-slate-400 z-10 select-none">
                    <button onClick={() => setCurrentScreen('dashboard')} className="flex flex-col items-center justify-center text-slate-400 hover:text-rose-400">
                      <Heart className="w-5 h-5" />
                      <span className="text-[9px] mt-0.5 font-semibold">{activeTranslations.dashboard}</span>
                    </button>
                    <button onClick={() => setCurrentScreen('week-details')} className="flex flex-col items-center justify-center text-slate-400 hover:text-rose-400">
                      <Layers className="w-5 h-5" />
                      <span className="text-[9px] mt-0.5 font-semibold">{activeTranslations.babyWeeks}</span>
                    </button>
                    <button onClick={() => setCurrentScreen('appointments')} className="flex flex-col items-center justify-center text-slate-400 hover:text-rose-400">
                      <Calendar className="w-5 h-5" />
                      <span className="text-[9px] mt-0.5 font-semibold">{activeTranslations.appointments}</span>
                    </button>
                    <button onClick={() => setCurrentScreen('settings')} className="flex flex-col items-center justify-center text-rose-500">
                      <SettingsIcon className="w-5 h-5" />
                      <span className="text-[9px] mt-0.5 font-bold">{activeTranslations.settings}</span>
                    </button>
                  </div>

                </div>
              )}

            </div>

            {/* PHONE BOTTOM VIRTUAL NAV STRIP */}
            <div className="h-5 bg-white flex items-center justify-center z-20">
              <div className="h-1 w-28 bg-slate-300 rounded-full"></div>
            </div>

          </div>

        </div>

        {/* RIGHT COLUMN: THE COMPREHENSIVE FLUTTER DEVELOPER SUITE */}
        <div id="developer-workspace" className="xl:col-span-7 flex flex-col pt-4">
          
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 mb-6">
            <div className="flex items-center space-x-2 text-rose-400">
              <Sparkles className="w-5 h-5" />
              <span className="text-xs uppercase tracking-wider font-mono font-bold">MamaJourney Master developer workspace</span>
            </div>
            <h1 className="text-2xl font-bold text-white mt-1">Flutter Mobile Development Suite</h1>
            <p className="text-sm text-slate-400 mt-1">
              Extract and copy production-ready code files generated with Clean Architecture, GoRouter, and State Management.
            </p>

            <div className="grid grid-cols-3 gap-2 mt-4.5 bg-slate-900 p-1 rounded-xl border border-slate-800">
              <button 
                onClick={() => setDevTab('files')}
                className={`py-2 px-3 text-xs font-bold rounded-lg flex items-center justify-center space-x-1.5 transition-all outline-none ${devTab === 'files' ? 'bg-rose-500 text-white shadow-md' : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50'}`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Clean Flutter Source</span>
              </button>
              <button 
                onClick={() => setDevTab('firestore')}
                className={`py-2 px-3 text-xs font-bold rounded-lg flex items-center justify-center space-x-1.5 transition-all outline-none ${devTab === 'firestore' ? 'bg-rose-500 text-white shadow-md' : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50'}`}
              >
                <DatabaseIcon className="w-3.5 h-3.5" />
                <span>Database Schema</span>
              </button>
              <button 
                onClick={() => setDevTab('manual')}
                className={`py-2 px-3 text-xs font-bold rounded-lg flex items-center justify-center space-x-1.5 transition-all outline-none ${devTab === 'manual' ? 'bg-rose-500 text-white shadow-md' : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50'}`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Setup Blueprint Guide</span>
              </button>
            </div>
          </div>

          {/* TAB CONTENT: SOURCE FILES EXPLORER */}
          {devTab === 'files' && (
            <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 flex flex-col flex-1 min-h-[500px]">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center">
                    <Layers className="w-4 h-4 mr-2 text-rose-500" />
                    <span>Clean Architecture File Tree</span>
                  </h3>
                  <p className="text-xs text-slate-400">Read and copy files for local pubspec setups</p>
                </div>
                
                {/* File search filter */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
                  <input 
                    type="text"
                    value={searchFileText}
                    onChange={(e) => setSearchFileText(e.target.value)}
                    placeholder={activeTranslations.searchFile}
                    className="bg-slate-900 text-slate-200 text-xs py-2 pl-9 pr-4 rounded-xl border border-slate-800 focus:outline-none focus:border-rose-500 w-full sm:w-56"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 flex-1 items-stretch">
                
                {/* File left side List column */}
                <div className="md:col-span-4 bg-slate-900 rounded-2xl p-3 border border-slate-850 max-h-[550px] overflow-y-auto space-y-1.5">
                  {filteredFlutterFiles.map((f, fIdx) => (
                    <div 
                      key={f.path}
                      onClick={() => setSelectedFileIdx(flutterCodeFiles.findIndex(item => item.path === f.path))}
                      className={`p-3 rounded-xl cursor-pointer text-left transition-all border ${selectedFileIdx === flutterCodeFiles.findIndex(item => item.path === f.path) ? 'bg-rose-500/10 border-rose-500 text-rose-300' : 'bg-slate-950/40 border-slate-850 hover:bg-slate-800 text-slate-300'}`}
                    >
                      <div className="flex items-center space-x-2">
                        <FileText className="w-4 h-4 text-rose-400 flex-shrink-0" />
                        <span className="font-mono text-xs truncate">{f.path.split('/').pop()}</span>
                      </div>
                      <p className="text-[10px] text-slate-405 truncate mt-1">
                        {f.path}
                      </p>
                    </div>
                  ))}
                  {filteredFlutterFiles.length === 0 && (
                    <p className="text-xs text-slate-500 text-center py-10">No matching files found.</p>
                  )}
                </div>

                {/* Right side Code Content Viewer column */}
                <div className="md:col-span-8 bg-slate-900 rounded-2xl p-4 border border-slate-850 flex flex-col justify-between max-h-[550px] overflow-hidden">
                  
                  <div>
                    <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-3">
                      <div>
                        <span className="text-[10px] bg-slate-850 text-rose-400 border border-slate-750 font-bold px-2.5 py-0.5 rounded-full font-mono uppercase">
                          {flutterCodeFiles[selectedFileIdx]?.language}
                        </span>
                        <h4 className="text-sm font-bold text-white font-mono mt-1.5">{flutterCodeFiles[selectedFileIdx]?.path}</h4>
                      </div>
                      
                      <button 
                        onClick={() => copyCodeToClipboard(flutterCodeFiles[selectedFileIdx].content)}
                        className="bg-slate-800 text-slate-100 hover:text-white hover:bg-rose-500 font-bold py-2 px-3.5 rounded-xl text-xs flex items-center space-x-1.5 transition-all select-none"
                      >
                        {copiedIndex ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedIndex ? "Copied" : "Copy Code"}</span>
                      </button>
                    </div>
                    
                    <p className="text-xs text-slate-405 leading-relaxed bg-slate-950/40 p-3 rounded-xl border border-slate-800/40 font-medium">
                      {flutterCodeFiles[selectedFileIdx]?.description}
                    </p>
                  </div>

                  <div className="flex-1 mt-4 bg-slate-950 rounded-xl overflow-y-auto p-4 border border-slate-800/60 font-mono text-xs leading-relaxed text-slate-300 antialiased h-[320px]">
                    <pre className="whitespace-pre-wrap">{flutterCodeFiles[selectedFileIdx]?.content}</pre>
                  </div>

                </div>

              </div>

            </div>
          )}

          {/* TAB CONTENT: FIRESTORE SCHEMAS */}
          {devTab === 'firestore' && (
            <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 flex-1 flex flex-col justify-between">
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center">
                    <Layers className="w-4 h-4 mr-2 text-rose-500" />
                    <span>Cloud Firestore Scalable Database Schema</span>
                  </h3>
                  <p className="text-xs text-slate-450 mt-0.5">Secure, highly structured documents representation</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Schema Card 1 */}
                  <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
                      <span className="text-xs font-bold text-rose-400 font-mono">/users</span>
                      <span className="text-[10px] bg-slate-800 text-slate-400 px-2 rounded-full font-mono">User profiles</span>
                    </div>
                    <ul className="space-y-1.5 text-xs font-mono text-slate-300">
                      <li><strong className="text-slate-400">userId</strong>: String (Auth UID)</li>
                      <li><strong className="text-slate-400">name</strong>: String (registered mother name)</li>
                      <li><strong className="text-slate-400">email</strong>: String</li>
                      <li><strong className="text-slate-400">language</strong>: String ("en" or "ms")</li>
                      <li><strong className="text-slate-400">createdAt</strong>: FieldValue.serverTimestamp()</li>
                    </ul>
                  </div>

                  {/* Schema Card 2 */}
                  <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
                      <span className="text-xs font-bold text-rose-400 font-mono">/pregnancy</span>
                      <span className="text-[10px] bg-slate-800 text-slate-400 px-2 rounded-full font-mono">LMP calculations</span>
                    </div>
                    <ul className="space-y-1.5 text-xs font-mono text-slate-300">
                      <li><strong className="text-slate-400">pregnancyId</strong>: String (Auto ID)</li>
                      <li><strong className="text-slate-400">userId</strong>: String</li>
                      <li><strong className="text-slate-400">lmpDate</strong>: Timestamp (First day of last period)</li>
                      <li><strong className="text-slate-400">dueDate</strong>: Timestamp (Estimated LMP + 280 days)</li>
                      <li><strong className="text-slate-400">currentWeek</strong>: Integer (calculated week status)</li>
                    </ul>
                  </div>

                  {/* Schema Card 3 */}
                  <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
                      <span className="text-xs font-bold text-rose-400 font-mono">/appointments</span>
                      <span className="text-[10px] bg-slate-800 text-slate-400 px-2 rounded-full font-mono">Maternity clinic logs</span>
                    </div>
                    <ul className="space-y-1.5 text-xs font-mono text-slate-300">
                      <li><strong className="text-slate-400">appointmentId</strong>: String</li>
                      <li><strong className="text-slate-400">userId</strong>: String</li>
                      <li><strong className="text-slate-400">title</strong>: String</li>
                      <li><strong className="text-slate-400">doctor</strong>: String</li>
                      <li><strong className="text-slate-400">appointmentDate</strong>: Timestamp</li>
                      <li><strong className="text-slate-400">notes</strong>: String</li>
                    </ul>
                  </div>

                  {/* Schema Card 4 */}
                  <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
                      <span className="text-xs font-bold text-rose-400 font-mono">/notifications</span>
                      <span className="text-[10px] bg-slate-800 text-slate-400 px-2 rounded-full font-mono">Push system tokens</span>
                    </div>
                    <ul className="space-y-1.5 text-xs font-mono text-slate-300">
                      <li><strong className="text-slate-400">tokenId</strong>: String</li>
                      <li><strong className="text-slate-400">userId</strong>: String</li>
                      <li><strong className="text-slate-400">fcmToken</strong>: String (Target device push address)</li>
                      <li><strong className="text-slate-400">createdAt</strong>: Timestamp</li>
                    </ul>
                  </div>

                </div>

                <div className="bg-amber-950/30 text-amber-300 p-4 rounded-xl border border-amber-900/40 text-xs font-normal">
                  <span className="font-bold uppercase tracking-wider block mb-1">⚠️ Crucial Security Principle</span>
                  <span>These configurations require the exact secure database logic defined on your `firestore.rules` tab. Unauthenticated users cannot read or inject parameters to arbitrary mother profile nodes.</span>
                </div>
              </div>

            </div>
          )}

          {/* TAB CONTENT: MASTER DEV MANUAL */}
          {devTab === 'manual' && (
            <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 flex flex-col flex-1 min-h-[500px]">
              
              <div className="border-b border-slate-800 pb-3 mb-4 flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center">
                    <BookOpen className="w-5 h-5 mr-2 text-rose-500" />
                    <span>MamaJourney Step-by-Step setup manual</span>
                  </h3>
                  <p className="text-xs text-slate-400">Guide to build and deploy locally</p>
                </div>
                <BookOpen className="w-5 h-5 text-rose-500" />
              </div>

              <div className="space-y-4 text-xs text-slate-300 leading-relaxed overflow-y-auto max-h-[460px] pr-1">
                
                <section className="bg-slate-900 p-4 rounded-xl border border-slate-800">
                  <h4 className="font-bold text-white text-sm mb-1">🏁 Phase 1: Local Flutter Project Initialization</h4>
                  <p className="mt-1">Launch your console and run the command below to bootstrap MamaJourney locally:</p>
                  <code className="block bg-slate-950 p-2.5 rounded-lg text-rose-300 mt-2 font-mono whitespace-pre select-all">
                    flutter create --org com.yourdomain mamajourney
                  </code>
                  <p className="mt-2 text-slate-405">
                    Navigate to the project and copy-paste the contents of <span className="font-mono text-rose-400 font-bold">pubspec.yaml</span> to your local setup directory file, matching dependencies completely.
                  </p>
                </section>

                <section className="bg-slate-900 p-4 rounded-xl border border-slate-800">
                  <h4 className="font-bold text-white text-sm mb-1">🛰️ Phase 2: Firebase Integration Procedures</h4>
                  <p className="mt-1">To connect Firebase to your mobile app:</p>
                  <ol className="list-decimal list-inside space-y-1.5 mt-2 ml-1 text-slate-350">
                    <li>Create a new project on the <strong>Firebase Console</strong> (firebase.google.com).</li>
                    <li>Add your Android/iOS target packages (e.g. <code>com.yourdomain.mamajourney</code>).</li>
                    <li>Download <code>google-services.json</code> (for Android) and copy it into <code>android/app/</code>.</li>
                    <li>Download <code>GoogleService-Info.plist</code> (for iOS) and coordinate it in Xcode workspace.</li>
                    <li>Execute <code>flutterfire configure</code> inside your terminal layout for automatic links.</li>
                  </ol>
                </section>

                <section className="bg-slate-900 p-4 rounded-xl border border-slate-800">
                  <h4 className="font-bold text-white text-sm mb-1">📂 Phase 3: Directory Architecture Mapping</h4>
                  <p className="mt-1">Generate files matching our clean architecture layouts precisely:</p>
                  <div className="font-mono bg-slate-950 p-3 rounded-lg text-emerald-450 mt-2">
                    lib/<br />
                    ├── core/ &nbsp; &nbsp;&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; # routes.dart, theme.dart, constants.dart<br />
                    ├── features/<br />
                    │ &nbsp; ├── auth/ &nbsp; &nbsp;&nbsp; &nbsp; &nbsp; &nbsp; # login_screen.dart, auth_provider.dart<br />
                    │ &nbsp; ├── pregnancy/ &nbsp; &nbsp; &nbsp; # pregnancy_setup_screen.dart, pregnancy_provider.dart<br />
                    │ &nbsp; └── appointments/ &nbsp;&nbsp; # appointment_list_screen.dart, appointment_form_screen.dart<br />
                    ├── services/ &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; # notification_service.dart<br />
                    └── l10n/ &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; # app_en.arb, app_ms.arb
                  </div>
                </section>

                <section className="bg-slate-900 p-4 rounded-xl border border-slate-800">
                  <h4 className="font-bold text-white text-sm mb-1">💬 Phase 8: Multi-Language setting configuration</h4>
                  <p className="mt-1">Create ARB files inside <code>lib/l10n/</code> on local structures to enable instant toggling:</p>
                  <div className="font-mono bg-slate-950 p-2.5 rounded-lg text-rose-300 mt-2">
                    // For english app_en.arb:<br />
                    {"{"}<br />
                    &nbsp;&nbsp;"welcome": "Welcome back",<br />
                    &nbsp;&nbsp;"selectLanguage": "Select Language"<br />
                    {"}"}
                  </div>
                </section>

                <section className="bg-slate-900 p-4 rounded-xl border border-slate-850">
                  <h4 className="font-bold text-white text-sm mb-1">🧹 Common Setup Gotchas & Prevention</h4>
                  <ul className="list-disc list-inside space-y-1 mt-1 text-slate-400">
                    <li><strong className="text-rose-400 font-bold">Timezone crashes on Android</strong>: Ensure <code>tz.initializeTimeZones()</code> is executed inside main before registering.</li>
                    <li><strong className="text-rose-400 font-bold">Unauthenticated Firestore queries</strong>: Rules of database should allow matching owner credentials precisely before writing entries.</li>
                    <li><strong className="text-rose-400 font-bold">Location Permissions</strong>: Adjust <code>AndroidManifest.xml</code> properly to verify alarms are authorized.</li>
                  </ul>
                </section>

              </div>

            </div>
          )}

        </div>

      </div>

      {/* FOOTER METADATA INDICATOR */}
      <footer className="border-t border-slate-800 bg-slate-950 py-4 px-6 text-center text-xs text-slate-500">
        <p>© 2026 MamaJourney. Designed comprehensively with clean Riverpod view controllers, Firebase Security Guidelines and Material 3 layouts.</p>
      </footer>

    </div>
  );
}

// Inline fallback helper just in case DatabaseIcon is required
function DatabaseIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5V19A9 3 0 0 0 21 19V5" />
      <path d="M3 12A9 3 0 0 0 21 12" />
    </svg>
  );
}
