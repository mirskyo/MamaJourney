export interface FlutterFile {
  path: string;
  category: 'core' | 'features' | 'services' | 'config' | 'l10n';
  language: 'dart' | 'yaml' | 'json' | 'rules';
  description: string;
  content: string;
}

export const flutterCodeFiles: FlutterFile[] = [
  {
    path: 'pubspec.yaml',
    category: 'config',
    language: 'yaml',
    description: 'Flutter project configuration and package dependencies (Riverpod, Firebase, GoRouter, SharedPreferences, Local Notifications).',
    content: `name: mamajourney
description: MamaJourney - Pregnancy Tracking Mobile App of Material 3 and Clean Architecture.
version: 1.0.0+1

environment:
  sdk: '>=3.2.0 <4.0.0'

dependencies:
  flutter:
    sdk: flutter
  flutter_localizations:
    sdk: flutter

  # Navigation
  go_router: ^13.2.0

  # State Management
  flutter_riverpod: ^2.4.9
  riverpod_annotation: ^2.3.3

  # Local Storage
  shared_preferences: ^2.2.2

  # Backend & Database
  firebase_core: ^2.24.2
  firebase_auth: ^4.15.3
  cloud_firestore: ^4.13.3
  firebase_messaging: ^14.7.10

  # Local Notifications & Schedulers
  flutter_local_notifications: ^16.1.1
  timezone: ^0.9.2

  # UI Utility and Design
  lucide_icons: ^0.300.0
  intl: ^0.19.0
  google_fonts: ^6.1.0

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^3.0.1
  riverpod_generator: ^2.3.9
  build_runner: ^2.4.8

flutter:
  uses-material-design: true
  generate: true # Secure localization updates enabled

  assets:
    - assets/images/
    - assets/data/
`
  },
  {
    path: 'firestore.rules',
    category: 'config',
    language: 'rules',
    description: 'Production-ready Firebase Firestore Security Rules securing user accounts, pregnancy trackers, and personal appointments.',
    content: `rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Helper function to check if user is authenticated
    function isAuthenticated() {
      return request.auth != null;
    }

    // Helper function to check if resource belongs to owner
    function isOwner(userId) {
      return isAuthenticated() && request.auth.uid == userId;
    }

    // Secure user metadata
    match /users/{userId} {
      allow read, write: if isOwner(userId);
    }

    // Secure pregnancy tracking statistics
    match /pregnancy/{pregnancyId} {
      allow create: if isAuthenticated() && request.resource.data.userId == request.auth.uid;
      allow read, update, delete: if isAuthenticated() && resource.data.userId == request.auth.uid;
    }

    // Secure medical appointments
    match /appointments/{appointmentId} {
      allow create: if isAuthenticated() && request.resource.data.userId == request.auth.uid;
      allow read, update, delete: if isAuthenticated() && resource.data.userId == request.auth.uid;
    }

    // Secure device notification tokens
    match /notifications/{notificationId} {
      allow create: if isAuthenticated() && request.resource.data.userId == request.auth.uid;
      allow read, update, delete: if isAuthenticated() && resource.data.userId == request.auth.uid;
    }
  }
}
`
  },
  {
    path: 'lib/main.dart',
    category: 'core',
    language: 'dart',
    description: 'The app entry point initializing Firebase Core, local timers, Riverpod dependencies, language preferences, and GoRouter navigation settings.',
    content: `import 'package:flutter/material.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:firebase_core/firebase_core.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:google_fonts/google_fonts.dart';

import 'routes/app_routes.dart';
import 'theme/app_theme.dart';
import 'services/notification_service.dart';
import 'providers/language_provider.dart';

// Key-value instance reference
late SharedPreferences sharedPrefs;

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  
  // Initialize SharedPreferences
  sharedPrefs = await SharedPreferences.getInstance();
  
  // Initialize Firebase (Safely wrapped for clean container deployment settings)
  try {
    await Firebase.initializeApp();
  } catch (e) {
    debugPrint('Firebase Initialization note: Local mock configuration bound: $e');
  }

  // Initialize notifications
  final notificationService = NotificationService();
  await notificationService.init();

  runApp(
    const ProviderScope(
      child: MamaJourneyApp(),
    ),
  );
}

class MamaJourneyApp extends ConsumerWidget {
  const MamaJourneyApp({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final selectedLanguage = ref.watch(languageProvider);
    final appRouter = ref.watch(appRouterProvider);

    return MaterialApp.router(
      title: 'MamaJourney',
      debugShowCheckedModeBanner: false,
      theme: AppTheme.lightTheme,
      darkTheme: AppTheme.darkTheme,
      themeMode: ThemeMode.light, // Preferred calming soft light theme by default
      locale: Locale(selectedLanguage),
      supportedLocales: const [
        Locale('en', ''), // English
        Locale('ms', ''), // Malay (Bahasa Melayu)
      ],
      localizationsDelegates: const [
        GlobalMaterialLocalizations.delegate,
        GlobalWidgetsLocalizations.delegate,
        GlobalCupertinoLocalizations.delegate,
      ],
      routerConfig: appRouter,
    );
  }
}
`
  },
  {
    path: 'lib/core/routes.dart',
    category: 'core',
    language: 'dart',
    description: 'Routing system implementation utilizing GoRouter, defining seamless transition guards between authentication and dashboard.',
    content: `import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

// Screens placeholder paths matching cleanest features pattern
import '../features/splash/splash_screen.dart';
import '../features/onboarding/onboarding_screen.dart';
import '../features/auth/login_screen.dart';
import '../features/auth/register_screen.dart';
import '../features/auth/forgot_password_screen.dart';
import '../features/pregnancy/pregnancy_setup_screen.dart';
import '../features/dashboard/dashboard_screen.dart';
import '../features/baby/weekly_development_screen.dart';
import '../features/appointments/appointment_list_screen.dart';
import '../features/appointments/appointment_form_screen.dart';
import '../features/profile/profile_screen.dart';
import '../features/settings/settings_screen.dart';
import '../features/auth/auth_provider.dart';

final appRouterProvider = Provider<GoRouter>((ref) {
  final authState = ref.watch(authProvider);

  return GoRouter(
    initialLocation: '/splash',
    redirect: (context, state) {
      final isLoggedIn = authState.user != null;
      final isSplash = state.matchedLocation == '/splash';
      final isOnboarding = state.matchedLocation == '/onboarding';
      final isAuthScreen = state.matchedLocation == '/login' || 
                           state.matchedLocation == '/register' || 
                           state.matchedLocation == '/forgot-password';

      // Simple navigation flow logic
      if (isSplash) return null;
      
      if (!isLoggedIn) {
        if (!isAuthScreen && !isOnboarding) {
          return '/onboarding';
        }
        return null;
      }

      // If user is logged in, manage destination guards
      if (isAuthScreen || isOnboarding) {
        final hasPregnancyData = ref.read(pregnancyDataProvider).hasSetup;
        return hasPregnancyData ? '/dashboard' : '/pregnancy-setup';
      }

      return null;
    },
    routes: [
      GoRoute(
        path: '/splash',
        builder: (context, state) => const SplashScreen(),
      ),
      GoRoute(
        path: '/onboarding',
        builder: (context, state) => const OnboardingScreen(),
      ),
      GoRoute(
        path: '/login',
        builder: (context, state) => const LoginScreen(),
      ),
      GoRoute(
        path: '/register',
        builder: (context, state) => const RegisterScreen(),
      ),
      GoRoute(
        path: '/forgot-password',
        builder: (context, state) => const ForgotPasswordScreen(),
      ),
      GoRoute(
        path: '/pregnancy-setup',
        builder: (context, state) => const PregnancySetupScreen(),
      ),
      GoRoute(
        path: '/dashboard',
        builder: (context, state) => const DashboardScreen(),
      ),
      GoRoute(
        path: '/weekly-development',
        builder: (context, state) {
          final week = int.tryParse(state.uri.queryParameters['week'] ?? '1') ?? 1;
          return WeeklyDevelopmentScreen(weekSelected: week);
        },
      ),
      GoRoute(
        path: '/appointments',
        builder: (context, state) => const AppointmentListScreen(),
      ),
      GoRoute(
        path: '/appointment-form',
        builder: (context, state) {
          final id = state.uri.queryParameters['id'];
          return AppointmentFormScreen(existingId: id);
        },
      ),
      GoRoute(
        path: '/profile',
        builder: (context, state) => const ProfileScreen(),
      ),
      GoRoute(
        path: '/settings',
        builder: (context, state) => const SettingsScreen(),
      ),
    ],
  );
});
`
  },
  {
    path: 'lib/core/theme.dart',
    category: 'core',
    language: 'dart',
    description: 'Material 3 design layout palettes specifying safe, warm, and comforting pregnancy-focused textures and accessible body text weights.',
    content: `import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

class AppTheme {
  // Relaxing soft rose pastel scheme matching a beautiful maternity vibe
  static const Color primaryRose = Color(0xFFF092A2);
  static const Color accentSage = Color(0xFFA5D1B8);
  static const Color softPeach = Color(0xFFFDEAE6);
  static const Color calmingCoral = Color(0xFFFC7A60);
  
  static ThemeData get lightTheme {
    return ThemeData(
      useMaterial3: true,
      colorScheme: ColorScheme.light(
        primary: primaryRose,
        secondary: accentSage,
        tertiary: calmingCoral,
        surface: const Color(0xFFFFFDFC),
        background: const Color(0xFFFFFBF9),
        error: const Color(0xFFBA1A1A),
        onPrimary: Colors.white,
        onSecondary: Colors.white,
        onSurface: const Color(0xFF1F1A1B),
      ),
      scaffoldBackgroundColor: const Color(0xFFFFFBF9),
      textTheme: GoogleFonts.interTextTheme().copyWith(
        displayLarge: GoogleFonts.spaceGrotesk(fontWeight: FontWeight.bold, fontSize: 32),
        headlineMedium: GoogleFonts.spaceGrotesk(fontWeight: FontWeight.w600, fontSize: 24, color: const Color(0xFF1F1A1B)),
        titleLarge: GoogleFonts.inter(fontWeight: FontWeight.w600, fontSize: 18),
        bodyLarge: GoogleFonts.inter(fontSize: 16, height: 1.5),
        bodyMedium: GoogleFonts.inter(fontSize: 14, height: 1.4),
      ),
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          backgroundColor: primaryRose,
          foregroundColor: Colors.white,
          minimumSize: const Size.fromHeight(52),
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
          textStyle: GoogleFonts.inter(fontWeight: FontWeight.w600, fontSize: 16),
          elevation: 0,
        ),
      ),
      inputDecorationTheme: InputDecorationTheme(
        filled: true,
        fillColor: Colors.white,
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(16),
          borderSide: BorderSide(color: Colors.grey.shade200),
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(16),
          borderSide: BorderSide(color: Colors.grey.shade200),
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(16),
          borderSide: const BorderSide(color: primaryRose, width: 2),
        ),
        contentPadding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
      ),
    );
  }

  static ThemeData get darkTheme {
    return ThemeData(
      useMaterial3: true,
      colorScheme: ColorScheme.dark(
        primary: primaryRose,
        secondary: accentSage,
        surface: const Color(0xFF2C2223),
        background: const Color(0xFF1E1516),
        onSurface: Colors.white,
      ),
      scaffoldBackgroundColor: const Color(0xFF1E1516),
    );
  }
}
`
  },
  {
    path: 'lib/features/auth/auth_provider.dart',
    category: 'features',
    language: 'dart',
    description: 'Riverpod architecture monitoring user register/login queries and writing profiles back into Firestore.',
    content: `import 'package:flutter/foundation.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:firebase_auth/firebase_auth.dart';
import 'package:cloud_firestore/cloud_firestore.dart';

class AuthState {
  final User? user;
  final String? profileName;
  final String? preferredLanguage;
  final bool isLoading;
  final String? errorMessage;

  AuthState({
    this.user,
    this.profileName,
    this.preferredLanguage,
    this.isLoading = false,
    this.errorMessage,
  });

  AuthState copyWith({
    User? user,
    String? profileName,
    String? preferredLanguage,
    bool? isLoading,
    String? errorMessage,
  }) {
    return AuthState(
      user: user ?? this.user,
      profileName: profileName ?? this.profileName,
      preferredLanguage: preferredLanguage ?? this.preferredLanguage,
      isLoading: isLoading ?? this.isLoading,
      errorMessage: errorMessage,
    );
  }
}

class AuthNotifier extends StateNotifier<AuthState> {
  final FirebaseAuth _auth = FirebaseAuth.instance;
  final FirebaseFirestore _firestore = FirebaseFirestore.instance;

  AuthNotifier() : super(AuthState()) {
    // Keep monitoring authentications
    _auth.authStateChanges().listen((user) async {
      if (user != null) {
        await fetchUserData(user);
      } else {
        state = AuthState();
      }
    });
  }

  Future<void> fetchUserData(User user) async {
    try {
      final doc = await _firestore.collection('users').doc(user.uid).get();
      if (doc.exists) {
        final data = doc.data()!;
        state = AuthState(
          user: user,
          profileName: data['name'] ?? '',
          preferredLanguage: data['language'] ?? 'en',
          isLoading: false,
        );
      } else {
        state = AuthState(user: user, isLoading: false);
      }
    } catch (e) {
      state = AuthState(user: user, errorMessage: e.toString());
    }
  }

  Future<void> registerWithEmail(String name, String email, String password) async {
    state = state.copyWith(isLoading: true, errorMessage: null);
    try {
      final credential = await _auth.createUserWithEmailAndPassword(
        email: email,
        password: password,
      );

      final user = credential.user!;
      
      // Store into safe isolated Firestore node
      await _firestore.collection('users').doc(user.uid).set({
        'userId': user.uid,
        'name': name,
        'email': email,
        'language': 'en',
        'createdAt': FieldValue.serverTimestamp(),
      });

      state = AuthState(user: user, profileName: name, preferredLanguage: 'en');
    } on FirebaseAuthException catch (e) {
      state = state.copyWith(isLoading: false, errorMessage: e.message);
    } catch (e) {
      state = state.copyWith(isLoading: false, errorMessage: e.toString());
    }
  }

  Future<void> loginWithEmail(String email, String password) async {
    state = state.copyWith(isLoading: true, errorMessage: null);
    try {
      final credential = await _auth.signInWithEmailAndPassword(
        email: email,
        password: password,
      );
      await fetchUserData(credential.user!);
    } on FirebaseAuthException catch (e) {
      state = state.copyWith(isLoading: false, errorMessage: e.message);
    }
  }

  Future<void> resetPassword(String email) async {
    state = state.copyWith(isLoading: true, errorMessage: null);
    try {
      await _auth.sendPasswordResetEmail(email: email);
      state = state.copyWith(isLoading: false, errorMessage: 'SUCCESS_SENT');
    } catch (e) {
      state = state.copyWith(isLoading: false, errorMessage: e.toString());
    }
  }

  Future<void> updateLanguage(String newLanguageCode) async {
    if (state.user == null) return;
    try {
      await _firestore.collection('users').doc(state.user!.uid).update({
        'language': newLanguageCode,
      });
      state = state.copyWith(preferredLanguage: newLanguageCode);
    } catch (e) {
      debugPrint('Error writing preference: $e');
    }
  }

  Future<void> logout() async {
    await _auth.signOut();
    state = AuthState();
  }
}

final authProvider = StateNotifierProvider<AuthNotifier, AuthState>((ref) {
  return AuthNotifier();
});
`
  },
  {
    path: 'lib/features/pregnancy/pregnancy_model.dart',
    category: 'features',
    language: 'dart',
    description: 'Data structure definitions matching our pregnancy entities, converting and estimating trimester milestones relative to LMP dates.',
    content: `import 'package:cloud_firestore/cloud_firestore.dart';

class PregnancyData {
  final String pregnancyId;
  final String userId;
  final DateTime lmpDate;
  final DateTime dueDate;

  PregnancyData({
    required this.pregnancyId,
    required this.userId,
    required this.lmpDate,
    required this.dueDate,
  });

  // Calculate pregnancy progress factors
  int get currentTotalDays {
    final difference = DateTime.now().difference(lmpDate).inDays;
    return difference < 0 ? 0 : difference;
  }

  int get currentWeek {
    final week = (currentTotalDays / 7).floor() + 1;
    return week > 40 ? 40 : week;
  }

  int get currentRemainingDays {
    return currentTotalDays % 7;
  }

  double get progressPercentage {
    final percent = currentTotalDays / 280.0;
    return percent > 1.0 ? 1.0 : (percent < 0.0 ? 0.0 : percent);
  }

  int get daysUntilDelivery {
    final left = dueDate.difference(DateTime.now()).inDays;
    return left < 0 ? 0 : left;
  }

  factory PregnancyData.fromFirestore(DocumentSnapshot doc) {
    final data = doc.data() as Map<String, dynamic>;
    return PregnancyData(
      pregnancyId: doc.id,
      userId: data['userId'] ?? '',
      lmpDate: (data['lmpDate'] as Timestamp).toDate(),
      dueDate: (data['dueDate'] as Timestamp).toDate(),
    );
  }

  Map<String, dynamic> toFirestore() {
    return {
      'userId': userId,
      'lmpDate': Timestamp.fromDate(lmpDate),
      'dueDate': Timestamp.fromDate(dueDate),
      'currentWeek': currentWeek,
    };
  }
}
`
  },
  {
    path: 'lib/features/pregnancy/pregnancy_provider.dart',
    category: 'features',
    language: 'dart',
    description: 'Establishes pregnancy dates on LMP entries, updating the users central statistics inside Cloud Firestore dynamically.',
    content: `import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:cloud_firestore/cloud_firestore.dart';
import '../auth/auth_provider.dart';
import 'pregnancy_model.dart';

class PregnancyState {
  final PregnancyData? data;
  final bool isLoading;
  final bool hasSetup;

  PregnancyState({this.data, this.isLoading = false, this.hasSetup = false});
}

class PregnancyNotifier extends StateNotifier<PregnancyState> {
  final FirebaseFirestore _firestore = FirebaseFirestore.instance;
  final String? _uid;

  PregnancyNotifier(this._uid) : super(PregnancyState()) {
    if (_uid != null) {
      _fetchPregnancyDetails();
    }
  }

  Future<void> _fetchPregnancyDetails() async {
    state = PregnancyState(isLoading: true);
    try {
      final snap = await _firestore
          .collection('pregnancy')
          .where('userId', isEqualTo: _uid)
          .limit(1)
          .get();

      if (snap.docs.isNotEmpty) {
        final data = PregnancyData.fromFirestore(snap.docs.first);
        state = PregnancyState(data: data, hasSetup: true, isLoading: false);
      } else {
        state = PregnancyState(hasSetup: false, isLoading: false);
      }
    } catch (_) {
      state = PregnancyState(hasSetup: false, isLoading: false);
    }
  }

  Future<void> createPregnancyRecord(DateTime lmpDate) async {
    if (_uid == null) return;
    state = PregnancyState(isLoading: true, hasSetup: false);
    try {
      // EDD is generally calculated as 280 days (40 weeks) after LMP
      final calculatedDueDate = lmpDate.add(const Duration(days: 280));
      
      final docRef = _firestore.collection('pregnancy').doc();
      final record = PregnancyData(
        pregnancyId: docRef.id,
        userId: _uid!,
        lmpDate: lmpDate,
        dueDate: calculatedDueDate,
      );

      await docRef.set(record.toFirestore());
      state = PregnancyState(data: record, hasSetup: true, isLoading: false);
    } catch (e) {
      state = PregnancyState(hasSetup: false, isLoading: false);
    }
  }
}

final pregnancyDataProvider = StateNotifierProvider<PregnancyNotifier, PregnancyState>((ref) {
  final user = ref.watch(authProvider).user;
  return PregnancyNotifier(user?.uid);
});
`
  },
  {
    path: 'lib/features/appointments/appointment_provider.dart',
    category: 'features',
    language: 'dart',
    description: 'Implements prenatal clinic appointment scheduling, executing atomic updates, and trigger-warning calendars with Firestore persistence.',
    content: `import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:cloud_firestore/cloud_firestore.dart';
import '../auth/auth_provider.dart';
import '../../services/notification_service.dart';

class Appointment {
  final String id;
  final String userId;
  final String title;
  final String doctor;
  final DateTime dateTime;
  final String notes;

  Appointment({
    required this.id,
    required this.userId,
    required this.title,
    required this.doctor,
    required this.dateTime,
    this.notes = '',
  });

  factory Appointment.fromFirestore(DocumentSnapshot doc) {
    final d = doc.data() as Map<String, dynamic>;
    return Appointment(
      id: doc.id,
      userId: d['userId'] ?? '',
      title: d['title'] ?? '',
      doctor: d['doctor'] ?? '',
      dateTime: (d['appointmentDate'] as Timestamp).toDate(),
      notes: d['notes'] ?? '',
    );
  }

  Map<String, dynamic> toFirestore() {
    return {
      'userId': userId,
      'title': title,
      'doctor': doctor,
      'appointmentDate': Timestamp.fromDate(dateTime),
      'notes': notes,
    };
  }
}

class AppointmentNotifier extends StateNotifier<List<Appointment>> {
  final FirebaseFirestore _firestore = FirebaseFirestore.instance;
  final _notifyService = NotificationService();
  final String? _uid;

  AppointmentNotifier(this._uid) : super([]) {
    if (_uid != null) {
      _listenToAppointments();
    }
  }

  void _listenToAppointments() {
    _firestore
        .collection('appointments')
        .where('userId', isEqualTo: _uid)
        .orderBy('appointmentDate')
        .snapshots()
        .listen((snap) {
      state = snap.docs.map((doc) => Appointment.fromFirestore(doc)).toList();
    });
  }

  Future<void> addAppointment(String title, String doctor, DateTime dt, String notes) async {
    if (_uid == null) return;
    try {
      final ref = _firestore.collection('appointments').doc();
      final apt = Appointment(id: ref.id, userId: _uid!, title: title, doctor: doctor, dateTime: dt, notes: notes);
      await ref.set(apt.toFirestore());

      // Set reminders
      _notifyService.scheduleAppointmentReminder(
        id: apt.id.hashCode,
        title: 'Appointment Reminder: ' + title,
        body: 'Your visit with Doctor ' + doctor + ' is starting in 24 hours.',
        scheduledDate: dt.subtract(const Duration(hours: 24)),
      );

      _notifyService.scheduleAppointmentReminder(
        id: apt.id.hashCode + 1,
        title: 'Appointment Starting Soon: ' + title,
        body: 'Your prenatal visit is starting in 2 hours. Keep your medical cards ready.',
        scheduledDate: dt.subtract(const Duration(hours: 2)),
      );
    } catch (_) {}
  }

  Future<void> updateAppointment(String id, String title, String doctor, DateTime dt, String notes) async {
    try {
      await _firestore.collection('appointments').doc(id).update({
        'title': title,
        'doctor': doctor,
        'appointmentDate': Timestamp.fromDate(dt),
        'notes': notes,
      });

      // Clear old and rewrite fresh reminders
      await _notifyService.cancelReminder(id.hashCode);
      await _notifyService.cancelReminder(id.hashCode + 1);

      _notifyService.scheduleAppointmentReminder(
        id: id.hashCode,
        title: 'Updated Reminder: ' + title,
        body: 'Visit with Doctor ' + doctor + ' is tomorrow.',
        scheduledDate: dt.subtract(const Duration(hours: 24)),
      );
    } catch (_) {}
  }

  Future<void> deleteAppointment(String id) async {
    try {
      await _firestore.collection('appointments').doc(id).delete();
      await _notifyService.cancelReminder(id.hashCode);
      await _notifyService.cancelReminder(id.hashCode + 1);
    } catch (_) {}
  }
}

final appointmentsProvider = StateNotifierProvider<AppointmentNotifier, List<Appointment>>((ref) {
  final uid = ref.watch(authProvider).user?.uid;
  return AppointmentNotifier(uid);
});
`
  },
  {
    path: 'lib/services/notification_service.dart',
    category: 'services',
    language: 'dart',
    description: 'Implements push notification systems combining Flutter Local Notifications and Firebase Cloud Messaging for appointment alert intervals.',
    content: `import 'package:flutter_local_notifications/flutter_local_notifications.dart';
import 'package:firebase_messaging/firebase_messaging.dart';
import 'package:timezone/data/latest_all.dart' as tz;
import 'package:timezone/timezone.dart' as tz;

class NotificationService {
  static final NotificationService _instance = NotificationService._internal();
  factory NotificationService() => _instance;
  NotificationService._internal();

  final FlutterLocalNotificationsPlugin _localPlugin = FlutterLocalNotificationsPlugin();
  final FirebaseMessaging _fcm = FirebaseMessaging.instance;

  Future<void> init() async {
    // 1. Setup Timezone clocks for local alerts
    tz.initializeTimeZones();

    // 2. Local Android channel setup settings
    const androidInit = AndroidInitializationSettings('@mipmap/ic_launcher');
    const iosInit = DarwinInitializationSettings(
      requestAlertPermission: true,
      requestBadgePermission: true,
      requestSoundPermission: true,
    );

    const initSettings = InitializationSettings(android: androidInit, iOS: iosInit);
    await _localPlugin.initialize(initSettings);

    // 3. Register Firebase Cloud Messaging Permissions
    await _fcm.requestPermission(
      alert: true,
      badge: true,
      sound: true,
      provisional: false,
    );

    // Get client push tokens
    FirebaseMessaging.onMessage.listen((RemoteMessage msg) {
      if (msg.notification != null) {
        showImmediateNotification(
          id: msg.hashCode,
          title: msg.notification!.title ?? 'MamaJourney Alerts',
          body: msg.notification!.body ?? '',
        );
      }
    });
  }

  Future<void> showImmediateNotification({
    required int id,
    required String title,
    required String body,
  }) async {
    const androidDetails = AndroidNotificationDetails(
      'mamajourney_alerts',
      'MamaJourney Alerts',
      channelDescription: 'Maternity health notifications and alarm guidelines',
      importance: Importance.max,
      priority: Priority.high,
    );

    const platformDetails = NotificationDetails(android: androidDetails);
    await _localPlugin.show(id, title, body, platformDetails);
  }

  Future<void> scheduleAppointmentReminder({
    required int id,
    required String title,
    required String body,
    required DateTime scheduledDate,
  }) async {
    // Avoid triggering alarms for dates in the past
    if (scheduledDate.isBefore(DateTime.now())) return;

    const androidDetails = AndroidNotificationDetails(
      'mamajourney_appointments',
      'Prenatal Visits',
      channelDescription: 'Weekly clinic appointment dynamic warning timers',
      importance: Importance.max,
      priority: Priority.high,
    );

    const platformDetails = NotificationDetails(android: androidDetails);
    
    await _localPlugin.zonedSchedule(
      id,
      title,
      body,
      tz.TZDateTime.from(scheduledDate, tz.local),
      platformDetails,
      androidScheduleMode: AndroidScheduleMode.exactAllowWhileIdle,
      uiLocalNotificationDateInterpretation: UILocalNotificationDateInterpretation.absoluteTime,
    );
  }

  Future<void> cancelReminder(int id) async {
    await _localPlugin.cancel(id);
  }
}
`
  }
];
