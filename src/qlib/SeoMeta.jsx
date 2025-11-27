// src/components/SeoMeta.jsx
import React from "react";

const SeoMeta = ({
  site_name,
  page_favicon,
  page_name,
  page_title,
  page_description,
  page_image,
  page_keyword,
}) => {
  return (
    <>
      {page_title && <title>{page_title}</title>}
      {page_description && (
        <meta name="description" content={page_description} />
      )}
      {page_keyword && <meta name="keywords" content={page_keyword} />}
      {page_favicon && <link rel="icon" href={page_favicon} />}
      {page_image && <meta property="og:image" content={page_image} />}
      {site_name && <meta property="og:site_name" content={site_name} />}
      {page_name && <meta property="og:title" content={page_name} />}

      {page_name && <meta property="og:description" content={page_name} />}
    </>
  );
};

export default SeoMeta;
