// PackageCard.jsx
import { Rating } from "@mui/material";
import React, { useState } from "react";
import { FaClock } from "react-icons/fa";
import { Link } from "react-router-dom";
import { getPackageImage } from "../utils/imageFallback";
import "./styles/PackageCard.css";

const PackageCard = ({ packageData }) => {
  const packageImage = getPackageImage(packageData);
  const [imgError, setImgError] = useState(false);

  return (
    <Link to={`/package/${packageData._id}`} className="package-card-link">
      <div className="package-card">
        {!imgError ? (
          <img
            src={packageImage}
            alt={packageData?.packageName}
            className="package-card-image"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="package-card-fallback">
            <span>📸</span>
            <p>{packageData?.packageName}</p>
          </div>
        )}

        <div className="package-card-body">
          <h3 title={packageData.packageName}>
            {packageData.packageName}
          </h3>

          <p className="destination">
            {packageData.packageDestination}
          </p>

          {(packageData.packageDays > 0 ||
            packageData.packageNights > 0) && (
            <p className="duration">
              <FaClock />
              {packageData.packageDays} Days -{" "}
              {packageData.packageNights} Nights
            </p>
          )}

          <div className="rating">
            {packageData.packageTotalRatings > 0 ? (
              <>
                <Rating
                  value={packageData.packageRating}
                  readOnly
                  precision={0.1}
                  size="small"
                />
                <span>({packageData.packageTotalRatings})</span>
              </>
            ) : (
              <span className="no-rating">No ratings yet</span>
            )}
          </div>

          <div className="price">
            {packageData.packageOffer ? (
              <>
                <span className="discount">
                  Rs {packageData.packageDiscountPrice}
                </span>
                <span className="original">
                  Rs {packageData.packagePrice}
                </span>
              </>
            ) : (
              <span className="discount">
                Rs {packageData.packagePrice}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default PackageCard;
