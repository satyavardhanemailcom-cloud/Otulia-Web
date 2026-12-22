import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import numberWithCommas from "../modules/numberwithcomma";
import { useAuth } from "../contexts/AuthContext";
import { FiHeart, FiMapPin, FiPlay, FiTrash2 } from "react-icons/fi";
import { optimizeCloudinaryUrl } from "../utils/imageUtils";
import { createAssetSlug } from "../utils/slugUtils";
import { dealerUrl } from "../utils/dealerUrl";

const AssetCard = ({ item, listingStyle = 'default' }) => {
  const navigate = useNavigate();
  const { user, token, isAuthenticated, refreshUser } = useAuth();
  const pathname = useLocation();

  // STATE
  const [isLiked, setIsLiked] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  let category = "estate"; // Default fallback

  useEffect(() => {
    if (user && user.favorites) {
      const isFav = user.favorites.some(
        (fav) =>
          fav.assetId &&
          (fav.assetId === item._id || fav.assetId.toString() === item._id),
      );
      setIsLiked(isFav);
    }
  }, [user, item._id]);

  // CATEGORY INFERENCE
  if (item.category) {
    const cat = item.category.toLowerCase();
    if (cat === "vehicles" || cat === "car" || cat === "carasset")
      category = "car";
    else if (cat === "bikes" || cat === "bike" || cat === "bikeasset")
      category = "bike";
    else if (cat === "yachts" || cat === "yacht" || cat === "yachtasset")
      category = "yacht";
    else if (
      cat === "estates" ||
      cat === "estate" ||
      cat === "real estate" ||
      cat === "estateasset"
    )
      category = "estate";
  } else if (item.itemModel) {
    const model = item.itemModel.toLowerCase();
    if (model.includes("car")) category = "car";
    else if (model.includes("estate")) category = "estate";
    else if (model.includes("bike")) category = "bike";
    else if (model.includes("yacht")) category = "yacht";
  }
  const has3PercentPriceDeduction = Boolean(
    item.has3PercentPriceDeduction ?? item.directlyFromDeveloper ?? item.isDirectFromDeveloper ?? item.isDirectDeveloper
  );

  // Car mileage for the card, e.g. "1240" -> "1,240mi". Hidden when missing or 0.
  // Values that already carry a unit (e.g. "1,240 km") are shown as-is.
  const formatMileage = (value) => {
    if (value === undefined || value === null) return null;
    const text = value.toString().trim();
    const miles = parseFloat(text.replace(/,/g, ""));
    if (!miles) return null;
    return /^[\d,.\s]+$/.test(text) ? `${miles.toLocaleString()}mi` : text;
  };

  // DETAILS EXTRACTION
  let specs_list = [];
  if (item.keySpecifications) {
    const specs = item.keySpecifications;
    if (category === "car") {
      specs_list = [
        specs.engineType,
        specs.power
          ? specs.power.toString().toLowerCase().includes("hp")
            ? specs.power
            : `${specs.power} HP`
          : null,
        formatMileage(item.specification?.mileage || specs.mileage),
      ].filter(Boolean);
    } else if (category === "bike") {
      specs_list = [
        specs.year,
        specs.engineCapacity || specs.engineType,
        specs.seatingCapacity ? `${specs.seatingCapacity} Seats` : null,
      ].filter(Boolean);
    } else if (category === "estate") {
      let area = specs.builtUpArea || specs.landArea;
      if (area && !area.toString().toLowerCase().includes("sq")) {
        area = `${area} Sqft`;
      }
      specs_list = [
        specs.bedrooms ? `${specs.bedrooms} Beds` : null,
        specs.bathrooms ? `${specs.bathrooms} Baths` : null,
        area,
      ].filter(Boolean);
    } else if (category === "yacht") {
      specs_list = [
        specs.length,
        specs.guests ? `${specs.guests} Guests` : null,
        specs.cabins ? `${specs.cabins} Cabins` : null,
      ].filter(Boolean);
    }
  }

  const handleHeartClick = async (e) => {
    e.stopPropagation();
    if (!isAuthenticated) {
      alert("Please log in to save favorites.");
      navigate("/login");
      return;
    }
    const previousState = isLiked;
    setIsLiked(!isLiked);
    try {
      const response = await fetch("/api/auth/toggle-favorite", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          assetId: item._id,
          assetModel:
            item.itemModel ||
            (category === "car"
              ? "CarAsset"
              : category === "bike"
                ? "BikeAsset"
                : category === "yacht"
                  ? "YachtAsset"
                  : "EstateAsset"),
        }),
      });
      if (!response.ok) throw new Error("Failed to toggle favorite");
      refreshUser();
    } catch (error) {
      console.error(error);
      setIsLiked(previousState);
    }
  };

  const handleDeleteClick = async (e) => {
    e.stopPropagation();
    const confirmDelete = window.confirm(
      `Are you sure you want to delete this asset: "${item.title}"? This action cannot be undone.`
    );
    if (!confirmDelete) return;

    try {
      const response = await fetch(`/api/listings/${item._id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to delete the asset");
      }

      alert("Asset deleted successfully.");
      window.location.reload();
    } catch (error) {
      console.error("Error deleting asset:", error);
      alert(error.message || "An error occurred while deleting the asset.");
    }
  };

  return (
    <div
      onClick={() => {
        const assetId = item._id || item.id;
        const slug = createAssetSlug(item.title, assetId);
        navigate(`/asset/${category}/${slug}`, {
          state: { id: assetId },
        });
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative flex flex-col bg-white border border-black/12 transition-[border-color,box-shadow] dark:bg-[#1a1a1d]! dark:border-white/[0.07]! dark:shadow-[0_1px_0_0_rgba(255,255,255,0.04)_inset,0_12px_32px_-12px_rgba(0,0,0,0.7)] dark:hover:border-white/[0.16]! ${listingStyle === 'marketplace' ? 'rounded-xl shadow-sm hover:shadow-lg' : ''}`}
      style={{
        width: "100%",
        maxWidth: "595px",
        borderRadius: listingStyle === 'marketplace' ? "12px" : "1px",
        containerType: "inline-size",
      }}
    >
      {/* IMAGE AREA */}
      <div className={`relative w-full overflow-hidden ${listingStyle === 'marketplace' ? 'aspect-[1.9]' : 'aspect-[595/375]'} ${listingStyle === 'marketplace' ? 'rounded-t-xl' : ''}`}>
        <img
          src={optimizeCloudinaryUrl(item.images?.[0] || item.image, 800)}
          alt={item.title}
          className={`w-full h-full object-cover transition-[transform,filter] duration-700 ease-out dark:brightness-[0.9] dark:group-hover:brightness-100 ${isHovered ? "scale-105" : "scale-100"}`}
        />

        {/* Dark mode: soft fade so bright studio floors blend into the card body */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-1/4 bg-gradient-to-t from-black/30 to-transparent dark:block" />

        {/* TOP LEFT BADGES */}
        <div
          className="absolute z-10 flex flex-col"
          style={{
            top: "2.7cqi" /* top: 4 (16px) */,  
            left: "2.7cqi" /* left: 4 (16px) */,
            gap: "1.3cqi" /* gap: 2 (8px) */,
          }}
        >
          {category === "estate" && Boolean(item.directlyFromDeveloper || item.isDirectFromDeveloper || item.isDirectDeveloper) && (
            <div
              className="bg-transparent text-white font-medium tracking-[0.03em] drop-shadow-md flex items-center"
              style={{
                fontSize: "2.28375cqi" /* 1.5x increased font size */,
                gap: "0.9cqi" /* gap-1 (4px) */,
              }}
            >
              <span className="opacity-80 font-light">|</span>
              <span>Directly from Developer</span>
            </div>
          )}
          {item.status === "Sold" && (
            <div className="self-start rounded-md bg-red-700 px-[1.7cqi] py-[1cqi] text-center text-[1.5cqi] font-bold uppercase tracking-[0.1em] text-white shadow-lg">
              Sold
            </div>
          )}
          {item.tag && (
            <div className="self-start rounded-md bg-white px-[1.7cqi] py-[1cqi] text-center text-[1.5cqi] font-bold uppercase tracking-[0.1em] text-[#1a1a1a] shadow-lg dark:bg-black/60! dark:text-white! dark:ring-1 dark:ring-inset dark:ring-white/15 dark:backdrop-blur-md">
              {item.tag}
            </div>
          )}
          {item.type === "Rent" && (
            <div
              className="bg-[#1a1a1a] text-white font-bold rounded-md uppercase tracking-[0.1em] shadow-lg text-center dark:bg-black/60 dark:ring-1 dark:ring-inset dark:ring-white/15 dark:backdrop-blur-md"
              style={{
                fontSize: "1.5cqi" /* text-[9px] */,
                padding: "1cqi 1.7cqi" /* px-2.5 py-1.5 */,
              }}
            >
              FOR RENT
            </div>
          )}
          {item.videoUrl && category !== "estate" && (
            <div
              className="bg-[#1a1a1a] text-white font-bold rounded-md uppercase tracking-[0.1em] shadow-lg flex items-center dark:bg-black/60 dark:ring-1 dark:ring-inset dark:ring-white/15 dark:backdrop-blur-md"
              style={{
                fontSize: "1.5cqi" /* text-[9px] */,
                padding: "1cqi 1.7cqi" /* px-2.5 py-1.5 */,
                gap: "0.7cqi" /* gap-1 (4px) */,
              }}
            >
              <FiPlay
                className="fill-white"
                style={{
                  width: "1.35cqi",
                  height: "1.35cqi" /* w-2 h-2 (8px) */,
                }}
              />
              VIDEO
            </div>
          )}
        </div>

        {/* TOP RIGHT FAVORITE */}
        <button
          onClick={handleHeartClick}
          className="absolute z-10 bg-white rounded-full shadow-md hover:bg-gray-50 transition-all transform hover:scale-110 flex items-center justify-center dark:bg-black/55! dark:hover:bg-black/75! dark:ring-1 dark:ring-inset dark:ring-white/15 dark:backdrop-blur-md"
          style={{
            top: "2.7cqi" /* top: 4 (16px) */,
            right: "2.7cqi" /* right: 4 (16px) */,
            padding: "1.35cqi" /* p-2 (8px) */,
          }}
        >
          <FiHeart
            className={`${isLiked ? "fill-red-500 stroke-red-500" : "text-[#666] dark:text-white"}`}
            style={{ width: "2.7cqi", height: "2.7cqi" /* w-4 h-4 (16px) */ }}
          />
        </button>

        {/* FLOATING DELETE BUTTON FOR ADMIN */}
        {user?.role === "admin" && (
          <button
            onClick={handleDeleteClick}
            className="absolute z-10 bg-white/90 hover:bg-red-600 group/btn rounded-full shadow-md transition-all duration-300 transform hover:scale-110 flex items-center justify-center border border-red-200 dark:bg-black/55! dark:hover:bg-red-600! dark:border-red-400/40! dark:backdrop-blur-md"
            style={{
              bottom: "2.7cqi",
              right: "2.7cqi",
              padding: "1.5cqi",
            }}
            title="Delete Asset"
          >
            <FiTrash2
              className="text-red-600 group-hover/btn:text-white transition-colors duration-200 dark:text-red-400"
              style={{ width: "3cqi", height: "3cqi" }}
            />
          </button>
        )}
      </div>

      {/* CONTENT AREA */}
      <div
        className="flex flex-col flex-1 bg-white dark:bg-transparent!"
        style={{
          width: "100%",
          padding: "3.4cqi 4cqi 1.2cqi" /* Reduced bottom padding */,
        }}
      >
        {/* Conditional Layout for Cars: Title above Price */}
        <div
          className="flex flex-col pb-[5px]"
          style={{ gap: "1.6cqi" /* Uniform gap */ }}
        >
          {category === "car" && listingStyle === 'marketplace' ? (
            <>
              <div className="flex items-start justify-between gap-3">
                <h4 className="line-clamp-1 min-w-0 flex-1 text-sm font-medium leading-5 text-[#242424] sm:text-base" style={{ fontFamily: "'Kaisei Decol', serif" }}>
                  {item.title}
                </h4>
                <h3 className="shrink-0 text-sm font-semibold leading-5 text-[#171717] sm:text-base">
                  {item.isPriceOnRequest ? 'Price on request' : `$${numberWithCommas(item.price)}`}
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-gray-500 sm:text-sm">
                {[item.specification?.yearOfConstruction, item.keySpecifications?.power || item.specification?.power, item.specification?.transmission, item.specification?.mileage]
                  .filter(Boolean)
                  .map((spec, index, values) => <React.Fragment key={`${spec}-${index}`}><span>{spec}</span>{index < values.length - 1 && <span className="text-gray-300 dark:text-white/25">·</span>}</React.Fragment>)}
              </div>
              <div className="flex items-center gap-1.5 text-xs text-gray-500 sm:text-sm">
                <FiMapPin className="shrink-0 text-gray-500" />
                <span className="truncate">{item.location}</span>
              </div>
            </>
          ) : category === "car" ? (
            <>
              {/* TITLE */}
              <div>
                <h4
                  className="truncate translate-y-px pb-1 text-[#2A2A2A]"
                  style={{
                    fontFamily: "'Kaisei Decol', serif",
                    fontWeight: 500,
                    fontSize: "3cqi",
                    lineHeight: "100%",
                    letterSpacing: "0%",
                  }}
                >
                  {item.title}
                </h4>
              </div>

              {/* PRICE */}
              <div>
                <h3
                  className="text-[#1a1a1a] tracking-tight lining-nums"
                  style={{
                    fontFamily: "'Konkhmer Sleokchher', cursive",
                    fontWeight: 200,
                    lineHeight: "100%",
                    fontSize: "4cqi" /* text-[24px] */,
                  }}
                >
                  {item.isPriceOnRequest
                    ? "Price on Demand"
                    : `$${numberWithCommas(item.price)}`}
                  {item.type === "Rent" && !item.isPriceOnRequest && (
                    <span
                      className="text-gray-500 font-normal montserrat"
                      style={{
                        fontFamily: "Montserrat, sans-serif",
                        fontSize: "1.85cqi" /* text-[11px] */,
                        marginLeft: "1cqi" /* ml-1.5 (6px) */,
                      }}
                    >
                      / day
                    </span>
                  )}
                </h3>
              </div>

              {/* PROPERTY DETAILS */}
              <div>
                <div
                  className="flex items-center tracking-[0.1px] text-[#999999] dark:text-[#b4b2ad]"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 400,
                    fontSize: "2.35cqi" /* fontSize: "14px" */,
                    lineHeight: "1.4",
                    gap: "1.35cqi" /* gap-2 (8px) */,
                  }}
                >
                  {specs_list.length > 0 ? (
                    specs_list.map((spec, index) => (
                      <React.Fragment key={index}>
                        <div>{spec}</div>
                        {index < specs_list.length - 1 && (
                          <div
                            style={{
                              fontWeight: "bold",
                              opacity: 0.5,
                            }}
                          >
                            ·
                          </div>
                        )}
                      </React.Fragment>
                    ))
                  ) : (
                    <div>
                      {category.charAt(0).toUpperCase() + category.slice(1)}
                    </div>
                  )}
                </div>
              </div>
            </>
          ) : (
            <>
              {/* PRICE */}
              <div className="flex items-center flex-wrap" style={{ gap: "1.5cqi" }}>
                <h3
                  className="text-[#1a1a1a] tracking-tight lining-nums inline-block"
                  style={{
                    fontFamily: "'Konkhmer Sleokchher', cursive",
                    fontWeight: 400,
                    lineHeight: "100%",
                    fontSize: "4cqi" /* text-[24px] */,
                  }}
                >
                  {item.isPriceOnRequest
                    ? "Price on Demand"
                    : `$${numberWithCommas(item.price)}`}
                  {item.type === "Rent" && !item.isPriceOnRequest && (
                    <span
                      className="text-gray-500 font-normal montserrat"
                      style={{
                        fontFamily: "Montserrat, sans-serif",
                        fontSize: "1.85cqi" /* text-[11px] */,
                        marginLeft: "1cqi" /* ml-1.5 (6px) */,
                      }}
                    >
                      / day
                    </span>
                  )}
                </h3>

                {category === "estate" && has3PercentPriceDeduction && (
                  <span
                    className="text-[#047857] dark:text-emerald-400 font-semibold inline-flex items-center shrink-0"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "1.85cqi",
                    }}
                  >
                    -3% with Otulia
                  </span>
                )}
              </div>

              {/* PROPERTY DETAILS */}
              <div>
                <div
                  className="flex items-center tracking-[0.1px] text-[#999999] dark:text-[#b4b2ad]"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 400,
                    fontSize: "2.35cqi" /* fontSize: "14px" */,
                    lineHeight: "1.4",
                    gap: "1.35cqi" /* gap-2 (8px) */,
                  }}
                >
                  {specs_list.length > 0 ? (
                    specs_list.map((spec, index) => (
                      <React.Fragment key={index}>
                        <div>{spec}</div>
                        {index < specs_list.length - 1 && (
                          <div
                            style={{
                              fontWeight: "bold",
                              opacity: 0.5,
                            }}
                          >
                            ·
                          </div>
                        )}
                      </React.Fragment>
                    ))
                  ) : (
                    <div>
                      {category.charAt(0).toUpperCase() + category.slice(1)}
                    </div>
                  )}
                </div>
              </div>

              {/* TITLE */}
              <div>
                <h4
                  className="truncate translate-y-px text-[#2A2A2A]"
                  style={{
                    fontFamily: "'Kaisei Decol', serif",
                    fontWeight: 500,
                    fontSize: "12px",
                    lineHeight: "1.15",
                    paddingBottom: 2,
                  }}
                >
                  {item.title}
                </h4>
              </div>
            </>
          )}

          {/* LOCATION */}
          {!(category === "car" && listingStyle === 'marketplace') && <div>
            <span
              className="truncate block text-[#888888] dark:text-[#9a9893]"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 400,
                fontSize: "1.76cqi" /* fontSize: "10.5px" */,
                lineHeight: "100%",
              }}
            >
              {item.location}
            </span>
          </div>}
        </div>

        {/* FOOTER */}
        {category === "car" ? (
          <div
            onClick={(e) => {
              e.stopPropagation();
              const dealerEmail = item.agent?.email || item.ownerEmail;
              if (dealerEmail) {
                navigate(dealerUrl(item.agent?.company || item.agent?.name, dealerEmail));
              }
            }}
            className="mt-auto border-t border-[#eeeeee] dark:border-white/[0.07]! flex items-center justify-between cursor-pointer group/dealer"
            style={{
              paddingTop: "1.6cqi",
            }}
            title={`View ${item.agent?.company || item.agent?.name || "Dealer"} Profile`}
          >
            {/* Left Side: Dealer Business Logo + Verified Dealer Badge */}
            <div className="flex items-center min-w-0" style={{ gap: "1.8cqi" }}>
              {item.agent?.companyLogo ? (
                <img
                  src={optimizeCloudinaryUrl(item.agent.companyLogo, 200)}
                  alt={item.agent?.company || item.agent?.name || "Dealer"}
                  className="w-auto object-contain shrink-0 dark:rounded-[4px] dark:brightness-[0.88]"
                  style={{
                    height: "6.169cqi",
                    maxHeight: "38px",
                  }}
                />
              ) : (
                <span
                  className="font-bold tracking-wider text-[#2A2A2A] uppercase truncate montserrat shrink-0"
                  style={{
                    fontSize: "2.75cqi",
                  }}
                >
                  {item.agent?.company || item.agent?.name || "Dealer"}
                </span>
              )}

              {/* Verified Dealer Badge */}
              <span
                className="inline-flex items-center rounded-full font-medium bg-[#F3F4F6] text-[#71717A] tracking-tight shrink-0 select-none dark:bg-white/[0.06]! dark:text-[#d6d4cf] dark:ring-1 dark:ring-inset dark:ring-white/10"
                style={{
                  fontSize: "1.68cqi",
                  padding: "0.35cqi 1.4cqi",
                }}
              >
                Verified Dealer
              </span>
            </div>

            {/* Right Side: Circular Arrow Button */}
            <div
              className="rounded-full border border-gray-200 flex items-center justify-center text-gray-700 group-hover/dealer:border-black group-hover/dealer:bg-gray-50 transition-all shrink-0 ml-auto dark:border-white/15! dark:text-[#d6d4cf]! dark:group-hover/dealer:border-white! dark:group-hover/dealer:bg-white! dark:group-hover/dealer:text-[#111111]!"
              style={{
                width: "5.5cqi",
                height: "5.5cqi",
                minWidth: "26px",
                minHeight: "26px",
              }}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  width: "2.8cqi",
                  height: "2.8cqi",
                  minWidth: "13px",
                  minHeight: "13px",
                }}
              >
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </div>
          </div>
        ) : (
          <div
            className="mt-auto border-t border-[#eeeeee] dark:border-white/[0.07]! flex items-center justify-between"
            style={{
              paddingTop: "1.6cqi",
            }}
          >
            {/* Logo / Initials */}
            <div className="flex items-center">
              {item.agent?.companyLogo ? (
                <img
                  src={optimizeCloudinaryUrl(item.agent.companyLogo, 200)}
                  alt="Company"
                  className="w-auto object-contain shrink-0 dark:rounded-[4px] dark:brightness-[0.88]"
                  style={{
                    height: category === "estate" ? "6.169cqi" : "4.7cqi",
                  }}
                />
              ) : (
                <div
                  className="font-normal tracking-tight text-[#2a2a2a] canela"
                  style={{
                    fontSize: category === "estate" ? "4.41cqi" : "3.36cqi",
                  }}
                >
                  RH
                </div>
              )}
            </div>

            {/* Agent Section */}
            <div
              className="flex items-center"
              style={{ gap: "1.7cqi" /* gap-[10px] (10px) */ }}
            >
              <span
                className="font-normal text-[#9a9a9a] dark:text-[#c8c6c1] montserrat truncate"
                style={{
                  fontSize: "1.68cqi" /* text-[10px] (10px) */,
                  maxWidth: "20cqi" /* max-w-[120px] */,
                }}
              >
                Listed by{" "}
                <span className="text-[#5a5a5a] dark:text-white font-normal">
                  {item.agent?.name?.split(" ")[0] || "Marshall"}
                </span>
              </span>
              <div
                className="rounded-full overflow-hidden border border-gray-50 shadow-sm shrink-0"
                style={{
                  width: "7.9cqi" /* w-[47px] (47px) */,
                  height: "7.9cqi" /* h-[47px] (47px) */,
                }}
              >
                <img
                  src={optimizeCloudinaryUrl(
                    item.agent?.photo || "https://via.placeholder.com/100",
                    100,
                    100,
                  )}
                  alt="Agent"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AssetCard;
