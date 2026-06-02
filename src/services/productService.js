import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  serverTimestamp,
  query,
  orderBy,
} from 'firebase/firestore';

import { db, storage } from '../auth/firebaseConfig';

import {
  ref,
  deleteObject,
} from 'firebase/storage';

const COLLECTION = 'products';

const colRef = () =>
  collection(db, COLLECTION);

const deleteStorageImage = async (
  imageUrl
) => {

  if (!imageUrl) return;

  try {

    const imageRef = ref(
      storage,
      decodeURIComponent(
        imageUrl
          .split('/o/')[1]
          .split('?')[0]
      )
    );

    await deleteObject(
      imageRef
    );

  } catch (error) {

    console.log(
      'No se pudo eliminar:',
      imageUrl,
      error
    );

  }
};

export const productService = {

  subscribe(callback) {

    const q = query(
      colRef(),
      orderBy(
        'createdAt',
        'desc'
      )
    );

    return onSnapshot(
      q,
      (snap) => {

        const products =
          snap.docs.map(
            (d) => ({
              id: d.id,
              ...d.data(),
            })
          );

        callback(products);

      }
    );
  },

  async add(data) {

    const docRef =
      await addDoc(
        colRef(),
        {
          ...data,
          createdAt:
            serverTimestamp(),
        }
      );

    return docRef.id;
  },

  async update(
    id,
    oldProduct,
    data
  ) {

    // Imagen principal reemplazada
    if (
      oldProduct.image &&
      oldProduct.image !==
        data.image
    ) {

      await deleteStorageImage(
        oldProduct.image
      );

    }

    // Imágenes eliminadas de la galería
    const oldGallery =
      oldProduct.gallery || [];

    const newGallery =
      data.gallery || [];

    const removedImages =
      oldGallery.filter(
        (img) =>
          !newGallery.includes(
            img
          )
      );

    for (
      const image of removedImages
    ) {

      await deleteStorageImage(
        image
      );

    }

    await updateDoc(
      doc(
        db,
        COLLECTION,
        id
      ),
      data
    );
  },

  async delete(
    id,
    product
  ) {

    await deleteStorageImage(
      product.image
    );

    if (
      Array.isArray(
        product.gallery
      )
    ) {

      for (
        const image of product.gallery
      ) {

        await deleteStorageImage(
          image
        );

      }

    }

    await deleteDoc(
      doc(
        db,
        COLLECTION,
        id
      )
    );
  },
};

export const cartService = {

  get() {

    try {

      const raw =
        localStorage.getItem(
          'catalogo_cart'
        );

      return raw
        ? JSON.parse(raw)
        : [];

    } catch {

      return [];

    }
  },

  save(items) {

    localStorage.setItem(
      'catalogo_cart',
      JSON.stringify(
        items
      )
    );
  },

  clear() {

    localStorage.removeItem(
      'catalogo_cart'
    );
  },
};