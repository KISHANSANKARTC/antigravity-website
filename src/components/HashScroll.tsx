import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const HashScroll: React.FC = () => {
  const { hash, pathname } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        // Wait a bit for the page to render
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 500);
      }
    }
  }, [hash, pathname]);

  return null;
};

export default HashScroll;
