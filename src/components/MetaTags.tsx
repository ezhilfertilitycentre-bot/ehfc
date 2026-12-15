import React, { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface MetaTagsProps {
  title: string;
  description: string;
  taTitle?: string;
  taDescription?: string;
  canonicalPath?: string;
}

export const MetaTags: React.FC<MetaTagsProps> = ({
  title,
  description,
  taTitle,
  taDescription,
  canonicalPath = ''
}) => {
  const { language } = useLanguage();

  useEffect(() => {
    const activeTitle = language === 'ta' && taTitle ? taTitle : title;
    const activeDescription = language === 'ta' && taDescription ? taDescription : description;
    const siteSuffix =
      language === 'ta'
        ? 'எழில் மருத்துவமனை & கருத்தரிப்பு மையம், தருமபுரி'
        : 'Ezhil Hospital & Fertility Centre, Dharmapuri';

    document.documentElement.lang = language;
    document.title = `${activeTitle} | ${siteSuffix}`;

    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', activeDescription);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    const baseUrl = 'https://ezhilhospital.com';
    canonical.setAttribute('href', `${baseUrl}${canonicalPath}`);
  }, [title, description, taTitle, taDescription, canonicalPath, language]);

  return null;
};
