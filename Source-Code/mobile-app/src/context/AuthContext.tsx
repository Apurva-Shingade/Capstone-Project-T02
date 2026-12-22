import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

export interface UserProfile {
  uid: string;
  fullName: string;
  identifier: string;
  phone: string;
  farmLocation: string;
  authProvider: 'password' | 'otp' | 'google';
}

export interface SignUpInput {
  fullName: string;
  phone: string;
  farmLocation: string;
  password: string;
}

interface AuthContextValue {
  user: UserProfile | null;
  isAuthenticated: boolean;
  isSubmitting: boolean;
  signInWithCredentials: (identifier: string, password: string) => Promise<void>;
  signInWithOtp: (phone: string, otpCode: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signUp: (input: SignUpInput) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function wait(ms: number) {
  return new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });
}

function inferNameFromIdentifier(identifier: string): string {
  const trimmed = identifier.trim();
  if (trimmed.includes('@')) {
    const localPart = trimmed.split('@')[0] || 'Farmer';
    return localPart
      .replace(/[._-]+/g, ' ')
      .replace(/\b\w/g, (char) => char.toUpperCase());
  }
  return 'Rajesh Patil';
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const signInWithCredentials = useCallback(async (identifier: string, _password: string) => {
    setIsSubmitting(true);
    try {
      // TODO: Replace with Firebase Auth (signInWithEmailAndPassword / phone credential)
      await wait(350);
      const normalized = identifier.trim();
      const digitsOnly = normalized.replace(/\D/g, '');
      const phone = digitsOnly.length >= 10 ? `+91 ${digitsOnly.slice(-10)}` : '+91 9876543210';

      setUser({
        uid: 'mock-esp32-farmer-01',
        fullName: inferNameFromIdentifier(normalized),
        identifier: normalized,
        phone,
        farmLocation: 'Khamgaon, Maharashtra',
        authProvider: 'password',
      });
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  const signInWithOtp = useCallback(async (phone: string, _otpCode: string) => {
    setIsSubmitting(true);
    try {
      // TODO: Replace with Firebase Phone Auth OTP verification
      await wait(350);
      const digits = phone.replace(/\D/g, '').slice(-10);
      setUser({
        uid: 'mock-esp32-otp-01',
        fullName: 'Farm Operator',
        identifier: `+91 ${digits}`,
        phone: `+91 ${digits}`,
        farmLocation: 'Khamgaon, Maharashtra',
        authProvider: 'otp',
      });
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  const signInWithGoogle = useCallback(async () => {
    setIsSubmitting(true);
    try {
      // TODO: Replace with Firebase Google Sign-In credential flow
      await wait(350);
      setUser({
        uid: 'mock-esp32-google-01',
        fullName: 'Capstone Farm Admin',
        identifier: 'farm.t02@smartirrigation.in',
        phone: '+91 9876543210',
        farmLocation: 'Khamgaon, Maharashtra',
        authProvider: 'google',
      });
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  const signUp = useCallback(async (input: SignUpInput) => {
    setIsSubmitting(true);
    try {
      // TODO: Replace with Firebase Auth createUser + Realtime Database profile write
      await wait(400);
      const digits = input.phone.replace(/\D/g, '').slice(-10);
      setUser({
        uid: 'mock-esp32-new-01',
        fullName: input.fullName.trim(),
        identifier: `+91 ${digits}`,
        phone: `+91 ${digits}`,
        farmLocation: input.farmLocation.trim(),
        authProvider: 'password',
      });
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  const signOut = useCallback(async () => {
    // TODO: Replace with Firebase Auth signOut()
    setUser(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: user !== null,
      isSubmitting,
      signInWithCredentials,
      signInWithOtp,
      signInWithGoogle,
      signUp,
      signOut,
    }),
    [
      user,
      isSubmitting,
      signInWithCredentials,
      signInWithOtp,
      signInWithGoogle,
      signUp,
      signOut,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
