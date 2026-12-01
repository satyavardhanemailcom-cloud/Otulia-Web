/**
 * Structured dataset for the 10 Content Creator ranking categories (98 nominees).
 * Used by both `server/seed/contentCreators.seed.js` and `server/routes/rankings.routes.js`.
 */

function parseCompactCount(str) {
  if (!str || str === "—") return 0;
  const clean = str.toString().trim().replace(/,/g, "").replace(/\+/g, "");
  const num = parseFloat(clean);
  if (Number.isNaN(num)) return 0;
  if (/b/i.test(clean)) return Math.round(num * 1_000_000_000);
  if (/m/i.test(clean)) return Math.round(num * 1_000_000);
  if (/k/i.test(clean)) return Math.round(num * 1_000);
  return Math.round(num);
}

function formatCompactCount(num) {
  if (!num || num <= 0) return "—";
  if (num >= 1_000_000_000) {
    return `${(num / 1_000_000_000).toFixed(2).replace(/\.00$/, "").replace(/(\.[1-9])0$/, "$1")}B`;
  }
  if (num >= 1_000_000) {
    return `${(num / 1_000_000).toFixed(2).replace(/\.00$/, "").replace(/(\.[1-9])0$/, "$1")}M`;
  }
  if (num >= 1_000) {
    return `${(num / 1_000).toFixed(1).replace(/\.0$/, "")}K`;
  }
  return num.toLocaleString();
}

function buildCreator(c) {
  const ytNum = parseCompactCount(c.yt);
  const igNum = parseCompactCount(c.ig);
  const twNum = parseCompactCount(c.tw);
  const tkNum = parseCompactCount(c.tk);
  const totalNum = ytNum + igNum + twNum + tkNum;
  const totalFollowers = totalNum > 0 ? `${formatCompactCount(totalNum)}+` : "—";

  const youtubeUrl = c.youtube || (c.ytHandle ? `https://www.youtube.com/@${c.ytHandle}` : "");
  const instagramUrl = c.instagram || (c.igHandle ? `https://www.instagram.com/${c.igHandle}` : "");
  const twitterUrl = c.twitter || (c.twHandle ? `https://twitter.com/${c.twHandle}` : "");
  const tiktokUrl = c.tiktok || (c.tkHandle ? `https://www.tiktok.com/@${c.tkHandle}` : "");

  const sources = [];
  if (youtubeUrl) sources.push({ title: "YouTube Channel", url: youtubeUrl });
  if (instagramUrl) sources.push({ title: "Instagram Profile", url: instagramUrl });
  if (tiktokUrl) sources.push({ title: "TikTok Profile", url: tiktokUrl });

  return {
    name: c.name,
    channelName: c.channelName || c.name,
    detail: c.detail,
    description: c.description || c.detail,
    image: c.image,
    youtube: youtubeUrl,
    instagram: instagramUrl,
    twitter: twitterUrl,
    tiktok: tiktokUrl,
    youtubeFollowers: c.yt || "—",
    instagramFollowers: c.ig || "—",
    twitterFollowers: c.tw || "—",
    tiktokFollowers: c.tk || "—",
    totalFollowers,
    votes: 0,
    fakeVotes: 0,
    keyDetails: {
      subscribers: c.yt || c.ig || "—",
      views: c.views || "—",
      category: c.niche,
      location: c.location || "Global",
      joinDate: c.joinDate || "—",
      youtubeFollowers: c.yt || "—",
      instagramFollowers: c.ig || "—",
      twitterFollowers: c.tw || "—",
      tiktokFollowers: c.tk || "—",
      totalFollowers,
    },
    sources,
    _rawCounts: {
      youtube: ytNum,
      instagram: igNum,
      twitter: twNum,
      tiktok: tkNum,
      total: totalNum,
    },
  };
}

