import React from "react";
import { Helmet } from "react-helmet-async";

const SEO = ({
    site_name,
    page_favicon,
    page_name,
    page_title,
    page_description,
    page_image,
    page_keyword,
}) => {
    return (
        <Helmet>
            {page_title && <title>{page_title}</title>}
            {page_description && (
                <meta name="description" content={page_description} />
            )}
            {page_keyword && <meta name="keywords" content={page_keyword} />}
            {page_favicon && <link rel="icon" href={page_favicon} />}

            {/* Open Graph / Facebook */}
            <meta property="og:type" content="website" />
            {page_image && <meta property="og:image" content={page_image} />}
            {site_name && <meta property="og:site_name" content={site_name} />}
            {page_title && <meta property="og:title" content={page_title} />}
            {page_description && <meta property="og:description" content={page_description} />}

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            {page_title && <meta name="twitter:title" content={page_title} />}
            {page_description && <meta name="twitter:description" content={page_description} />}
            {page_image && <meta name="twitter:image" content={page_image} />}
        </Helmet>
    );
};

export default SEO;
