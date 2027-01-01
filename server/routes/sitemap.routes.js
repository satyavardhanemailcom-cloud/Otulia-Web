const express = require('express');
const router = express.Router();
const CarAsset = require('../models/CarAsset.model');
const EstateAsset = require('../models/EstateAsset.model');
const BikeAsset = require('../models/BikeAsset.model');
const YachtAsset = require('../models/YachtAsset.model');
const RankingCategory = require('../models/RankingCategory.model');
require('../models/ContentCreatorNominee.model');
const { landingLastUpdated, STATIC_LANDING_SLUGS } = require('../utils/landingInventory');
const { getPublicDealers } = require('../utils/publicDealers');
const BlogPost = require('../models/BlogPost.model');
const fs = require('fs');
const path = require('path');

const BASE_URL = (process.env.CLIENT_URL || 'https://otulia.com').replace(/\/+$/, '');

const escapeXml = (value) => String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

// Google uses <lastmod> only when it is accurate, so it is omitted when the real
// modification date is unknown (no fallback to the server start time).
const formatLastmod = (value) => {
    if (!value) return '';
    const date = new Date(value);
    return Number.isNaN(date.valueOf()) ? '' : `<lastmod>${date.toISOString().slice(0, 10)}</lastmod>`;
};

const categories = [
    { key: 'car', Model: CarAsset },
    { key: 'estate', Model: EstateAsset },
    { key: 'bike', Model: BikeAsset },
    { key: 'yacht', Model: YachtAsset },
];

const staticRoutes = [
    '/', '/shop', '/community', '/rent', '/seller', '/sellwithus', '/pricing', '/dealers',
    '/ranking', '/ranking/cars', '/ranking/realestate', '/ranking/yachts', '/ranking/bikes', '/ranking/contentcreators',
    '/category/cars', '/category/estates', '/category/yachts', '/category/bikes', '/about', '/reviews', '/faq', '/blogs',
    '/journal', '/terms', '/privacy-policy', '/shipping', '/returns', '/cookie-policy',
    '/contact',
    ...STATIC_LANDING_SLUGS.map((slug) => `/listings/${slug}`),
];

