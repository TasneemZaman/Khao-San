import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  getDocs,
  query,
  orderBy 
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { db, storage } from './firebase';

// Types
export interface MenuItem {
  id?: string;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  isVegetarian?: boolean;
  isSpicy?: boolean;
  isPopular?: boolean;
  createdAt?: Date;
}

export interface Location {
  id?: string;
  name: string;
  address: string[];
  phone: string;
  hours: string;
  mapUrl: string;
  imageUrl?: string;
  createdAt?: Date;
}

// Menu Items CRUD
export const addMenuItem = async (item: MenuItem, imageFile: File | null) => {
  try {
    let imageUrl = item.imageUrl || '';
    
    // Upload image if provided
    if (imageFile) {
      const imageRef = ref(storage, `menu-items/${Date.now()}_${imageFile.name}`);
      await uploadBytes(imageRef, imageFile);
      imageUrl = await getDownloadURL(imageRef);
    }

    const docRef = await addDoc(collection(db, 'menuItems'), {
      ...item,
      imageUrl,
      createdAt: new Date()
    });

    return { id: docRef.id, ...item, imageUrl };
  } catch (error) {
    console.error('Error adding menu item:', error);
    throw error;
  }
};

export const updateMenuItem = async (id: string, item: Partial<MenuItem>, imageFile: File | null) => {
  try {
    let imageUrl = item.imageUrl;

    // Upload new image if provided
    if (imageFile) {
      const imageRef = ref(storage, `menu-items/${Date.now()}_${imageFile.name}`);
      await uploadBytes(imageRef, imageFile);
      imageUrl = await getDownloadURL(imageRef);
    }

    const docRef = doc(db, 'menuItems', id);
    await updateDoc(docRef, {
      ...item,
      ...(imageUrl && { imageUrl })
    });

    return { id, ...item, imageUrl };
  } catch (error) {
    console.error('Error updating menu item:', error);
    throw error;
  }
};

export const deleteMenuItem = async (id: string, imageUrl?: string) => {
  try {
    // Delete image from storage if exists
    if (imageUrl) {
      const imageRef = ref(storage, imageUrl);
      await deleteObject(imageRef).catch(() => {});
    }

    const docRef = doc(db, 'menuItems', id);
    await deleteDoc(docRef);
  } catch (error) {
    console.error('Error deleting menu item:', error);
    throw error;
  }
};

export const getMenuItems = async () => {
  try {
    const q = query(collection(db, 'menuItems'), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as MenuItem[];
  } catch (error) {
    console.error('Error getting menu items:', error);
    throw error;
  }
};

// Locations CRUD
export const addLocation = async (location: Location, imageFile: File | null) => {
  try {
    let imageUrl = location.imageUrl || '';

    // Upload image if provided
    if (imageFile) {
      const imageRef = ref(storage, `locations/${Date.now()}_${imageFile.name}`);
      await uploadBytes(imageRef, imageFile);
      imageUrl = await getDownloadURL(imageRef);
    }

    const docRef = await addDoc(collection(db, 'locations'), {
      ...location,
      imageUrl,
      createdAt: new Date()
    });

    return { id: docRef.id, ...location, imageUrl };
  } catch (error) {
    console.error('Error adding location:', error);
    throw error;
  }
};

export const updateLocation = async (id: string, location: Partial<Location>, imageFile: File | null) => {
  try {
    let imageUrl = location.imageUrl;

    // Upload new image if provided
    if (imageFile) {
      const imageRef = ref(storage, `locations/${Date.now()}_${imageFile.name}`);
      await uploadBytes(imageRef, imageFile);
      imageUrl = await getDownloadURL(imageRef);
    }

    const docRef = doc(db, 'locations', id);
    await updateDoc(docRef, {
      ...location,
      ...(imageUrl && { imageUrl })
    });

    return { id, ...location, imageUrl };
  } catch (error) {
    console.error('Error updating location:', error);
    throw error;
  }
};

export const deleteLocation = async (id: string, imageUrl?: string) => {
  try {
    // Delete image from storage if exists
    if (imageUrl) {
      const imageRef = ref(storage, imageUrl);
      await deleteObject(imageRef).catch(() => {});
    }

    const docRef = doc(db, 'locations', id);
    await deleteDoc(docRef);
  } catch (error) {
    console.error('Error deleting location:', error);
    throw error;
  }
};

export const getLocations = async () => {
  try {
    const q = query(collection(db, 'locations'), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Location[];
  } catch (error) {
    console.error('Error getting locations:', error);
    throw error;
  }
};
