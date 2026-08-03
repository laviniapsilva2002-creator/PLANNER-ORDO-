import React, { useEffect } from 'react';
import { PRODUCT_INFO, AUTHOR_INFO, CHECKOUT_URL, FAQ_ITEMS } from '../data/ordoData';

export const SeoHead: React.FC = () => {
  useEffect(() => {
    // Inject Schema.org JSON-LD dynamically into document head
    const schemaData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Product',
          '@id': `${CHECKOUT_URL}#product`,
          name: PRODUCT_INFO.name,
          description: PRODUCT_INFO.description,
          image: ['https://pay.hotmart.com/S106999557T'],
          brand: {
            '@type': 'Brand',
            name: 'Ordo',
          },
          offers: {
            '@type': 'Offer',
            price: '49.90',
            priceCurrency: 'BRL',
            availability: 'https://schema.org/InStock',
            url: CHECKOUT_URL,
            seller: {
              '@type': 'Person',
              name: AUTHOR_INFO.name,
              sameAs: AUTHOR_INFO.instagram,
            },
          },
        },
        {
          '@type': 'Person',
          '@id': `${AUTHOR_INFO.instagram}#person`,
          name: AUTHOR_INFO.name,
          jobTitle: AUTHOR_INFO.role,
          url: AUTHOR_INFO.instagram,
          sameAs: [AUTHOR_INFO.instagram],
        },
        {
          '@type': 'FAQPage',
          mainEntity: FAQ_ITEMS.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.answer,
            },
          })),
        },
      ],
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'schema-org-ordo';
    script.innerHTML = JSON.stringify(schemaData);

    // Remove existing if any
    const existingScript = document.getElementById('schema-org-ordo');
    if (existingScript) {
      existingScript.remove();
    }

    document.head.appendChild(script);

    return () => {
      const el = document.getElementById('schema-org-ordo');
      if (el) el.remove();
    };
  }, []);

  return null;
};
