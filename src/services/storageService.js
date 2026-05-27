import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { storage } from '../firebase';
import { logFirebaseError, withTimeout } from '../utils/firebaseHelpers';

/**
 * Uploads to real Firebase Storage with progress + timeout.
 * @param {File} file
 * @param {string} uid
 * @param {string} folder
 * @param {(percent: number) => void} [onProgress]
 */
export function uploadProfileImage(file, uid, folder = 'students', onProgress) {
  if (!file || !uid) {
    return Promise.reject(new Error('File and user ID are required for upload'));
  }

  const extension = file.name.split('.').pop() || 'jpg';
  const path = `${folder}/${uid}/${Date.now()}.${extension}`;
  const storageRef = ref(storage, path);

  console.log('[Firebase:Storage] Starting upload:', path);

  return new Promise((resolve, reject) => {
    const uploadTask = uploadBytesResumable(storageRef, file, {
      contentType: file.type || 'image/jpeg',
    });

    const timeoutId = setTimeout(() => {
      uploadTask.cancel();
      reject(new Error('Image upload timed out. Check Storage rules in Firebase Console.'));
    }, 45000);

    uploadTask.on(
      'state_changed',
      (snapshot) => {
        const percent = Math.round(
          (snapshot.bytesTransferred / snapshot.totalBytes) * 100
        );
        console.log('[Firebase:Storage] Upload progress:', percent + '%');
        onProgress?.(percent);
      },
      (error) => {
        clearTimeout(timeoutId);
        logFirebaseError('uploadProfileImage', error);
        reject(error);
      },
      async () => {
        clearTimeout(timeoutId);
        try {
          const downloadURL = await withTimeout(
            getDownloadURL(uploadTask.snapshot.ref),
            15000,
            'Get download URL'
          );
          console.log('[Firebase:Storage] Upload complete. URL:', downloadURL);
          resolve(downloadURL);
        } catch (error) {
          logFirebaseError('getDownloadURL', error);
          reject(error);
        }
      }
    );
  });
}
