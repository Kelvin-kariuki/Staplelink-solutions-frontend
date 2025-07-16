import React from "react";

interface ProductImageGalleryProps {
  images: string[];
  selectedImage: number;
  onImageSelect: (index: number) => void;
  productName: string;
  isDarkMode: boolean;
}

export const ProductImageGallery: React.FC<ProductImageGalleryProps> = ({
  images,
  selectedImage,
  onImageSelect,
  productName,
  isDarkMode,
}) => {
  return (
    <div>
      <div className="mb-4">
        <img
          src={images[selectedImage]}
          alt={productName}
          className="w-full h-96 object-cover rounded-lg shadow-lg"
        />
      </div>
      <div className="grid grid-cols-4 gap-2">
        {images.map((image, index) => (
          <button
            key={index}
            onClick={() => onImageSelect(index)}
            className={`border-2 rounded-md overflow-hidden ${
              selectedImage === index
                ? "border-blue-500"
                : `${isDarkMode ? "border-gray-600" : "border-gray-300"}`
            }`}
          >
            <img
              src={image}
              alt={`${productName} ${index + 1}`}
              className="w-full h-20 object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
};
