import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiMapPin } from "react-icons/fi";
import Navbar from "../components/Navbar";
import SEO from "../components/SEO";
import { dealerUrl } from "../utils/dealerUrl";

const DealersDirectory = () => {
  const [dealers, setDealers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/dealers")
      .then((response) => {
        if (!response.ok) throw new Error("Dealer directory unavailable");
        return response.json();
      })
      .then((data) => {
        if (active) setDealers(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        if (active) setUnavailable(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#171717] montserrat">
      <SEO
        title="Verified Luxury Dealers | Otulia"
        description="Meet verified luxury dealers on Otulia. Explore established businesses offering exceptional cars, real estate, yachts and more."
        url="https://otulia.com/dealers"
      />
      <Navbar hideSearch />

      <main>
        <section className="bg-[#151515] px-5 py-20 text-white md:px-10 md:py-28">
          <div className="mx-auto max-w-6xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-[#d4aa70]">
              The Otulia network
            </p>
            <h1 className="max-w-3xl font-serif text-4xl leading-tight md:text-6xl">
              Verified Luxury Dealers
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/75 md:text-lg">
              Discover verified businesses offering exceptional cars, real estate, yachts and other luxury assets. Browse each dealer’s public profile for business details and current listings.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-14 md:px-10 md:py-20" aria-labelledby="dealer-list-heading">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">Trusted marketplace partners</p>
              <h2 id="dealer-list-heading" className="mt-2 text-2xl font-semibold md:text-3xl">Explore our dealers</h2>
            </div>
            {!loading && !unavailable && (
              <p className="text-sm text-gray-500">{dealers.length} verified {dealers.length === 1 ? "dealer" : "dealers"}</p>
            )}
          </div>

          {loading ? (
            <p className="py-10 text-sm text-gray-500" role="status">Loading verified dealers…</p>
          ) : unavailable ? (
            <p className="rounded-xl border border-gray-200 bg-white p-6 text-sm text-gray-600">
              The dealer directory is temporarily unavailable. Please try again shortly.
            </p>
          ) : dealers.length === 0 ? (
            <div className="rounded-xl border border-gray-200 bg-white p-8">
              <h3 className="text-lg font-semibold">New dealer profiles are coming soon</h3>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-600">
                Otulia is building a network of verified luxury businesses. Check back as more dealer profiles and listings are added.
              </p>
              <Link to="/sellwithus" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4">
                Become an Otulia dealer <FiArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {dealers.map((dealer) => (
                <article key={dealer.slug} className="flex min-h-full flex-col rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-gray-100 text-lg font-semibold text-gray-500">
                      {dealer.logo ? (
                        <img src={dealer.logo} alt={`${dealer.name} logo`} className="h-full w-full object-contain" loading="lazy" />
                      ) : dealer.name.slice(0, 1).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-700">Verified dealer</p>
                      <h3 className="line-clamp-2 text-lg font-semibold leading-snug">{dealer.name}</h3>
                    </div>
                  </div>
                  <p className="mt-5 line-clamp-4 min-h-20 text-sm leading-6 text-gray-600">
                    {dealer.description || `Explore current luxury listings and business details from ${dealer.name} on Otulia.`}
                  </p>
                  {dealer.address && (
                    <p className="mt-4 flex items-start gap-2 text-xs leading-5 text-gray-500">
                      <FiMapPin className="mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{dealer.address}</span>
                    </p>
                  )}
                  <Link
                    to={dealerUrl(dealer.name)}
                    className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-gray-900 hover:text-[#9a6b32]"
                    aria-label={`View ${dealer.name} dealer profile`}
                  >
                    View dealer profile <FiArrowUpRight aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default DealersDirectory;