const RAW_CONTENT_CREATOR_CATEGORIES = [
  {
    "category": {
      "title": "Otulia Automotive Lifestyle Content Creators — 2026 Nominees",
      "slug": "automotive-lifestyle-content-creators",
      "type": "Content Creator",
      "targetType": "Assets",
      "shortDescription": "The world's top automotive lifestyle creators, supercar rebuilders, and hypercar storytellers for 2026.",
      "detailedDescription": "Vote for the most influential automotive lifestyle content creators of 2026, featuring supercar rebuilds, hypercar collections, and extreme automotive entertainment.",
      "categoryImage": "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?q=80&w=1200&auto=format&fit=crop",
      "bannerImage": "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1600&auto=format&fit=crop",
      "status": "Active",
      "nomineeLimit": 10,
      "nomineeModel": "ContentCreatorNominee",
      "displayOrder": 1,
      "featuredCategory": true,
      "showInPopularLinks": true,
      "categoryColor": "#D6A125"
    },
    "nominees": [
      {
        "name": "Mat Armstrong",
        "detail": "Supercar rebuilds",
        "image": "https://yt3.googleusercontent.com/ytc/AIdro_llPlK76qJ3vTfaeS0kmTk8L_1a-Ux7kWoMopedNGwzEK4=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCcLYOTz3ct6_lk9iLToxxAw",
        "igHandle": "matarmstrongbmx",
        "twHandle": "matarmstrong",
        "tkHandle": "matarmstrongbmx",
        "yt": "3.49M",
        "ig": "1.4M",
        "tw": "85K",
        "tk": "2.2M",
        "niche": "Automotive Lifestyle",
        "location": "United Kingdom"
      },
      {
        "name": "Shmee150",
        "detail": "Supercar lifestyle",
        "image": "https://yt3.googleusercontent.com/lqWmzoQzryPabvtz5Ylr7BvplXqoRLoPN6hcQRbMGx0QPdbNHYpw7gtzKybY5Vt7AHY9KQyaoGY=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCIRgR4iANHI2taJdz8hjwLw",
        "igHandle": "shmee150",
        "twHandle": "Shmee150",
        "tkHandle": "shmee150",
        "yt": "2.89M",
        "ig": "1.3M",
        "tw": "65K",
        "tk": "850K",
        "niche": "Automotive Lifestyle",
        "location": "United Kingdom"
      },
      {
        "name": "The Hamilton Collection",
        "detail": "Hypercar collection",
        "image": "https://yt3.googleusercontent.com/K3-YhpI8q4dl3jIbgD3gMfaK1110-VfpfwPKNj04jsdTyo5-y517dIR7tcWoSZGCvcMM3ut75w=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCQTQ6k4yQnWb2ZS__62vMhw",
        "igHandle": "the_hamilton_collection",
        "tkHandle": "thehamiltoncollection",
        "yt": "2.32M",
        "ig": "880K",
        "tk": "1.5M",
        "niche": "Automotive Lifestyle",
        "location": "United States"
      },
      {
        "name": "TheStradman",
        "detail": "Exotic car ownership",
        "image": "https://yt3.googleusercontent.com/ytc/AIdro_nqfTLlWugpjbUrxhCAAUeiki4Jwe7qzgghtgY6HwC5VTk=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UC21Kozr_K0yDM-VjoihG9Aw",
        "igHandle": "thestradman",
        "twHandle": "thestradman",
        "tkHandle": "thestradman",
        "yt": "4.57M",
        "ig": "1.5M",
        "tw": "55K",
        "tk": "1.6M",
        "niche": "Automotive Lifestyle",
        "location": "Utah, USA"
      },
      {
        "name": "Mark McCann",
        "detail": "Supercar adventures",
        "image": "https://yt3.googleusercontent.com/kLRuEU8cIemqN3WCSm8ubjQ2FiQ_e7JurTg9UkXmeVNewL-551PDxLwiwRsnmyqSZ4W1W6gMQQ=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCZzQ9gNE0vjjlZVHn95QRuQ",
        "igHandle": "markmccann64",
        "tkHandle": "markmccann64",
        "yt": "1.14M",
        "ig": "650K",
        "tk": "420K",
        "niche": "Automotive Lifestyle",
        "location": "United Kingdom"
      },
      {
        "name": "WhistlinDiesel",
        "detail": "Extreme automotive entertainment",
        "image": "https://yt3.googleusercontent.com/0Yzi87lZa_XLsbkrJOC1YRIOS6NWeE9NHO3n8awdpkpLXVApsS2IHCo8D5l8crmpTvZyCYsiAWw=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCdqp0KK_Io7TwK5cJMBvB0Q",
        "igHandle": "whistlindiesel",
        "tkHandle": "whistlindiesel",
        "yt": "10.9M",
        "ig": "4.7M",
        "tk": "5.2M",
        "niche": "Automotive Lifestyle",
        "location": "Tennessee, USA"
      },
      {
        "name": "GMK",
        "detail": "Luxury supercar collection",
        "image": "https://yt3.googleusercontent.com/dUPQNmo-biSznsRa11lPuU4LMJIMCfGYspvm0eDwxh0poHr7-0BoLSc0Sx6bvW2LTUk5m1nMWg=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCWPOLkftHreB1p8ospsiApw",
        "igHandle": "gmk001",
        "tkHandle": "gmk001",
        "yt": "2.87M",
        "ig": "4.1M",
        "tk": "1.2M",
        "niche": "Automotive Lifestyle",
        "location": "Monaco"
      },
      {
        "name": "Car Expert",
        "detail": "In-depth automotive reviews and new car comparisons",
        "image": "https://yt3.googleusercontent.com/PUhBSxVrxnpz8ew0_Xno34PrWDN2707HL3kHpuvgjD4iejNXlFRnIdrq6p3KyL35oPTNLA0y=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UC7DvMhvy3H7ntEgn9n3xQcQ",
        "igHandle": "carexpert.com.au",
        "tkHandle": "carexpert.com.au",
        "yt": "691K",
        "ig": "110K",
        "tk": "190K",
        "niche": "Automotive Lifestyle",
        "location": "Australia"
      },
      {
        "name": "Yiannimize",
        "detail": "Luxury car customization",
        "image": "https://yt3.googleusercontent.com/ytc/AIdro_liJKkXy5WcNfYI1x5P_EIUlRtC4hU4YgrfWmOqbYVg0yQ=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCUHsXS2q7A7cTc8R6r31FRg",
        "igHandle": "yiannimize",
        "tkHandle": "yiannimize",
        "yt": "2.26M",
        "ig": "1.9M",
        "tk": "2.1M",
        "niche": "Automotive Lifestyle",
        "location": "London, UK"
      },
      {
        "name": "Tomi Auto",
        "detail": "Automotive content and supercars",
        "image": "https://yt3.googleusercontent.com/v_ngv1VqkGk9H5ibDw0Ug83jo9pFqE0ig4ZqSY5rodlmHDugJlW-9zoF9PBdpNsRtK6_afm-UQ=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCqgUrTBGFpsF0-xay-PHwmA",
        "igHandle": "tomi_auto",
        "yt": "204K",
        "ig": "180K",
        "niche": "Automotive Lifestyle",
        "location": "Global"
      }
    ]
  },
  {
    "category": {
      "title": "Yachts — Creators, Reviewers & Showcases",
      "slug": "yachts-creators-reviewers-showcases",
      "type": "Content Creator",
      "targetType": "Assets",
      "shortDescription": "Leading luxury yacht creators, superyacht reviewers, and maritime showcase channels.",
      "detailedDescription": "Explore and vote for the top yacht content creators, superyacht walkthrough hosts, and marine reviewers showcasing the world's finest vessels.",
      "categoryImage": "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?q=80&w=1200&auto=format&fit=crop",
      "bannerImage": "https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?q=80&w=1600&auto=format&fit=crop",
      "status": "Active",
      "nomineeLimit": 10,
      "nomineeModel": "ContentCreatorNominee",
      "displayOrder": 2,
      "featuredCategory": true,
      "showInPopularLinks": true,
      "categoryColor": "#D6A125"
    },
    "nominees": [
      {
        "name": "Enes Yilmazer",
        "detail": "Luxury yacht tours",
        "image": "https://yt3.googleusercontent.com/ytc/AIdro_kOOEDFyk5Z7WBDHacgnALhl3cx4T0yZGkRVyGcwtnwuYk=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCHWbZM3BIGgZksvXegx_h3w",
        "igHandle": "enesyilmazer",
        "tkHandle": "enesyilmazer",
        "yt": "4.28M",
        "ig": "1.2M",
        "tk": "900K",
        "niche": "Yachts & Superyachts",
        "location": "Los Angeles, USA"
      },
      {
        "name": "Aquaholic",
        "detail": "Superyacht walkthroughs",
        "image": "https://yt3.googleusercontent.com/ytc/AIdro_nDbaNhdLTBcuONW1sxPhKyhXITnbvDAMcQhSRtcD_5IA=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCitH5iJ0s-YwbuAg3MIo4Aw",
        "igHandle": "aquaholic_nick",
        "yt": "603K",
        "ig": "65K",
        "niche": "Yachts & Superyachts",
        "location": "United Kingdom"
      },
      {
        "name": "YachtBuyer",
        "detail": "Yacht reviews and tours",
        "image": "https://yt3.googleusercontent.com/ytc/AIdro_kWe-wF0fq68680QnR_8lw8MLod5hqH0xX768whKOUfFw=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCe6241WpXWNb20yVQ6CHM1g",
        "igHandle": "yachtbuyer",
        "yt": "662K",
        "ig": "180K",
        "niche": "Yachts & Superyachts",
        "location": "United Kingdom"
      },
      {
        "name": "Mania Luxury",
        "detail": "Luxury yacht showcases",
        "image": "https://yt3.googleusercontent.com/l6MeXUzKZUuafkq_MyBduwoTMKy9z-LaYgrNj22IcfGjIkTNHzXrTRgQN35IsxT00-yolSIJPA=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCMYUVzBasazb9HfmaynpDig",
        "yt": "5.44K",
        "niche": "Yachts & Superyachts",
        "location": "Global"
      },
      {
        "name": "NautiStyles",
        "detail": "Yacht tours and lifestyle",
        "image": "https://yt3.googleusercontent.com/ytc/AIdro_n7H46J697KSvsirsqWPna7VfslMZXVMABfEns6TwL0IBk=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCRftLfHGuTeILm7LJ8Isahw",
        "yt": "651K",
        "niche": "Yachts & Superyachts",
        "location": "Global"
      },
      {
        "name": "Rayan ATB",
        "detail": "Luxury yacht tours and maritime lifestyle",
        "image": "https://yt3.googleusercontent.com/Onzp0CFd04GY4mSw_MQ-VQm4BwElzwYdAwVvgnjsqZM_iDAgz_LFsUeVOk4jAGP1cah7BBtC=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCwY8wgF2DGCa6THpXCye7Tw",
        "yt": "61.4K",
        "niche": "Yachts & Superyachts",
        "location": "Global"
      },
      {
        "name": "Yacht world",
        "detail": "Global yacht reviews, boat tests, and brokerage showcases",
        "image": "https://yt3.googleusercontent.com/uZgY-hhVYw4_dzjUawgJokIsrO0woP_FnK25w1aLwKN586N5mg8Y2GsqzXh0Wvfhea0EdbwTFw=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UC-SmgTR3zN7nm9u02YCMtvw",
        "yt": "24.6K",
        "niche": "Yachts & Superyachts",
        "location": "Global"
      },
      {
        "name": "Denison Yachting",
        "detail": "Superyacht walkthroughs, sea trials, and yacht brokerage",
        "image": "https://yt3.googleusercontent.com/ytc/AIdro_mXDwRA6agXsjICzAl-FoEcKd6m5C3_RdK_OfrBsc7dElQ=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCrS7LVKWs4YIJNWgW3cM6sw",
        "igHandle": "denisonyachting",
        "yt": "273K",
        "ig": "420K",
        "niche": "Yachts & Superyachts",
        "location": "Florida, USA"
      },
      {
        "name": "Kevin Koenig",
        "detail": "Marine journalism, superyacht insights, and luxury boating",
        "image": "https://yt3.googleusercontent.com/4zTjzzjaf0GgI0YWeO5YWmYm0tq4NtZgnAqpiUJSOrmHyJ_br6Ct87mfzuVy9Q00sYNBYCXN=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCFIPU6zbZ41KuoSsgB5avWg",
        "igHandle": "theyachtfella",
        "yt": "515",
        "ig": "25K",
        "niche": "Yachts & Superyachts",
        "location": "United States"
      },
      {
        "name": "Yachts for sale",
        "detail": "Luxury motor yacht tours and superyacht showcases",
        "image": "https://yt3.googleusercontent.com/ytc/AIdro_kYRS9o_f9Y9SNd0srrRU88iXLFA9aovdQaN_AlILbwov8=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCfytmQqrYjlu5FZ7nnYBpYg",
        "yt": "285K",
        "niche": "Yachts & Superyachts",
        "location": "Global"
      }
    ]
  },
  {
    "category": {
      "title": "Watch Content Creators — 2026 Nominees",
      "slug": "watch-content-creators",
      "type": "Content Creator",
      "targetType": "Assets",
      "shortDescription": "The most trusted horology experts, luxury watch dealers, and timepiece reviewers of 2026.",
      "detailedDescription": "Vote for the top luxury watch content creators, horology commentators, and timepiece collectors shaping watch culture in 2026.",
      "categoryImage": "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=1200&auto=format&fit=crop",
      "bannerImage": "https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=1600&auto=format&fit=crop",
      "status": "Active",
      "nomineeLimit": 10,
      "nomineeModel": "ContentCreatorNominee",
      "displayOrder": 3,
      "featuredCategory": true,
      "showInPopularLinks": true,
      "categoryColor": "#D6A125"
    },
    "nominees": [
      {
        "name": "Khaled Mohammed Ebrahimi (Luxury Souq)",
        "detail": "Dubai luxury timepiece trading, rare watches, and horology lifestyle",
        "image": "https://yt3.googleusercontent.com/lp4N623nQ5C3Ds3VKmbofWU9yOLNcMxxuHLOmwAlx7NoRjPw06Jq-Obfnl2JioMRUnEGekPG4A=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UClj4Bc5OJ1e4fa4Av6RB4Hw",
        "igHandle": "luxurysouqls",
        "tkHandle": "luxurysouq.official",
        "yt": "59.4K",
        "ig": "2.5M",
        "tk": "850K",
        "niche": "Luxury Watches",
        "location": "Dubai, UAE"
      },
      {
        "name": "Nico Leonard",
        "detail": "High-energy watch critiques, celebrity watch spotting, and horology",
        "image": "https://yt3.googleusercontent.com/ytc/AIdro_nYWjPDi0RrrxqVvI8EFXDoFNQETCMs7YzGWD2sxQPt_oo=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCXPXfAAo-yV6Y-0PZecwBLw",
        "igHandle": "nicoleonardvanderhorst",
        "tkHandle": "nicoleonard",
        "yt": "2.1M",
        "ig": "850K",
        "tk": "1.3M",
        "niche": "Luxury Watches",
        "location": "Belfast, UK"
      },
      {
        "name": "Producer Michael",
        "detail": "Ultra-rare timepiece collections, bespoke watches, and luxury living",
        "image": "https://yt3.googleusercontent.com/ytc/AIdro_mMksz85osapErevmr_MtauIgeA80ADzsUJOhnCCJL1f-E=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCP0ok1nSEenuz-e_ulNAJjg",
        "igHandle": "producermichael",
        "yt": "1.87M",
        "ig": "1.1M",
        "niche": "Luxury Watches",
        "location": "Los Angeles, USA"
      },
      {
        "name": "Teddy Baldassarre",
        "detail": "Detailed watch reviews, brand histories, and horological guides",
        "image": "https://yt3.googleusercontent.com/ytc/AIdro_mF_7CCbBfQFNo3jGFHaO4mAAOfD0mPe09I6jMnhZI_Z8A=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCLGp7H4XuzA9TLJ0L4PUx8w",
        "igHandle": "teddybaldassarre",
        "yt": "1.55M",
        "ig": "520K",
        "niche": "Luxury Watches",
        "location": "Ohio, USA"
      },
      {
        "name": "Roman Sharf",
        "detail": "Luxury Bazaar watch market insights and secondary market trading",
        "image": "https://yt3.googleusercontent.com/PQ_c5c0oLTFKTYNY4l-yYmjvpmAKKjRp4KS2sYC2wb8DH_e5Qr7tOF_S39FIWaMyL_sdQt-sZA=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCPs3lT0mxK7AC0RTMxMW6aQ",
        "igHandle": "romansharf",
        "yt": "80.8K",
        "ig": "420K",
        "niche": "Luxury Watches",
        "location": "Pennsylvania, USA"
      },
      {
        "name": "Eric Rivera (CRM Jewelers)",
        "detail": "Luxury watch dealing, Miami horology culture, and timepiece showcases",
        "image": "https://yt3.googleusercontent.com/ytc/AIdro_mu8VcRtHSrjfiJjoaoaqmkoJjoRstQriqCCiXWlG4Jq78=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UChpFWeF84jA5JeV3YyIo3pQ",
        "igHandle": "crmjewelers",
        "tkHandle": "crmjewelers",
        "yt": "885K",
        "ig": "310K",
        "tk": "450K",
        "niche": "Luxury Watches",
        "location": "Miami, USA"
      },
      {
        "name": "TGV (The Urban Gentry)",
        "detail": "Classic horology essays, vintage timepieces, and watch collecting",
        "image": "https://yt3.googleusercontent.com/ytc/AIdro_nZ-7lTQnj-HhWado5F-TAckMr7Q9BUPDznJFILINGYdDY=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UC0ulDfOIUVoZAhHPuCTiawg",
        "igHandle": "theurbangentry",
        "yt": "603K",
        "ig": "145K",
        "niche": "Luxury Watches",
        "location": "New York, USA"
      },
      {
        "name": "Adrian Barker (Bark & Jack)",
        "detail": "Everyday luxury watch reviews, Rolex commentary, and strap guides",
        "image": "https://yt3.googleusercontent.com/CaG1Kj9_VHs_vcXmReWw4kxKktAtNavCTPpF0ZHtfyqIFmSO-_sbykpJHgTJwiEOrt4JHcr2Xw=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCvIIb5YF8sUnm1D62jCvVVw",
        "igHandle": "barkandjack",
        "yt": "367K",
        "ig": "130K",
        "niche": "Luxury Watches",
        "location": "United Kingdom"
      },
      {
        "name": "Jenni Elle",
        "detail": "Independent watch reviews, mechanical movement breakdowns, and horology",
        "image": "https://yt3.googleusercontent.com/ytc/AIdro_nzZ9QGYtliBgjbPPWS88hAcNP0DbNvGGmWLgcqfDEb7g=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UC4TLvsSDZQb-TBrhDID3jPg",
        "igHandle": "jennielle",
        "yt": "357K",
        "ig": "65K",
        "niche": "Luxury Watches",
        "location": "Germany"
      },
      {
        "name": "Britt Pearce",
        "detail": "Accessible and luxury watch reviews, collecting tips, and timepiece stories",
        "image": "https://yt3.googleusercontent.com/iyJ-fETB2CT_Pxind_IDjJwG2zUXfG_KgxLE66dygqdNYYTpju73ChH3UtUQpDk4yId1Y9aF=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCw9nAWsTfosuUeWYNDUmVdg",
        "igHandle": "brittpearcewatches",
        "yt": "1.55M",
        "ig": "45K",
        "niche": "Luxury Watches",
        "location": "United Kingdom"
      }
    ]
  },
  {
    "category": {
      "title": "Tech & Gadget Content Creators — 2026 Nominees",
      "slug": "tech-gadget-content-creators",
      "type": "Content Creator",
      "targetType": "Assets",
      "shortDescription": "The world's premier technology reviewers, hardware testers, and gadget storytellers.",
      "detailedDescription": "Vote for the top tech and gadget content creators of 2026 delivering flagship smartphone reviews, PC builds, and hardware teardowns.",
      "categoryImage": "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop",
      "bannerImage": "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1600&auto=format&fit=crop",
      "status": "Active",
      "nomineeLimit": 10,
      "nomineeModel": "ContentCreatorNominee",
      "displayOrder": 4,
      "featuredCategory": true,
      "showInPopularLinks": true,
      "categoryColor": "#D6A125"
    },
    "nominees": [
      {
        "name": "MKBHD",
        "detail": "Cinema-grade tech reviews, flagship smartphones, and EV commentary",
        "image": "https://yt3.googleusercontent.com/qu4TmIaYUlS41-dJ9gZ7DUR3nilvmB5_11i6OKSdvNnBNiyOusZP1bMN6ICnuxtjFBb6ioKgRQ=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCBJycsmduvYEL83R_U4JriQ",
        "igHandle": "mkbhd",
        "twHandle": "MKBHD",
        "tkHandle": "mkbhd",
        "yt": "21.5M",
        "ig": "4.8M",
        "tw": "6.2M",
        "tk": "2.5M",
        "niche": "Tech & Gadgets",
        "location": "New Jersey, USA"
      },
      {
        "name": "Mrwhosetheboss",
        "detail": "Deep-dive tech comparisons, luxury gadgets, and smartphone tests",
        "image": "https://yt3.googleusercontent.com/QFI5OsUuSRHV-YpwksnVqpqWC19gjU55smnxPzLVU5Y5ohqKIkxq21nV_VfBJhvanYeMBot21A=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCMiJRAwDNSNzuYeN2uWa0pA",
        "igHandle": "mrwhosetheboss",
        "twHandle": "Mrwhosetheboss",
        "tkHandle": "mrwhosetheboss",
        "yt": "23.1M",
        "ig": "2.4M",
        "tw": "1.1M",
        "tk": "3.2M",
        "niche": "Tech & Gadgets",
        "location": "United Kingdom"
      },
      {
        "name": "Unbox Therapy",
        "detail": "First-look unboxings of cutting-edge gadgets and flagship devices",
        "image": "https://yt3.googleusercontent.com/ytc/AIdro_mrdFKrYUtuMEqVUWPmtKSzy0weSdlawiMI2VPqP9yq1ks=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCsTcErHg8oDvUnTzoqsYeNw",
        "igHandle": "unboxtherapy",
        "twHandle": "UnboxTherapy",
        "yt": "25.7M",
        "ig": "3.1M",
        "tw": "2.5M",
        "niche": "Tech & Gadgets",
        "location": "Canada"
      },
      {
        "name": "Linus Tech Tips",
        "detail": "PC hardware engineering, server builds, and consumer tech testing",
        "image": "https://yt3.googleusercontent.com/gnvYLhXy8FAlPXZ2RTrkrgj-5kyt0vdE2FUGVOiKGdEZIa-wN5A-7nwZBlWJLzUMmoh1NWAU=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCXuqSBlHAE6Xw-yeJA0Tunw",
        "igHandle": "linustech",
        "twHandle": "LinusTech",
        "yt": "16.9M",
        "ig": "1.5M",
        "tw": "2.1M",
        "niche": "Tech & Gadgets",
        "location": "Canada"
      },
      {
        "name": "JerryRigEverything",
        "detail": "Device durability tests, hardware teardowns, and repairability",
        "image": "https://yt3.googleusercontent.com/ebXyJhsgpfIHg4PXw3eSFTeSx6Ud1us26Gwgshe9jPBvSu82SpQkFmc1GK7q2Go2KJePYQ5Icg=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCWFKCr40YwOZQx8FHU_ZqqQ",
        "igHandle": "zacksjerryrig",
        "twHandle": "ZacksJerryRig",
        "yt": "10.4M",
        "ig": "420K",
        "tw": "380K",
        "niche": "Tech & Gadgets",
        "location": "Utah, USA"
      },
      {
        "name": "Austin Evans",
        "detail": "Gaming hardware, laptops, and consumer electronics reviews",
        "image": "https://yt3.googleusercontent.com/bJFry2IjWTvfFjpg3Cg4lY6n-7Qcp-sHUB3zCFZnQ0AzyBN56tW3LMqryA8EAAHH24VZCrWh7xI=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCXGgrKt94gR6lmN4aN3mYTg",
        "igHandle": "austinnotduncan",
        "twHandle": "austinnotduncan",
        "yt": "5.87M",
        "ig": "620K",
        "tw": "1.1M",
        "niche": "Tech & Gadgets",
        "location": "Los Angeles, USA"
      },
      {
        "name": "SuperSaf",
        "detail": "Smartphone camera comparisons, flagship launches, and tech news",
        "image": "https://yt3.googleusercontent.com/ytc/AIdro_kP4gd5YqBaXTt6CCBo8XeNRdHE8kv9viJVbU3eqG767Zzn=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCIrrRLyFMVmmL9NDAU2obJA",
        "igHandle": "supersaf",
        "twHandle": "SuperSaf",
        "yt": "2.27M",
        "ig": "490K",
        "tw": "310K",
        "niche": "Tech & Gadgets",
        "location": "United Kingdom"
      },
      {
        "name": "iJustine",
        "detail": "Apple ecosystem reviews, tech lifestyle, and creator gear",
        "image": "https://yt3.googleusercontent.com/PGRwHf1wzYV0WCOK7D8i_gCsM1gAbKBvyDVxCdeM2oGiyRkp3JhVOi8-x-I_lUo2HIbkpSuKVIs=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCey_c7U86mJGz1VJWH5CYPA",
        "igHandle": "ijustine",
        "twHandle": "ijustine",
        "yt": "7.05M",
        "ig": "1.6M",
        "tw": "1.9M",
        "niche": "Tech & Gadgets",
        "location": "Los Angeles, USA"
      },
      {
        "name": "Dave2D",
        "detail": "Minimalist laptop, ultrabook, and consumer hardware reviews",
        "image": "https://yt3.googleusercontent.com/ytc/AIdro_lltZkOAE5XVIlI8U5QVXmdASgYyJiJps-LkO-uQnTwLMQ=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCVYamHliCI9rw1tHR1xbkfw",
        "igHandle": "dave2d",
        "twHandle": "Dave2D",
        "yt": "3.68M",
        "ig": "250K",
        "tw": "410K",
        "niche": "Tech & Gadgets",
        "location": "Canada"
      },
      {
        "name": "UrAvgConsumer",
        "detail": "Everyday tech setups, smart home gear, and gadget roundups",
        "image": "https://yt3.googleusercontent.com/8-YFq0watPvwsxWIUpCusG9TotYWxcgmaAgMRmeUB2vUBIart9TfVx_jIIFYn9fZEs5pkE-D_Q=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UC9fSZHEh6XsRpX-xJc6lT3A",
        "igHandle": "uravgconsumer",
        "twHandle": "UrAvgConsumer",
        "yt": "3.47M",
        "ig": "410K",
        "tw": "280K",
        "niche": "Tech & Gadgets",
        "location": "New York, USA"
      }
    ]
  },
  {
    "category": {
      "title": "Real Estate Creators — 2026 Nominees",
      "slug": "real-estate-creators",
      "type": "Content Creator",
      "targetType": "Assets",
      "shortDescription": "Premier luxury real estate creators, architectural tour hosts, and mega-mansion storytellers.",
      "detailedDescription": "Vote for the 2026 Real Estate Creators showcasing multi-million dollar estates, architectural masterpieces, and global luxury properties.",
      "categoryImage": "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop",
      "bannerImage": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop",
      "status": "Active",
      "nomineeLimit": 10,
      "nomineeModel": "ContentCreatorNominee",
      "displayOrder": 5,
      "featuredCategory": true,
      "showInPopularLinks": true,
      "categoryColor": "#D6A125"
    },
    "nominees": [
      {
        "name": "Eric Conover",
        "detail": "Luxury New York City penthouses and architectural home tours",
        "image": "https://yt3.googleusercontent.com/Q7E7SSdwgvlzAZOTkV8m9xiMMFykjKiwhF-yNCsyjJroyeWhFCOgjhQec_5cU8wtgOV5RQCgdw=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCv0l3zXN3lY6bfCjOAzy3iw",
        "igHandle": "erikconover",
        "yt": "2.1M",
        "ig": "430K",
        "niche": "Luxury Real Estate",
        "location": "New York, USA"
      },
      {
        "name": "Enes Yilmazer",
        "detail": "Cinematic tours of the world's most expensive mega-mansions",
        "image": "https://yt3.googleusercontent.com/ytc/AIdro_kOOEDFyk5Z7WBDHacgnALhl3cx4T0yZGkRVyGcwtnwuYk=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCHWbZM3BIGgZksvXegx_h3w",
        "igHandle": "enesyilmazer",
        "tkHandle": "enesyilmazer",
        "yt": "4.28M",
        "ig": "1.2M",
        "tk": "900K",
        "niche": "Luxury Real Estate",
        "location": "Los Angeles, USA"
      },
      {
        "name": "Darren Kriz",
        "detail": "California luxury estates, coastal homes, and architectural tours",
        "image": "https://yt3.googleusercontent.com/_usoSg6nQ-6auCOiOkjRKQlCyBHRUuB0dRo2od0nZykrD6dRa4ENHOxRSaOEKJqShsOx_C699g=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCI9SYjEjxARSjKKRQ-1otEg",
        "yt": "159K",
        "niche": "Luxury Real Estate",
        "location": "Global"
      },
      {
        "name": "Jason Mattock",
        "detail": "Modern luxury property tours and high-end residential showcases",
        "image": "https://yt3.googleusercontent.com/LdOODowYgfcQR0Zvbr73bIszDcCIiWD4ObQMzlMtLUxYmTSoEJrAbHH3SuubtgSA1vIik4aQ7SY=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCOTBM82jDDI83SHgnN9PBMA",
        "yt": "261K",
        "niche": "Luxury Real Estate",
        "location": "Global"
      },
      {
        "name": "Arvin Haddad",
        "detail": "Architectural design critiques and luxury real estate analysis",
        "image": "https://yt3.googleusercontent.com/up1ZmwVdIjNfTVIiNptxtU1Z__SMQET70MjgewSFBEa4WYiU_jUTpFQ-t0brcA_pi48jc_Hm=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCPIeusZUVcsxTPPsp6Mkltg",
        "igHandle": "arvinhaddad",
        "yt": "267K",
        "ig": "110K",
        "niche": "Luxury Real Estate",
        "location": "Los Angeles, USA"
      },
      {
        "name": "Gavren Dochterman",
        "detail": "Viral luxury mansion tours and extraordinary residential architecture",
        "image": "https://yt3.googleusercontent.com/OfhO8dE2RYMh0Yu7nZ8RVqzqQMA8MO5tVaDI6mhyf7HYJioBmYjsIKRHICu0kRfQiq7tMk-jZQ=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCYPlvGMBhmup_zXbHubH9Lg",
        "igHandle": "gavrendochterman",
        "tkHandle": "gavrendochterman",
        "yt": "480K",
        "ig": "1.2M",
        "tk": "1.6M",
        "niche": "Luxury Real Estate",
        "location": "United States"
      },
      {
        "name": "Ryan Serhant",
        "detail": "Record-breaking NYC real estate brokerage and luxury listings",
        "image": "https://yt3.googleusercontent.com/EHpZLUgtwh4sxAsANapwteZLc6Bj1nRhrfFjvJTEwdne7Hq65eXfEjWdx9JU-3F-wDPNyGb6=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCG98giOsUxIlXV0rNUhxLew",
        "igHandle": "ryanserhant",
        "tkHandle": "ryanserhant",
        "yt": "1.5M",
        "ig": "2.5M",
        "tk": "1.4M",
        "niche": "Luxury Real Estate",
        "location": "New York, USA"
      },
      {
        "name": "Jp mansion tours",
        "detail": "Exclusive walkthroughs of bespoke mansions and luxury estates",
        "image": "https://yt3.googleusercontent.com/yNw_eL3BayDPuLObShk-zs3ZPlVtU_8pPYAn-dCTD67KoHHxdqxa1t6upXUx69-Qm8nL6Jrq=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCoBK_0h9M42n85yNJ4Yj2hA",
        "yt": "171K",
        "niche": "Luxury Real Estate",
        "location": "Global"
      },
      {
        "name": "Aaron Kirman",
        "detail": "Ultra-prime Beverly Hills estates and architectural icons",
        "image": "https://yt3.googleusercontent.com/LF13vuHaKZSybKhYW3_IVb6c5iJNsmgzwYsHexFVWdp0vSQKkHEa8um1-7z-iJaX8RnCEqng6A=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCdgIiIKXwa8fbsFxA793YUw",
        "igHandle": "aaronkirman",
        "yt": "23.4K",
        "ig": "290K",
        "niche": "Luxury Real Estate",
        "location": "Beverly Hills, USA"
      }
    ]
  },
  {
    "category": {
      "title": "Luxury Private Jets — Creators, Reviewers & Aviation",
      "slug": "luxury-private-jets-creators",
      "type": "Content Creator",
      "targetType": "Assets",
      "shortDescription": "Top private aviation creators, business jet reviewers, and luxury flight storytellers.",
      "detailedDescription": "Discover and vote for the leading private jet and luxury aviation creators delivering aircraft walkthroughs, cabin reviews, and VIP flight experiences.",
      "categoryImage": "https://images.unsplash.com/photo-1540962351504-03099e0a754b?q=80&w=1200&auto=format&fit=crop",
      "bannerImage": "https://images.unsplash.com/photo-1474302770737-173ee21bab63?q=80&w=1600&auto=format&fit=crop",
      "status": "Active",
      "nomineeLimit": 10,
      "nomineeModel": "ContentCreatorNominee",
      "displayOrder": 6,
      "featuredCategory": true,
      "showInPopularLinks": true,
      "categoryColor": "#D6A125"
    },
    "nominees": [
      {
        "name": "Enes Yilmazer",
        "detail": "Luxury private jet tours",
        "image": "https://yt3.googleusercontent.com/ytc/AIdro_kOOEDFyk5Z7WBDHacgnALhl3cx4T0yZGkRVyGcwtnwuYk=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCHWbZM3BIGgZksvXegx_h3w",
        "igHandle": "enesyilmazer",
        "tkHandle": "enesyilmazer",
        "yt": "4.28M",
        "ig": "1.2M",
        "tk": "900K",
        "niche": "Private Aviation",
        "location": "Los Angeles, USA"
      },
      {
        "name": "Sam Chui",
        "detail": "Aviation and private jet experiences",
        "image": "https://yt3.googleusercontent.com/ytc/AIdro_mj9eOIJAxIOeeidNI8JymhDC15-Op4944SZLehcU5iYn0=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCfYCRj25JJQ41JGPqiqXmJw",
        "igHandle": "samchuiphotos",
        "tkHandle": "samchuiphotos",
        "yt": "3.92M",
        "ig": "1.1M",
        "tk": "650K",
        "niche": "Private Aviation",
        "location": "Dubai, UAE"
      },
      {
        "name": "The Jet Business (Steve Varsano)",
        "detail": "Private jet reviews and buying",
        "image": "https://yt3.googleusercontent.com/ytc/AIdro_kn_stf6VqHuPxnR9xi152iEpHh5RMO8Je7hf6n649-i0E=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCjGzWvFXEPHkkXrYceZfxTA",
        "igHandle": "thejetbusiness",
        "tkHandle": "thejetbusiness",
        "yt": "1.29M",
        "ig": "680K",
        "tk": "900K",
        "niche": "Private Aviation",
        "location": "London, UK"
      },
      {
        "name": "Prop Clear",
        "detail": "Private aviation content",
        "image": "https://yt3.googleusercontent.com/54CU5iDOWFYnvmUome65eYk7h0vOeHPTqa5iKKbqPwDEmhSUoYrcB9khh6l9OOWG8e1x1tQbUw=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCGl8o_3n2h6tH1LukYJ75Vg",
        "yt": "34.7K",
        "niche": "Private Aviation",
        "location": "Global"
      },
      {
        "name": "World of Luxury",
        "detail": "Luxury aircraft showcases",
        "image": "https://yt3.googleusercontent.com/NxHhZytwG8S6hiN5YmU-suVCc3N8aiaOvn_Ycc7DluUE3DJ-SZErkk3b3uqwWPIdP_99_Z0E_w=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCOXYJ7pl4IhdjzH62L6hXAw",
        "yt": "97.8K",
        "niche": "Private Aviation",
        "location": "Global"
      },
      {
        "name": "Josh Cahill",
        "detail": "Independent aviation reviews",
        "image": "https://yt3.googleusercontent.com/ytc/AIdro_mVRXBL09jr1ePvx8erOiStBc-ZMC8S0P49XmU706LOCqk=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCJmkopWuQxI9U0NQaOcl68Q",
        "igHandle": "joshcahill",
        "yt": "907K",
        "ig": "190K",
        "niche": "Private Aviation",
        "location": "Global"
      },
      {
        "name": "Paul Stewart Aviation",
        "detail": "Aircraft walkthroughs and flight reviews",
        "image": "https://yt3.googleusercontent.com/xeHS2elldFfZvXdqwjISxo_eHuNZyeiKdku4TES_SLau0fqH0c3dk3Uem8vmOcyuHcRp3_RCFA=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UChEU4Y6IZ-xcuCQ8l0XDH4A",
        "yt": "256K",
        "niche": "Private Aviation",
        "location": "Global"
      },
      {
        "name": "Nonstop Dan",
        "detail": "Aviation and premium flight experiences",
        "image": "https://yt3.googleusercontent.com/dYqj9BijNBctUvOx0CGO4gLntnIzIdO8pV216iI3-gROZNmkLfn7POwf9huZhE9c_d5-j9tHew=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCrLe85KbtkqnnSnIVc-KLjA",
        "igHandle": "nonstopdan",
        "yt": "1.07M",
        "ig": "180K",
        "niche": "Private Aviation",
        "location": "Sweden"
      },
      {
        "name": "Trek Trendy",
        "detail": "Luxury travel and aircraft reviews",
        "image": "https://yt3.googleusercontent.com/ytc/AIdro_lsL9GXHWJ9Cz8KATiAOWIk0PH0ZZv99VSvCe06ZfA5vfk=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UC50xPFPma-nCS5GZpAFukpQ",
        "igHandle": "trektrendy",
        "yt": "1.47M",
        "ig": "210K",
        "niche": "Private Aviation",
        "location": "United Kingdom"
      },
      {
        "name": "Noel Philips",
        "detail": "Independent aviation reviews",
        "image": "https://yt3.googleusercontent.com/1-oE1xisIX4n4gbdzum02lS9_uZc7yuuIDwQN8FpOwiArKNNNyvQJqcOjY0cG4Z_Lauk15oG=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UC2O6HDtMOZf9FkUAepz9Atg",
        "igHandle": "noelphilips",
        "yt": "757K",
        "ig": "95K",
        "niche": "Private Aviation",
        "location": "United Kingdom / USA"
      }
    ]
  },
  {
    "category": {
      "title": "Luxury Travel Content Creators — 2026 Nominees",
      "slug": "luxury-travel-content-creators",
      "type": "Content Creator",
      "targetType": "Assets",
      "shortDescription": "The world's top luxury travel creators, first-class reviewers, and global destination storytellers.",
      "detailedDescription": "Vote for the 2026 Luxury Travel Content Creators documenting five-star resorts, first-class suites, and extraordinary journeys around the globe.",
      "categoryImage": "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1200&auto=format&fit=crop",
      "bannerImage": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600&auto=format&fit=crop",
      "status": "Active",
      "nomineeLimit": 10,
      "nomineeModel": "ContentCreatorNominee",
      "displayOrder": 7,
      "featuredCategory": true,
      "showInPopularLinks": true,
      "categoryColor": "#D6A125"
    },
    "nominees": [
      {
        "name": "Kara & Nate",
        "detail": "Global luxury travel adventures, bucket-list stays, and expedition vlogs",
        "image": "https://yt3.googleusercontent.com/ytc/AIdro_mpCv-nGurUMcHMNljVnKPO6g7bF79U6Bn1N9klH5Uq6ZY=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UC4ijq8Cg-8zQKx8OH12dUSw",
        "igHandle": "karaandnate",
        "yt": "4.56M",
        "ig": "950K",
        "niche": "Luxury Travel",
        "location": "United States"
      },
      {
        "name": "LivingBobby",
        "detail": "High-end destination guides, luxury hotels, and global travel stories",
        "image": "https://yt3.googleusercontent.com/ytc/AIdro_m6VoXBfNRDNIgMrsxYN_fNJwOWt-8j_u7MLyZj_WFgTsE=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCJnih3sPUFF4BvAD08CMRJw",
        "igHandle": "livingbobby",
        "yt": "2.87M",
        "ig": "260K",
        "niche": "Luxury Travel",
        "location": "United States"
      },
      {
        "name": "Drew Binsky",
        "detail": "World travel documentaries across every country on Earth",
        "image": "https://yt3.googleusercontent.com/VCZmgTUILsHKyibr4m9W-bYkDhWPZtjcq3cksdTgtM3iVDMqHnXh0_M5hQoXLlFHRBeK9q7I=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UC0Ize0RLIbGdH5x4wI45G-A",
        "igHandle": "drewbinsky",
        "tkHandle": "drewbinsky",
        "yt": "7.57M",
        "ig": "1.7M",
        "tk": "3.1M",
        "niche": "Luxury Travel",
        "location": "United States"
      },
      {
        "name": "Trek Trendy",
        "detail": "First-class flights, luxury trains, and ultra-exclusive resort reviews",
        "image": "https://yt3.googleusercontent.com/ytc/AIdro_lsL9GXHWJ9Cz8KATiAOWIk0PH0ZZv99VSvCe06ZfA5vfk=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UC50xPFPma-nCS5GZpAFukpQ",
        "igHandle": "trektrendy",
        "yt": "1.47M",
        "ig": "210K",
        "niche": "Luxury Travel",
        "location": "United Kingdom"
      },
      {
        "name": "Sam Chui",
        "detail": "First-class aviation experiences and luxury airline showcases",
        "image": "https://yt3.googleusercontent.com/ytc/AIdro_mj9eOIJAxIOeeidNI8JymhDC15-Op4944SZLehcU5iYn0=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCfYCRj25JJQ41JGPqiqXmJw",
        "igHandle": "samchuiphotos",
        "tkHandle": "samchuiphotos",
        "yt": "3.92M",
        "ig": "1.1M",
        "tk": "650K",
        "niche": "Luxury Travel",
        "location": "Dubai, UAE"
      },
      {
        "name": "Walk With Me Tim",
        "detail": "Honest luxury hotel reviews and iconic destination stays",
        "image": "https://yt3.googleusercontent.com/ytc/AIdro_k1-LwJXmmrvf4S08xjzVFJPHrAi3UrBVwAgyAhs4i9cw=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCds9ox_aTIGDCpB6rODmS7w",
        "igHandle": "walkwithmetim",
        "yt": "1.09M",
        "ig": "120K",
        "niche": "Luxury Travel",
        "location": "United Kingdom"
      },
      {
        "name": "Nonstop Dan",
        "detail": "Premium cabin reviews and international luxury travel",
        "image": "https://yt3.googleusercontent.com/dYqj9BijNBctUvOx0CGO4gLntnIzIdO8pV216iI3-gROZNmkLfn7POwf9huZhE9c_d5-j9tHew=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCrLe85KbtkqnnSnIVc-KLjA",
        "igHandle": "nonstopdan",
        "yt": "1.07M",
        "ig": "180K",
        "niche": "Luxury Travel",
        "location": "Sweden"
      },
      {
        "name": "Julia Gal",
        "detail": "Luxury travel vlogs, resorts, and destination lifestyle",
        "image": "https://yt3.googleusercontent.com/pMBWHhtggQIPyZF_2ua3nI-fZDpHrN475Ageiiz1B9Yyh8hQKAxQ96WEWGsD1k3SPBIbvg_41g=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCdvG-kkjQO_-O6wktN8h58Q",
        "yt": "2.32M",
        "niche": "Luxury Travel",
        "location": "Global"
      },
      {
        "name": "Sujith Bhakthan",
        "detail": "Global travel vlogs, luxury stays, and automotive expeditions",
        "image": "https://yt3.googleusercontent.com/QjmWo51iVbNROKfhuaNciKepsX4sxKF2lg0r5MQGcPKCPgVQiTXg3bBt6A0BgfyoV2Q6DLhwZw=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCeoRAN5sr02w8_9aFWxIM4g",
        "yt": "2.34M",
        "niche": "Luxury Travel",
        "location": "Global"
      },
      {
        "name": "Simon Wilson",
        "detail": "Global travel challenges and luxury vs. budget city experiences",
        "image": "https://yt3.googleusercontent.com/ytc/AIdro_nTkE3ECEYjR8I-GDNnWe0bqBOuhTv7iVhVhxc-7dwpIdc=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCQCrKxBj5Id79syQEsY2Qxg",
        "igHandle": "simonwilson",
        "yt": "2.31M",
        "ig": "380K",
        "niche": "Luxury Travel",
        "location": "United Kingdom"
      }
    ]
  },
  {
    "category": {
      "title": "Luxury Lifestyle Creators — Final Nominees",
      "slug": "luxury-lifestyle-creators",
      "type": "Content Creator",
      "targetType": "Assets",
      "shortDescription": "Final nominees celebrating the world's most recognizable luxury lifestyle creators and entrepreneurs.",
      "detailedDescription": "Vote for the Final Nominees in Luxury Lifestyle Creators, featuring hypercar collectors, Dubai entrepreneurs, and ultra-luxury lifestyle icons.",
      "categoryImage": "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1200&auto=format&fit=crop",
      "bannerImage": "https://images.unsplash.com/photo-1518684079-3c830dcef090?q=80&w=1600&auto=format&fit=crop",
      "status": "Active",
      "nomineeLimit": 10,
      "nomineeModel": "ContentCreatorNominee",
      "displayOrder": 8,
      "featuredCategory": true,
      "showInPopularLinks": true,
      "categoryColor": "#D6A125"
    },
    "nominees": [
      {
        "name": "Mo Vlogs",
        "detail": "Dubai supercar culture, luxury lifestyle vlogs, and exotic garages",
        "image": "https://yt3.googleusercontent.com/CIam1wfx43SlFQvNmvv6IqiFXgx4vFyPvdcC8e1MWIkciFIJgzRwF7vF5D4PbIWYBjuyGBTrhg=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UC_hoQDD6zKcIqpIYLsFbBeA",
        "igHandle": "movlogs",
        "yt": "11.9M",
        "ig": "4.6M",
        "niche": "Luxury Lifestyle",
        "location": "Dubai, UAE"
      },
      {
        "name": "Luke Belmar",
        "detail": "Global entrepreneurship, luxury travel, and wealth mindset",
        "image": "https://yt3.googleusercontent.com/Mm1xqPMU3tVwOLDAU6zG1dd72Vao2Qb1aanaEqiAIEqs3rAySmkSRTrTt-0IBdvo49zS_sDX=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCGt4cL4SEiYNl-RCVoV6Wng",
        "igHandle": "lukebelmar",
        "yt": "44.7K",
        "ig": "1.3M",
        "niche": "Luxury Lifestyle",
        "location": "Global"
      },
      {
        "name": "Iman Gadzhi",
        "detail": "Entrepreneurship, bespoke watches, and luxury lifestyle in Dubai",
        "image": "https://yt3.googleusercontent.com/FrBCHiFRihYVpyIETRD73uxdZn4hFJjSpogTuNBeApS1tFkHpHy3LLQzE0D3kTBUfXN6hODXVw=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCQ4FNww3XoNgqIlkBqEAVCg",
        "igHandle": "imangadzhi",
        "tkHandle": "imangadzhi",
        "yt": "6.39M",
        "ig": "3.6M",
        "tk": "1.4M",
        "niche": "Luxury Lifestyle",
        "location": "Dubai / UK"
      },
      {
        "name": "Supercar Blondie",
        "detail": "Ultra-luxury mobility, concept hypercars, and global lifestyle",
        "image": "https://yt3.googleusercontent.com/XV3uIpAqfGYgMFGPGpHD61J8RavWOIIrSu-vsMPvEKAfRDl6FiuNaeFBxGP7nkv2INz7KXyo=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCKSVUHI9rbbkXhvAXK-2uxA",
        "igHandle": "supercarblondie",
        "twHandle": "supercarblondie",
        "tkHandle": "supercarblondie",
        "yt": "22.4M",
        "ig": "17.5M",
        "tw": "75.8K",
        "tk": "19.2M",
        "niche": "Luxury Lifestyle",
        "location": "UAE / Australia"
      },
      {
        "name": "Producer Michael",
        "detail": "Bespoke watches, Beverly Hills estates, and ultra-luxury living",
        "image": "https://yt3.googleusercontent.com/ytc/AIdro_mMksz85osapErevmr_MtauIgeA80ADzsUJOhnCCJL1f-E=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCP0ok1nSEenuz-e_ulNAJjg",
        "igHandle": "producermichael",
        "yt": "1.87M",
        "ig": "1.1M",
        "niche": "Luxury Lifestyle",
        "location": "Los Angeles, USA"
      },
      {
        "name": "Soul Drives",
        "detail": "Luxury automotive lifestyle, supercars, and cinematic driving vlogs",
        "image": "https://yt3.googleusercontent.com/syOVc9Ztnd7ptWimK5oNF95RZQmXCo6VqNQ6OuFrseuaFVgrHZ9wfNUfYo3owd7JHZhbOkhrbkA=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UC0bLYYHUyBsRQ6dgi8VAvOQ",
        "yt": "162K",
        "niche": "Luxury Lifestyle",
        "location": "Global"
      },
      {
        "name": "Manny Khoshbin",
        "detail": "Real estate mogul and collector of bespoke Bugatti and Pagani hypercars",
        "image": "https://yt3.googleusercontent.com/ytc/AIdro_mZPjOFouY6EKOqWZea3XzYgvqs5KSQm1rLNkPMTgIcvy0=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCJmo2vO5Fsj8xKGcoCmBJvg",
        "igHandle": "mannykhoshbin",
        "yt": "1.75M",
        "ig": "2.9M",
        "niche": "Luxury Lifestyle",
        "location": "California, USA"
      },
      {
        "name": "Saygin Yalcin",
        "detail": "Dubai entrepreneur, luxury lifestyle, and automotive showcases",
        "image": "https://yt3.googleusercontent.com/ytc/AIdro_myaD3UTaaznOdMumDdU0tu13UYW67uY8515gtDjeYtBK8=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UC4r8l3rcFBr9xJ2PZd7zNhw",
        "igHandle": "sayginyalcin",
        "yt": "1.03M",
        "ig": "1.8M",
        "niche": "Luxury Lifestyle",
        "location": "Dubai, UAE"
      },
      {
        "name": "Brez",
        "detail": "Digital entrepreneurship, Miami penthouses, and luxury car vlogs",
        "image": "https://yt3.googleusercontent.com/MuZi9o06ec9aFD0VI24_L8OvVNZ3rMFSDbV07pRL36gNWcQYgQO_ToYo75SaX7mWkLNAIIXt=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UC_RTbuujg9jK1VkVyZzyOcA",
        "igHandle": "brezscales",
        "yt": "147K",
        "ig": "160K",
        "niche": "Luxury Lifestyle",
        "location": "Miami, USA"
      }
    ]
  },
  {
    "category": {
      "title": "Fashion & Beauty Content Creators — 2026 Nominees",
      "slug": "fashion-beauty-content-creators",
      "type": "Content Creator",
      "targetType": "Assets",
      "shortDescription": "The world's most influential fashion icons, luxury style leaders, and beauty creators of 2026.",
      "detailedDescription": "Vote for the 2026 Fashion & Beauty Content Creators leading global haute couture, luxury beauty brands, and runway style.",
      "categoryImage": "https://images.unsplash.com/photo-1483985988635-7672837f819e?q=80&w=1200&auto=format&fit=crop",
      "bannerImage": "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1600&auto=format&fit=crop",
      "status": "Active",
      "nomineeLimit": 10,
      "nomineeModel": "ContentCreatorNominee",
      "displayOrder": 9,
      "featuredCategory": true,
      "showInPopularLinks": true,
      "categoryColor": "#D6A125"
    },
    "nominees": [
      {
        "name": "Kendall Jenner",
        "detail": "Global supermodel, luxury fashion campaigns, and style icon (277.7M IG followers)",
        "image": "https://yt3.googleusercontent.com/ytc/AIdro_nH2L_JpWrO4fAzipv_vvSD7hrHa2UYadqqDod6h6P62Wc=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCnQnYo2NI4ozagGFCcsj9DQ",
        "igHandle": "kendalljenner",
        "twHandle": "KendallJenner",
        "yt": "356K",
        "ig": "277.7M",
        "tw": "31.5M",
        "niche": "Fashion & Beauty",
        "location": "Los Angeles, USA"
      },
      {
        "name": "Zendaya",
        "detail": "Haute couture red-carpet icon and luxury fashion muse (177M IG followers)",
        "image": "https://yt3.googleusercontent.com/ytc/AIdro_lYiDbkOlBy3HDoXLjEYOExkXlJxIBeAO-PRY1sxRFAJrk=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCKjrT7t9h6GsSkzhFe0ccDA",
        "igHandle": "zendaya",
        "twHandle": "Zendaya",
        "yt": "4.27M",
        "ig": "177M",
        "tw": "20.2M",
        "niche": "Fashion & Beauty",
        "location": "Los Angeles, USA"
      },
      {
        "name": "Gigi Hadid",
        "detail": "International runway model and luxury fashion collaborator (76M IG followers)",
        "image": "https://yt3.googleusercontent.com/ytc/AIdro_kHBMxBED4V1NEL7717nmT74FQkcyFSot4nzvQ-LfDF7Q=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCmT4mNgsYVqZZLVS7sfNeyg",
        "igHandle": "gigihadid",
        "twHandle": "GiGiHadid",
        "yt": "108K",
        "ig": "76M",
        "tw": "10.1M",
        "niche": "Fashion & Beauty",
        "location": "New York, USA"
      },
      {
        "name": "Hailey Bieber",
        "detail": "Founder of Rhode and global luxury beauty & street-style leader (50M IG followers)",
        "image": "https://yt3.googleusercontent.com/ytc/AIdro_nPp3t4wwgsSntnB_CIv2drb8PoFlvCbllDu6J1QMZ_AQY=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UC63x3lkE4W7dlaEhXGY4Dkg",
        "igHandle": "haileybieber",
        "tkHandle": "haileybieber",
        "yt": "2.78M",
        "ig": "50M",
        "tk": "14.1M",
        "niche": "Fashion & Beauty",
        "location": "Los Angeles, USA"
      },
      {
        "name": "Chiara Ferragni",
        "detail": "Luxury fashion entrepreneur and Milan fashion week mainstay (28.7M IG followers)",
        "image": "https://yt3.googleusercontent.com/ytc/AIdro_lAiPJIHaqT52aLorhN6tc_kRHnY43yF7udiGpYRpQlm9C_=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCuC1EZOes5x06-yRbRAcPUg",
        "igHandle": "chiaraferragni",
        "tkHandle": "chiaraferragni",
        "yt": "157K",
        "ig": "28.7M",
        "tk": "6.5M",
        "niche": "Fashion & Beauty",
        "location": "Milan, Italy"
      },
      {
        "name": "Camila Coelho",
        "detail": "Luxury beauty, haute couture, and global fashion creator (9M IG followers)",
        "image": "https://yt3.googleusercontent.com/ytc/AIdro_l3NkzkuECES4eczkYsJm3bfv53uGfSIC689d_kh42THsw=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCnmaW_YVh9iJAFVOsLR7W2w",
        "igHandle": "camilacoelho",
        "yt": "3.27M",
        "ig": "9M",
        "niche": "Fashion & Beauty",
        "location": "Los Angeles / Brazil"
      },
      {
        "name": "Aimee Song",
        "detail": "Song of Style founder, luxury fashion editorial, and interior style (6M IG followers)",
        "image": "https://yt3.googleusercontent.com/BlUWYFg59JHK5bYLGqexSyO_f1Am47_aOS9HQRCssXkTA1JRw4jlzCRtIVCm8DS8zsypGSkeDg=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UC5SMcFSj_5ur-4iK9CginyQ",
        "igHandle": "aimeesong",
        "yt": "339K",
        "ig": "6M",
        "niche": "Fashion & Beauty",
        "location": "Los Angeles, USA"
      },
      {
        "name": "Matilda Djerf",
        "detail": "Scandinavian minimalist luxury fashion and Djerf Avenue founder (3M IG followers)",
        "image": "https://yt3.googleusercontent.com/W93wX13y7YBHNjBQALMLFrBGkrPDXwUh-uCh1o916zarFCoMyudOShb4UQCvFMpvv7TI3odsvcM=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCRaUFCLVbbGo3St-aWMtBsg",
        "igHandle": "matildadjerf",
        "tkHandle": "matildadjerf",
        "yt": "274K",
        "ig": "3M",
        "tk": "1.6M",
        "niche": "Fashion & Beauty",
        "location": "Stockholm, Sweden"
      },
      {
        "name": "Leonie Hanne",
        "detail": "High-fashion couture creator and global fashion week regular (2M IG followers)",
        "image": "https://yt3.googleusercontent.com/K7YiD_THQiN46CeffYc6yXJR1TQE9P2TL1PzpLEnr6RmJeRKRg3xFKBW24ye-o66JjBEMLyp9w=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCM14v9U_ZFsbUjQmw67ZP0g",
        "igHandle": "leoniehanne",
        "tkHandle": "leoniehanne",
        "yt": "596",
        "ig": "2M",
        "tk": "1.7M",
        "niche": "Fashion & Beauty",
        "location": "Germany / UK"
      },
      {
        "name": "Caro Daur",
        "detail": "Luxury fashion editorials, runway coverage, and style icon (2M IG followers)",
        "image": "https://yt3.googleusercontent.com/ZiTOFOq0Ddm8rU3qaRy5vsqgTmKhFbOuzFDmXbtU4Oh3Qd83QI9NKsyXdhBDCftX4Lrnf8bT1g=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCU-VnOyuyMjgK8OqPqDKwxA",
        "igHandle": "carodaur",
        "tkHandle": "carodaur",
        "yt": "19.3K",
        "ig": "2M",
        "tk": "550K",
        "niche": "Fashion & Beauty",
        "location": "Hamburg, Germany"
      }
    ]
  },
  {
    "category": {
      "title": "Cars — Reviewers & Rankings",
      "slug": "cars-reviewers-rankings",
      "type": "Content Creator",
      "targetType": "Assets",
      "shortDescription": "Top automotive reviewers, road testers, and car ranking channels.",
      "detailedDescription": "Vote for the most trusted car reviewers and automotive ranking channels delivering road tests, drag races, and buyer guides.",
      "categoryImage": "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1200&auto=format&fit=crop",
      "bannerImage": "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1600&auto=format&fit=crop",
      "status": "Active",
      "nomineeLimit": 10,
      "nomineeModel": "ContentCreatorNominee",
      "displayOrder": 10,
      "featuredCategory": true,
      "showInPopularLinks": true,
      "categoryColor": "#D6A125"
    },
    "nominees": [
      {
        "name": "Carwow",
        "detail": "Drag races, supercar comparisons, and honest new-car buyer reviews",
        "image": "https://yt3.googleusercontent.com/-PtulUvAuaVV3-Wqix3BuogI8ql9c5braOWPScH1KKf0V0-DeSv-h2rZpi7K9K_kYpw33zH9=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCUhFaUpnq31m6TNX2VKVSVA",
        "igHandle": "carwow",
        "twHandle": "carwowuk",
        "tkHandle": "carwow",
        "yt": "11.2M",
        "ig": "1.2M",
        "tw": "155K",
        "tk": "3.5M",
        "niche": "Car Reviews",
        "location": "United Kingdom"
      },
      {
        "name": "Supercar Blondie",
        "detail": "Concept hypercars, futuristic prototypes, and exotic car showcases",
        "image": "https://yt3.googleusercontent.com/XV3uIpAqfGYgMFGPGpHD61J8RavWOIIrSu-vsMPvEKAfRDl6FiuNaeFBxGP7nkv2INz7KXyo=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCKSVUHI9rbbkXhvAXK-2uxA",
        "igHandle": "supercarblondie",
        "twHandle": "supercarblondie",
        "tkHandle": "supercarblondie",
        "yt": "22.4M",
        "ig": "17.5M",
        "tw": "75.8K",
        "tk": "19.2M",
        "niche": "Car Reviews",
        "location": "UAE / Australia"
      },
      {
        "name": "Cars with Miles",
        "detail": "Concise luxury and performance car walkthroughs and POV reviews",
        "image": "https://yt3.googleusercontent.com/xQxk6FzWcHD9IFPEvqfnkzVk-2PwABwwxfm4LttYmYCRqOTRsWbEe-_9loZUyoXleOZ1-73JfQ=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UC67ZfO3uKTREG0Avnyo0GFw",
        "yt": "425K",
        "niche": "Car Reviews",
        "location": "Global"
      },
      {
        "name": "Forrest’s Auto Reviews",
        "detail": "Fast-paced, insightful reviews of luxury, performance, and daily cars",
        "image": "https://yt3.googleusercontent.com/ytc/AIdro_l_gG8D1O5RB-1UBSqmsMDuRUU4bSO4hJGRMTL7RLETqw=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCJla13cU_l6Itg8yEtOiAqQ",
        "igHandle": "forrestsautoreviews",
        "tkHandle": "forrestsautoreviews",
        "yt": "3.88M",
        "ig": "1.4M",
        "tk": "2.3M",
        "niche": "Car Reviews",
        "location": "United States"
      },
      {
        "name": "MKBHD",
        "detail": "EV reviews, automotive technology analysis, and Auto Focus breakdowns",
        "image": "https://yt3.googleusercontent.com/qu4TmIaYUlS41-dJ9gZ7DUR3nilvmB5_11i6OKSdvNnBNiyOusZP1bMN6ICnuxtjFBb6ioKgRQ=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCBJycsmduvYEL83R_U4JriQ",
        "igHandle": "mkbhd",
        "twHandle": "MKBHD",
        "tkHandle": "mkbhd",
        "yt": "21.5M",
        "ig": "4.8M",
        "tw": "6.2M",
        "tk": "2.5M",
        "niche": "Car Reviews",
        "location": "New Jersey, USA"
      },
      {
        "name": "Throttle House",
        "detail": "Cinematic track tests, performance car comparisons, and enthusiast reviews",
        "image": "https://yt3.googleusercontent.com/iMmStD7OeBtgSlBVsx_XyvCWvPO76tSO-RDxVPsMytmuXT4IhRvz1nmwIuO4OZJIr26pd31YsA=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCyXiDU5qjfOPxgOPeFWGwKw",
        "igHandle": "thethrottlehouse",
        "yt": "3.48M",
        "ig": "480K",
        "niche": "Car Reviews",
        "location": "Canada"
      },
      {
        "name": "Doug DeMuro",
        "detail": "Quirks and features of rare supercars, classics, and modern vehicles",
        "image": "https://yt3.googleusercontent.com/W6w6akkZXHRqm2u2RDjhENaOC2ToYUaxZCVS8zy_zJ3Teq0RlTdRRmw9EE_L8hDudLQ6dOz9=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCsqjHFMB_JYTaEnf_vmTNqg",
        "igHandle": "dougdemuro",
        "twHandle": "DougDeMuro",
        "tkHandle": "dougdemuro",
        "yt": "5.1M",
        "ig": "480K",
        "tw": "275K",
        "tk": "120K",
        "niche": "Car Reviews",
        "location": "California, USA"
      },
      {
        "name": "Autotrader",
        "detail": "Expert road tests, long-term car reviews, and market rankings",
        "image": "https://yt3.googleusercontent.com/IkzJtoDlUB2DGR3mugD2PM78HFnPf44fClGTrIzjb7OKlGnusd30Umi4nUflg1HSbPNHWokL_e4=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UC5XoIXdf_zeLvaBG3jErFkw",
        "yt": "138K",
        "niche": "Car Reviews",
        "location": "Global"
      },
      {
        "name": "The Straight Pipes",
        "detail": "Two-host performance car reviews, road tests, and infotainment deep dives",
        "image": "https://yt3.googleusercontent.com/ytc/AIdro_lH7ea9aIqAiihKtussba_HliERVsUmPPLZStQ_XxsFCc8=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UC86SBFIAgnYL3ll2ZDgmsuA",
        "igHandle": "thestraightpipes",
        "yt": "1.81M",
        "ig": "140K",
        "niche": "Car Reviews",
        "location": "Canada"
      },
      {
        "name": "Top Gear",
        "detail": "Iconic automotive journalism, supercar track tests, and global adventures",
        "image": "https://yt3.googleusercontent.com/c0nmA0JjaCrLsFYdhuNy89WbM0Zqol_VHyh5wiLDwE9_hR5UwlgGkH_RmzWpsLnieNx3MjHURw=s900-c-k-c0x00ffffff-no-rj",
        "youtube": "https://www.youtube.com/channel/UCjOl2AUblVmg2rA_cRgZkFg",
        "igHandle": "topgear",
        "twHandle": "BBC_TopGear",
        "tkHandle": "topgear",
        "yt": "9.57M",
        "ig": "7.8M",
        "tw": "2.2M",
        "tk": "2.8M",
        "niche": "Car Reviews",
        "location": "United Kingdom"
      }
    ]
  }
];

const CONTENT_CREATOR_CATEGORIES = RAW_CONTENT_CREATOR_CATEGORIES.map((entry) => ({
  category: entry.category,
  nominees: entry.nominees.map(buildCreator),
}));

// Build lookup map for VERIFIED_CREATOR_STATS
const CREATOR_STATS_LOOKUP = {};
for (const entry of CONTENT_CREATOR_CATEGORIES) {
  for (const nom of entry.nominees) {
    const key = nom.name.toLowerCase().trim();
    const compactKey = key.replace(/[^a-z0-9]/g, "");
    const payload = {
      youtube: nom.youtubeFollowers,
      instagram: nom.instagramFollowers,
      twitter: nom.twitterFollowers,
      tiktok: nom.tiktokFollowers,
      total: nom.totalFollowers,
      raw: nom._rawCounts,
    };
    CREATOR_STATS_LOOKUP[key] = payload;
    if (compactKey && compactKey !== key) {
      CREATOR_STATS_LOOKUP[compactKey] = payload;
    }
  }
}

module.exports = {
  CONTENT_CREATOR_CATEGORIES,
  CREATOR_STATS_LOOKUP,
};
