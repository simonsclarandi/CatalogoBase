import {
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject,
  getStorage,
} from 'firebase/storage';

import imageCompression from 'browser-image-compression';

import { storage } from '../auth/firebaseConfig';

export const storageService = {
  async uploadImage(file) {

    const compressedFile =
        await imageCompression(
        file,
        {
            maxSizeMB: 0.5,
            maxWidthOrHeight: 1600,
            useWebWorker: true,
        }
        );

    const fileName =
        `${Date.now()}-${compressedFile.name}`;

    const storageRef = ref(
        storage,
        `products/${fileName}`
    );

    await uploadBytes(
        storageRef,
        compressedFile
    );

    const url =
        await getDownloadURL(
        storageRef
        );

    return {
        url,
        path: storageRef.fullPath,
    };
    },

    async deleteImage(imageUrl) {

        try {

            const imageRef =
            ref(storage, imageUrl);

            await deleteObject(
            imageRef
            );

        } catch (error) {

            console.error(
            'Error eliminando imagen:',
            error
            );

        }

    },

    async deleteImageByUrl(url) {

        try {

            const imageRef =
            ref(storage, url);

            await deleteObject(
            imageRef
            );

        } catch (error) {

            console.error(error);

        }

    },
};