// Hand-written stories live in client/src/data/journalArticles.js; CMS stories
// are BlogPost documents. Both feed sitemap-journal.xml.
const staticJournalSlugs = () => {
    try {
        const source = fs.readFileSync(path.join(__dirname, '../../client/src/data/journalArticles.js'), 'utf8');
        return [...new Set([...source.matchAll(/"([a-z0-9-]+)":\s*\{/g)].map((match) => match[1]))];
    } catch (error) {
        console.error('Sitemap: journalArticles.js unavailable:', error.message);
        return [];
    }
};

// Same slug rule as the nominee page route in server/index.js (nomineeSlugify),
// so every sitemap URL resolves instead of 404ing on names with punctuation.
const nomineeSlugify = (name) => String(name || '').toLowerCase().trim()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

const slugify = (title) => String(title || '').trim().toLowerCase()
    .replace(/[^\w\s-]/g, '').replace(/[\s_-]+/g, '-').replace(/^-+|-+$/g, '');

// changefreq and priority are ignored by Google and left out.
const renderUrl = (loc, updatedAt) => `<url><loc>${escapeXml(loc)}</loc>${formatLastmod(updatedAt)}</url>`;

const sendXml = (res, body) => res.type('application/xml').set('Cache-Control', 'public, max-age=300, s-maxage=3600, stale-if-error=86400').send(`<?xml version="1.0" encoding="UTF-8"?>\n${body}`);

router.get('/sitemap.xml', (req, res) => {
    const sitemapUrls = ['pages', 'journal', 'dealers', 'creators', ...categories.map(({ key }) => key)].map((name) =>
        `<sitemap><loc>${escapeXml(`${BASE_URL}/sitemap-${name}.xml`)}</loc></sitemap>`
    );
    return sendXml(res, `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${sitemapUrls.join('')}</sitemapindex>`);
});

router.get('/sitemap-pages.xml', async (req, res) => {
    try {
        const categories = await RankingCategory.find({ status: 'Active' }, 'slug type updatedAt').lean();
        const categoryUrls = categories.map((category) => {
            const type = category.type.toLowerCase().replace(/\s+/g, '').replace(/contentcreator/i, 'contentcreators');
            return renderUrl(`${BASE_URL}/ranking/${type}/${category.slug}`, category.updatedAt);
        });
        // Landing pages without active inventory are noindexed by the page route,
        // so they are left out here; the rest get the newest listing date as lastmod.
        const routeUrls = (await Promise.all([...new Set(staticRoutes)].map(async (route) => {
            if (!route.startsWith('/listings/')) return renderUrl(`${BASE_URL}${route}`, null);
            const lastUpdated = await landingLastUpdated(route.slice('/listings/'.length));
            return lastUpdated ? renderUrl(`${BASE_URL}${route}`, lastUpdated) : null;
        }))).filter(Boolean);
        const urls = [
            ...routeUrls,
            ...categoryUrls,
        ];
        return sendXml(res, `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`);
    } catch (error) {
        console.error('Error generating pages sitemap:', error);
        // Inventory can't be checked without the database, so landing pages are omitted.
        const urls = [...new Set(staticRoutes)].filter((route) => !route.startsWith('/listings/')).map((route) => renderUrl(`${BASE_URL}${route}`, null));
        return sendXml(res, `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`);
    }
});

const sendCategorySitemap = async (req, res, category) => {
    try {
        const { Model } = categories.find(({ key }) => key === category);
        const assets = await Model.find({ status: 'Active' }, 'title _id updatedAt images').lean().exec();
        const urls = assets.filter((asset) => asset._id).map((asset) => {
            const titleSlug = slugify(asset.title);
            const pageUrl = `${BASE_URL}/asset/${category}/${titleSlug ? `${titleSlug}-` : ''}${asset._id}`;
            const images = (Array.isArray(asset.images) ? asset.images : [])
                .filter((image) => typeof image === 'string' && image.trim())
                .map((image) => {
                    try { return new URL(image, BASE_URL).toString(); } catch { return null; }
                })
                .filter(Boolean)
                .slice(0, 1000)
                .map((image) => `<image:image><image:loc>${escapeXml(image)}</image:loc></image:image>`)
                .join('');
            const lastmod = formatLastmod(asset.updatedAt);
            return `<url><loc>${escapeXml(pageUrl)}</loc>${lastmod}${images}</url>`;
        });
        return sendXml(res, `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${urls.join('')}</urlset>`);

    } catch (error) {
        console.error("Error generating sitemap:", error);
        return res.status(500).type('text/plain').send("Error generating sitemap");
    }
};

for (const { key } of categories) {
    router.get(`/sitemap-${key}.xml`, (req, res) => sendCategorySitemap(req, res, key));
}

router.get('/sitemap-creators.xml', async (req, res) => {
    try {
        const creatorCategories = await RankingCategory.find(
            { status: 'Active', type: { $in: ['Content Creator', 'Content Creators'] } },
            'slug updatedAt targetType assetNominees dealerNominees nomineeModel'
        )
            .populate('assetNominees', 'name image updatedAt')
            .populate('dealerNominees', 'name image updatedAt')
            .lean()
            .exec();

        const urls = [];
        for (const cat of creatorCategories) {
            // The page route reads dealerNominees unless targetType is 'Assets'.
            const nominees = cat.targetType === 'Dealers' ? cat.dealerNominees : cat.assetNominees;
            for (const nominee of nominees || []) {
                if (!nominee || !nominee.name) continue;
                const nomineeSlug = nomineeSlugify(nominee.name);
                if (!nomineeSlug) continue;
                const pageUrl = `${BASE_URL}/ranking/contentcreators/${encodeURIComponent(cat.slug)}/${encodeURIComponent(nomineeSlug)}`;
                const updatedAt = nominee.updatedAt || cat.updatedAt;
                const lastmod = formatLastmod(updatedAt);
                let imageXml = '';
                if (typeof nominee.image === 'string' && nominee.image.trim()) {
                    try {
                        const imgUrl = new URL(nominee.image, BASE_URL).toString();
                        imageXml = `<image:image><image:loc>${escapeXml(imgUrl)}</image:loc><image:title>${escapeXml(nominee.name)}</image:title></image:image>`;
                    } catch {}
                }
                urls.push(`<url><loc>${escapeXml(pageUrl)}</loc>${lastmod}${imageXml}</url>`);
            }
        }

        return sendXml(res, `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${urls.join('')}</urlset>`);
    } catch (error) {
        console.error('Error generating creators sitemap:', error);
        return res.status(500).type('text/plain').send('Error generating creators sitemap');
    }
});

router.get('/sitemap-journal.xml', async (req, res) => {
    try {
        const posts = await BlogPost.find({ status: 'published' }, 'slug updatedAt publishedAt').lean();
        const cmsSlugs = new Set(posts.map((post) => post.slug));
        const urls = [
            ...staticJournalSlugs().filter((slug) => !cmsSlugs.has(slug)).map((slug) => renderUrl(`${BASE_URL}/journal/${slug}`, null)),
            ...posts.map((post) => renderUrl(`${BASE_URL}/journal/${post.slug}`, post.updatedAt || post.publishedAt)),
        ];
        return sendXml(res, `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`);
    } catch (error) {
        console.error('Error generating journal sitemap:', error);
        return res.status(500).type('text/plain').send('Error generating journal sitemap');
    }
});

// Verified dealers with a company name only (the same list as /dealers), so no
// email-based dealer URLs are ever submitted.
router.get('/sitemap-dealers.xml', async (req, res) => {
    try {
        const dealers = await getPublicDealers();
        const urls = dealers.map((dealer) => renderUrl(`${BASE_URL}/dealer/${encodeURIComponent(dealer.slug)}`, null));
        return sendXml(res, `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`);
    } catch (error) {
        console.error('Error generating dealers sitemap:', error);
        return res.status(500).type('text/plain').send('Error generating dealers sitemap');
    }
});

module.exports = router;
