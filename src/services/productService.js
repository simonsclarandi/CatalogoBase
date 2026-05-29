import {
  collection, doc,
  getDocs, addDoc, updateDoc, deleteDoc,
  onSnapshot, serverTimestamp, query, orderBy,
} from 'firebase/firestore';
import { db } from '../auth/firebaseConfig';

const COLLECTION = 'products';
const colRef = () => collection(db, COLLECTION);

export const productService = {
  // Escucha cambios en tiempo real — reemplaza el getAll estático
  subscribe(callback) {
    const q = query(colRef(), orderBy('createdAt', 'desc'));
    return onSnapshot(q, (snap) => {
      const products = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      callback(products);
    });
  },

  async add(data) {
    const docRef = await addDoc(colRef(), {
      ...data,
      // Solo agregamos la fecha de creación, el resto ya viene formateado desde AdminPage
      createdAt: serverTimestamp(), 
    });
    return docRef.id;
  },

  async update(id, data) {
    await updateDoc(doc(db, COLLECTION, id), data); // Pasamos la data limpia directamente
  },

  async delete(id) {
    await deleteDoc(doc(db, COLLECTION, id));
  },
};

// El carrito sigue en localStorage — es por sesión, no necesita sincronizarse
export const cartService = {
  get() {
    try {
      const raw = localStorage.getItem('catalogo_cart');
      return raw ? JSON.parse(raw) : [];
    } catch { return []; }
  },
  save(items) {
    localStorage.setItem('catalogo_cart', JSON.stringify(items));
  },
  clear() {
    localStorage.removeItem('catalogo_cart');
  },
};