import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, doc, setDoc, getDocFromServer } from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// Initialize Firestore with custom database ID (CRITICAL: Required for AI Studio multi-database)
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

// Initialize Auth
export const auth = getAuth(app);

// Operation types for standard error handling
export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid || null,
      email: auth.currentUser?.email || null,
      emailVerified: auth.currentUser?.emailVerified || null,
      isAnonymous: auth.currentUser?.isAnonymous || null,
      tenantId: auth.currentUser?.tenantId || null,
      providerInfo: auth.currentUser?.providerData?.map((provider) => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error:', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Initial connection test on application startup
export async function testConnection(): Promise<boolean> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    return true;
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.warn('Firebase connection note: client offline or waiting for sync.');
    }
    return false;
  }
}

// Lead interface and firestore save helper
export interface LeadRecord {
  fullName: string;
  businessEmail: string;
  phoneNumber: string;
  companyName: string;
  planPreference: 'starter' | 'enterprise' | 'receptionist' | 'chief-of-staff' | 'concierge' | 'suite' | string;
  source: string;
  createdAt: string;
}

export async function saveLeadToFirestore(lead: LeadRecord): Promise<string> {
  const leadId = `lead_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
  const path = `leads/${leadId}`;
  try {
    await setDoc(doc(db, 'leads', leadId), {
      fullName: lead.fullName,
      businessEmail: lead.businessEmail,
      phoneNumber: lead.phoneNumber,
      companyName: lead.companyName,
      planPreference: lead.planPreference,
      source: lead.source,
      createdAt: lead.createdAt,
    });
    return leadId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

// Waitlist entry interface and firestore save helper
export interface WaitlistRecord {
  email: string;
  product: string;
  createdAt: string;
}

export async function saveWaitlistToFirestore(entry: WaitlistRecord): Promise<string> {
  const waitlistId = `waitlist_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
  const path = `waitlist/${waitlistId}`;
  try {
    await setDoc(doc(db, 'waitlist', waitlistId), {
      email: entry.email,
      product: entry.product,
      createdAt: entry.createdAt,
    });
    return waitlistId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}
