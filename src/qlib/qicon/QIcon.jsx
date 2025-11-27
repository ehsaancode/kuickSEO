import React, { useEffect, useState, useRef } from "react";
import PropTypes from "prop-types";
import { defaultImageUrl } from "../../config";
import QImageAnimation from "../qimageanimation/QImageAnimation";
import { useNavigate } from "react-router-dom";
import { generateStyle, HexToFilter } from "../../utils/helper";
import {
  get,
  setPaginationCurrentPage,
  getPaginationValues,
} from "../../store/index";
import { runDynamicAnimations } from "../../utils/animationUtils";

const QIcon = ({
  height,
  width,
  bgColor,
  isAbsoluteValue,
  imageFit,
  alt,
  color,
  bgUrl,
  isImageFill,
  onClick,
  action = "",
  navigation = "",
  // Animation Props
  isAnimationP,
  animationEasing,
  animationDirection,
  animationType,
  animationIterations,
  animationDelay,
  animationDuration,
  animationCurve,
  animationTargetPosition,
  isRevarsed,
  shadowOffsetX,
  shadowOffsetY,
  shadowBlurRadius,
  shadowSpreadRadius = "0px",
  shadowColor,
  overflow = "",
  zIndex,
  iconLink,
  Pagination,
  taggedKey,
  tailwaindClasses,
  boxShadow,
  foreground,
}) => {
  const iconRef = useRef(null);
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);
  const [animationName, setAnimationName] = useState("");
  const animationNameRef = useRef("");
  const animationCountRef = useRef(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [canPreviousPage, setCanPreviousPage] = useState(false);
  const [canNextPage, setCanNextPage] = useState(false);
  const [paginationValues, setPaginationValuesState] = useState({
    totalItemsValue: 0,
    itemsPerPageValue: 5,
    currentPageValue: 1,
  });

  // Update pagination values from utility state
  const updatePaginationValues = () => {
    const values = getPaginationValues();
    setPaginationValuesState(values);
  };

  // Update pagination values periodically
  useEffect(() => {
    updatePaginationValues();
    const interval = setInterval(updatePaginationValues, 100);
    return () => clearInterval(interval);
  }, []);

  const { totalItemsValue, itemsPerPageValue, currentPageValue } =
    paginationValues;

  useEffect(() => {
    setCanNextPage(
      currentPageValue < Math.ceil(totalItemsValue / itemsPerPageValue)
    );
    setCanPreviousPage(currentPageValue > 1);
  }, [currentPageValue, totalItemsValue, itemsPerPageValue]);

  useEffect(() => {
   // console.log("canNextPage", canNextPage);
  }, [canNextPage]);

  // Observer for when paragraph enters the viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setIsVisible(true);
          setHasAnimated(true); // Prevents the animation from running again
        }
      },
      { threshold: 0.2 }
    );

    if (iconRef.current) {
      observer.observe(iconRef.current);
    }

    return () => {
      if (iconRef.current) {
        observer.unobserve(iconRef.current);
      }
    };
  }, [hasAnimated, isVisible]);

  useEffect(() => {
    if (isAnimationP === "true") {
      runDynamicAnimations({
        ref: iconRef,
        isVisible,
        isAnimationP,
        animationType,
        animationDirection,
        animationEasing,
        animationIterations,
        animationDelay,
        isRevarsed,
        animationDuration,
      });
    }
  }, [isVisible]);

  const handleClick = () => {
    if (Pagination == "true") {
      if (taggedKey == "increment") {
        setPaginationCurrentPage(currentPageValue + 1);
      } else if (taggedKey == "decrement") {
        setPaginationCurrentPage(currentPageValue - 1);
      }
    } else {
      if (onClick === "Yes") {
        switch (action) {
          case "Navigate to":
            navigate(`/${navigation}`);
            break;
        }
      }
    }
  };

  // Base style from generateStyle
  const baseImageStyle = generateStyle({
    width,
    height,
    isAbsoluteValue,
    bgColor,
    bgUrl,
    isImageFill,
    overflow,
    onClick,
    zIndex,
    imageFit,
    boxShadow,

    // ✅ Add conditional spread *inside* the object
    ...(foreground
      ? {
          background: foreground,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }
      : {}),
  });

  // Style for increment (next)
  const imageStyle1 = {
    ...baseImageStyle,
    cursor: !canNextPage
      ? "not-allowed"
      : onClick === "Yes" || Pagination === "true"
      ? "pointer"
      : "default",
    opacity: !canNextPage ? 0.5 : 1,
    pointerEvents: !canNextPage ? "none" : "auto",
  };

  // Style for decrement (previous)
  const imageStyle2 = {
    ...baseImageStyle,
    cursor: !canPreviousPage
      ? "not-allowed"
      : onClick === "Yes" || Pagination === "true"
      ? "pointer"
      : "default",
    opacity: !canPreviousPage ? 0.5 : 1,
    pointerEvents: !canPreviousPage ? "none" : "auto",
  };

  // Default image style (non-pagination)
  const imageStyle = {
    ...baseImageStyle,
    cursor: onClick === "Yes" || Pagination === "true" ? "pointer" : "",
  };

  const match = tailwaindClasses?.match(/text-\[#([A-Fa-f0-9]{8})\]/);
  const textColorHex = match ? `#${match[1].toUpperCase()}` : null;

  const filterConverter = new HexToFilter();

  function hexToFilter(hex, useAdvanced = false) {
    return filterConverter.getFilter(hex, useAdvanced);
  }

  return (
    <img
      className={`${tailwaindClasses || ""}`}
      ref={iconRef}
      onClick={
        onClick === "Yes" || Pagination === "true" ? handleClick : onClick
      }
      src={iconLink}
      alt={alt}
      style={{
        ...(taggedKey === "increment"
          ? imageStyle1
          : taggedKey === "decrement"
          ? imageStyle2
          : imageStyle),
        //filter: textColorHex ? hexToFilter(textColorHex) : "",
      }}
    />
  );
};

// PropTypes for type-checking
QIcon.propTypes = {
  imageUrl: PropTypes.string,
  height: PropTypes.string,
  width: PropTypes.string,
  animationDelay: PropTypes.string,
  animationDirection: PropTypes.string,
  animationDuration: PropTypes.string,
  animationEasing: PropTypes.string,
  animationIterations: PropTypes.string,
  animationTargetPosition: PropTypes.string,
  animationType: PropTypes.string,
  bgColor: PropTypes.string,
  isAbsoluteValue: PropTypes.bool,
  imageFit: PropTypes.string,
  alt: PropTypes.string,
  color: PropTypes.string,
  bgUrl: PropTypes.string,
  isImageFill: PropTypes.bool,
  onClick: PropTypes.string,
  action: PropTypes.string,
  navigation: PropTypes.string,
  isAnimationP: PropTypes.string,
  isRevarsed: PropTypes.string,
  shadowOffsetX: PropTypes.string,
  shadowOffsetY: PropTypes.string,
  shadowBlurRadius: PropTypes.string,
  shadowSpreadRadius: PropTypes.string,
  shadowColor: PropTypes.string,
  overflow: PropTypes.string,
  zIndex: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  iconLink: PropTypes.string,
  Pagination: PropTypes.string,
  taggedKey: PropTypes.string,
  tailwaindClasses: PropTypes.string,
  boxShadow: PropTypes.string,
  foreground: PropTypes.string,
};

export default QIcon;
QIcon.displayName = "QIcon";
