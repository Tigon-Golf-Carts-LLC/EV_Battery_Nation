import { useEffect } from 'react';

export interface SEOData {
  title: string;
  description: string;
  ogImage?: string;
  ogImageWidth?: number;
  ogImageHeight?: number;
  keywords?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  canonicalUrl?: string;
}

export function useDocumentHead({ 
  title, 
  description, 
  ogImage, 
  ogImageWidth, 
  ogImageHeight,
  keywords,
  type = 'website',
  publishedTime,
  modifiedTime,
  author,
  canonicalUrl
}: SEOData) {
  useEffect(() => {
    // Update document title
    document.title = title;

    // Update or create meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', description);
    } else {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      metaDescription.setAttribute('content', description);
      document.head.appendChild(metaDescription);
    }

    // Update or create keywords if provided
    if (keywords) {
      let metaKeywords = document.querySelector('meta[name="keywords"]');
      if (metaKeywords) {
        metaKeywords.setAttribute('content', keywords);
      } else {
        metaKeywords = document.createElement('meta');
        metaKeywords.setAttribute('name', 'keywords');
        metaKeywords.setAttribute('content', keywords);
        document.head.appendChild(metaKeywords);
      }
    }

    // Update author if provided
    if (author) {
      let metaAuthor = document.querySelector('meta[name="author"]');
      if (metaAuthor) {
        metaAuthor.setAttribute('content', author);
      } else {
        metaAuthor = document.createElement('meta');
        metaAuthor.setAttribute('name', 'author');
        metaAuthor.setAttribute('content', author);
        document.head.appendChild(metaAuthor);
      }
    }

    // Update or create Open Graph meta tags
    const updateOrCreateMeta = (property: string, content: string) => {
      let meta = document.querySelector(`meta[property="${property}"]`);
      if (meta) {
        meta.setAttribute('content', content);
      } else {
        meta = document.createElement('meta');
        meta.setAttribute('property', property);
        meta.setAttribute('content', content);
        document.head.appendChild(meta);
      }
    };

    // Update or create Twitter Card meta tags
    const updateOrCreateTwitterMeta = (name: string, content: string) => {
      let meta = document.querySelector(`meta[name="${name}"]`);
      if (meta) {
        meta.setAttribute('content', content);
      } else {
        meta = document.createElement('meta');
        meta.setAttribute('name', name);
        meta.setAttribute('content', content);
        document.head.appendChild(meta);
      }
    };

    // Set Open Graph tags
    updateOrCreateMeta('og:title', title);
    updateOrCreateMeta('og:description', description);
    updateOrCreateMeta('og:type', type);
    updateOrCreateMeta('og:url', canonicalUrl || window.location.href);
    updateOrCreateMeta('og:site_name', 'Electric Vehicle Battery Nation');
    
    if (ogImage) {
      const fullImageUrl = ogImage.startsWith('http') ? ogImage : `https://evbatterynation.com${ogImage}`;
      updateOrCreateMeta('og:image', fullImageUrl);
      if (ogImageWidth) updateOrCreateMeta('og:image:width', ogImageWidth.toString());
      if (ogImageHeight) updateOrCreateMeta('og:image:height', ogImageHeight.toString());
      updateOrCreateMeta('og:image:type', ogImage.endsWith('.png') ? 'image/png' : 'image/jpeg');
    }

    // Article-specific meta tags
    if (type === 'article') {
      if (publishedTime) {
        updateOrCreateMeta('article:published_time', publishedTime);
      }
      if (modifiedTime) {
        updateOrCreateMeta('article:modified_time', modifiedTime);
      }
      if (author) {
        updateOrCreateMeta('article:author', author);
      }
    }

    // Set Twitter Card tags
    updateOrCreateTwitterMeta('twitter:card', 'summary_large_image');
    updateOrCreateTwitterMeta('twitter:title', title);
    updateOrCreateTwitterMeta('twitter:description', description);
    if (ogImage) {
      const fullImageUrl = ogImage.startsWith('http') ? ogImage : `https://evbatterynation.com${ogImage}`;
      updateOrCreateTwitterMeta('twitter:image', fullImageUrl);
    }

    // Set canonical URL
    const canonicalLinkUrl = canonicalUrl || window.location.href;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', canonicalLinkUrl);
    } else {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      canonical.setAttribute('href', canonicalLinkUrl);
      document.head.appendChild(canonical);
    }
  }, [title, description, ogImage, ogImageWidth, ogImageHeight, keywords, type, publishedTime, modifiedTime, author, canonicalUrl]);
}