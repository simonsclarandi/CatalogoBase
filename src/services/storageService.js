import {
  ref,
  uploadBytes,
  getDownloadURL,
} from 'firebase/storage';

import { storage } from '../auth/firebaseConfig';

export const storageService = {
  async uploadImage(file) {
    const fileName =
      `${Date.now()}-${file.name}`;

    const storageRef = ref(
      storage,
      `products/${fileName}`
    );

    await uploadBytes(
      storageRef,
      file
    );

    return getDownloadURL(
      storageRef
    );
  },
};