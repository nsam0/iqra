import { useEffect } from 'react';

/**
 * Dynamic Document Title & Meta Description component for local SEO optimization
 */
export const SEO = ({ title, description }) => {
  useEffect(() => {
    const defaultTitle = "IQRA Public School Meerut | Modern Education with Islamic Education";
    document.title = title ? `${title} | IQRA Public School Meerut` : defaultTitle;

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        'content',
        description || "IQRA Public School in Sector 12, Shastri Nagar, Meerut (UP) offers CBSE pattern education from Nursery to Class XII integrated with Islamic values."
      );
    }
  }, [title, description]);

  return null;
};

export default SEO;
