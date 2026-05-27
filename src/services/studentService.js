import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
  serverTimestamp,
  getDoc,
  setDoc,
} from 'firebase/firestore';
import { db } from '../firebase';
import { uploadProfileImage } from './storageService';
import { getLoginProvider } from './authService';
import { logFirebaseError, withTimeout } from '../utils/firebaseHelpers';

const STUDENTS_COLLECTION = 'students';
const PROFILES_COLLECTION = 'profiles';

function sortStudentsByDate(docs) {
  return docs
    .map((d) => ({ id: d.id, ...d.data() }))
    .sort((a, b) => {
      const aMs = a.createdAt?.toMillis?.() ?? 0;
      const bMs = b.createdAt?.toMillis?.() ?? 0;
      return bMs - aMs;
    });
}

/**
 * Real-time Firestore listener — no mock data.
 * Uses collection snapshot + client sort (no composite index required).
 */
export function subscribeToStudents(callback, onError) {
  console.log('[Firebase:Firestore] Subscribing to students collection...');

  return onSnapshot(
    collection(db, STUDENTS_COLLECTION),
    (snapshot) => {
      const students = sortStudentsByDate(snapshot.docs);
      console.log('[Firebase:Firestore] Students read:', students.length, 'documents');
      callback(students);
    },
    (error) => {
      logFirebaseError('subscribeToStudents', error);
      onError?.(error);
      callback([]);
    }
  );
}

export async function createStudent(user, formData, imageFile, onUploadProgress) {
  console.log('[Firebase:Firestore] Creating student for uid:', user.uid);

  let profileImage = user.photoURL || '';

  if (imageFile) {
    profileImage = await uploadProfileImage(
      imageFile,
      user.uid,
      'students',
      onUploadProgress
    );
  }

  const docData = {
    fullName: formData.fullName.trim(),
    course: formData.course,
    semester: formData.semester,
    collegeName: formData.collegeName.trim(),
    skills: formData.skills || [],
    bio: formData.bio.trim(),
    profileImage,
    email: user.email || '',
    uid: user.uid,
    loginProvider: getLoginProvider(user),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  const docRef = await withTimeout(
    addDoc(collection(db, STUDENTS_COLLECTION), docData),
    30000,
    'Save student to Firestore'
  );

  console.log('[Firebase:Firestore] Student created with id:', docRef.id);
  return docRef;
}

export async function updateStudent(
  studentId,
  uid,
  formData,
  imageFile,
  existingImage,
  onUploadProgress
) {
  console.log('[Firebase:Firestore] Updating student:', studentId);

  let profileImage = existingImage || '';

  if (imageFile) {
    profileImage = await uploadProfileImage(
      imageFile,
      uid,
      'students',
      onUploadProgress
    );
  }

  const studentRef = doc(db, STUDENTS_COLLECTION, studentId);
  await withTimeout(
    updateDoc(studentRef, {
      fullName: formData.fullName.trim(),
      course: formData.course,
      semester: formData.semester,
      collegeName: formData.collegeName.trim(),
      skills: formData.skills || [],
      bio: formData.bio.trim(),
      profileImage,
      updatedAt: serverTimestamp(),
    }),
    30000,
    'Update student in Firestore'
  );

  console.log('[Firebase:Firestore] Student updated:', studentId);
}

export async function deleteStudent(studentId) {
  console.log('[Firebase:Firestore] Deleting student:', studentId);
  await withTimeout(
    deleteDoc(doc(db, STUDENTS_COLLECTION, studentId)),
    20000,
    'Delete student'
  );
  console.log('[Firebase:Firestore] Student deleted:', studentId);
}

export async function getUserProfile(uid) {
  console.log('[Firebase:Firestore] Reading profile:', uid);
  const profileRef = doc(db, PROFILES_COLLECTION, uid);
  const snap = await withTimeout(getDoc(profileRef), 20000, 'Read profile');
  if (snap.exists()) {
    console.log('[Firebase:Firestore] Profile found');
    return { id: snap.id, ...snap.data() };
  }
  console.log('[Firebase:Firestore] No profile document yet');
  return null;
}

export async function saveUserProfile(user, data, imageFile, onUploadProgress) {
  console.log('[Firebase:Firestore] Saving profile for:', user.uid);

  let photoURL = data.photoURL || user.photoURL || '';

  if (imageFile) {
    photoURL = await uploadProfileImage(
      imageFile,
      user.uid,
      'profiles',
      onUploadProgress
    );
  }

  const profileRef = doc(db, PROFILES_COLLECTION, user.uid);
  const profileData = {
    displayName: data.displayName?.trim() || user.displayName || '',
    bio: data.bio?.trim() || '',
    photoURL,
    email: user.email || '',
    uid: user.uid,
    updatedAt: serverTimestamp(),
  };

  const existing = await getDoc(profileRef);
  if (!existing.exists()) {
    profileData.createdAt = serverTimestamp();
  }

  await withTimeout(
    setDoc(profileRef, profileData, { merge: true }),
    30000,
    'Save profile'
  );

  console.log('[Firebase:Firestore] Profile saved');
  return profileData;
}

export function getStudentByUid(students, uid) {
  return students.find((s) => s.uid === uid) || null;
}
