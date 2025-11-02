import { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../config/firebase';
import { IMAGES } from '../utils/constants';

interface FirestoreImage {
  id: string;
  src: string;
  title: string;
  category?: string;
}

interface UseFirestoreImagesReturn {
  images: any;
  loading: boolean;
  error: string | null;
}

export const useFirestoreImages = (): UseFirestoreImagesReturn => {
  const [images, setImages] = useState(IMAGES);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch gallery images
        const gallerySnapshot = await getDocs(collection(db, 'gallery'));
        const galleryImages: Array<{src: string, title: string}> = [];
        
        gallerySnapshot.forEach((doc) => {
          const data = doc.data() as FirestoreImage;
          galleryImages.push({
            src: data.src,
            title: data.title
          });
        });

        // Fetch service images by category
        const servicesSnapshot = await getDocs(collection(db, 'services'));
        const serviceImages: Record<string, string[]> = {
          regalos: [],
          recuerdos: [],
          decoracion: [],
          empresariales: [],
          medida: []
        };

        servicesSnapshot.forEach((doc) => {
          const data = doc.data() as FirestoreImage;
          if (data.category && serviceImages[data.category]) {
            serviceImages[data.category].push(data.src);
          }
        });

        // Fetch hero and about images
        const miscSnapshot = await getDocs(collection(db, 'misc'));
        let heroImage = IMAGES.hero.background;
        let aboutImage = IMAGES.about.owner;

        miscSnapshot.forEach((doc) => {
          const data = doc.data() as FirestoreImage;
          if (data.id === 'hero-background') {
            heroImage = data.src;
          } else if (data.id === 'about-owner') {
            aboutImage = data.src;
          }
        });

        // Update images with Firestore data, fallback to defaults if empty
        setImages({
          hero: {
            background: heroImage
          },
          about: {
            owner: aboutImage
          },
          services: {
            regalos: serviceImages.regalos.length > 0 ? serviceImages.regalos : IMAGES.services.regalos,
            recuerdos: serviceImages.recuerdos.length > 0 ? serviceImages.recuerdos : IMAGES.services.recuerdos,
            decoracion: serviceImages.decoracion.length > 0 ? serviceImages.decoracion : IMAGES.services.decoracion,
            empresariales: serviceImages.empresariales.length > 0 ? serviceImages.empresariales : IMAGES.services.empresariales,
            medida: serviceImages.medida.length > 0 ? serviceImages.medida : IMAGES.services.medida
          },
          gallery: galleryImages.length > 0 ? galleryImages : IMAGES.gallery
        });

      } catch (err) {
        console.warn('Error fetching images from Firestore, using fallback images:', err);
        setError('Failed to load images from Firestore, using default images');
        // Keep default images on error
        setImages(IMAGES);
      } finally {
        setLoading(false);
      }
    };

    fetchImages();
  }, []);

  return { images, loading, error };
};