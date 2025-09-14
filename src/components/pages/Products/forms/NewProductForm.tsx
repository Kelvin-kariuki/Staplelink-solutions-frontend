import React from "react";
import {
  newProductSchema,
  type NewProductFormData,
  type NewProductFormProps,
} from "../types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

interface CompactNewProductFormProps extends NewProductFormProps {
  onCancel?: () => void;
}

const NewProductForm: React.FC<CompactNewProductFormProps> = ({
  onSubmit,
  isLoading = false,
  onCancel,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);

  // React Hook Form with Zod validation
  const form = useForm<NewProductFormData>({
    resolver: zodResolver(newProductSchema),
    defaultValues: {
      name: "",
      category: undefined,
      summary: "",
      price: 1,
      ratingsAverage: 1,
      description: "",
      images: [],
      stockQuantity: 1,
      width: 0,
      height: 0,
      length: 0,
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = form;

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);

    //Validate file types.
    const validFiles = files.filter((file) => {
      const isValidType = file.type.startsWith("image/");
      const isValidSize = file.size <= 5 * 1024 * 1024; // 5MB limit

      if (!isValidType) {
        alert(`${file.name} is not a valid image file`);
        return false;
      }
      if (!isValidSize) {
        alert(`${file.name} is too large. Maximum size is 5MB`);
        return false;
      }
      return true;
    });

    const totalFiles = selectedFiles.length + validFiles.length;
    if (totalFiles > 10) {
      alert(
        `Maximum 10 images allowed. You can add ${
          10 - selectedFiles.length
        } more image(s).`
      );
      return;
    }

    const updatedFiles = [...selectedFiles, ...validFiles];
    setSelectedFiles(updatedFiles);
    setValue("images", updatedFiles);

    const newUrls = validFiles.map((file) => URL.createObjectURL(file));

    // Append new URLs to existing ones.
    const updatedUrls = [...previewUrls, ...newUrls];
    setPreviewUrls(updatedUrls);

    // Reset file input so the same file can be selected again if needed.
    if (event.target) {
      event.target.value = "";
    }
  };

  const removeImage = (index: number) => {
    const newFiles = selectedFiles.filter((_, i) => i !== index);
    const newUrls = previewUrls.filter((_, i) => i !== index);

    // Clean up the removed URL.
    URL.revokeObjectURL(previewUrls[index]);

    setSelectedFiles(newFiles);
    setPreviewUrls(newUrls);
    setValue("images", newFiles);

    // Reset file input.
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const onFormSubmit = async (data: NewProductFormData) => {
    try {
      if (onSubmit) {
        await onSubmit(data);

        // Clean up preview URLs after successful submission.
        previewUrls.forEach((url) => URL.revokeObjectURL(url));
        setPreviewUrls([]);
        setSelectedFiles([]);
      } else {
        console.log("Form Data:", data);
        toast("Product created succesfully");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  // Clean up URLs on component unmount.
  React.useEffect(() => {
    return () => {
      previewUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  const ErrorMessage: React.FC<{ message?: string }> = ({ message }) => {
    if (!message) return null;
    return <p className="text-red-500 text-sm mt-1">{message}</p>;
  };

  return (
    <div className="p-6">
      <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-5">
        {/* Basic Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Product Name *
            </label>
            <input
              {...register("name")}
              className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                errors.name ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="Enter product name"
            />
            <ErrorMessage message={errors.name?.message} />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category *
            </label>
            <select
              {...register("category")}
              className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors bg-white ${
                errors.category ? "border-red-500" : "border-gray-300"
              }`}
            >
              <option value="">Select category</option>
              <option value="Printers">Printers</option>
              <option value="POS Systems">POS Systems</option>
              <option value="CCTV Cameras">CCTV Cameras</option>
              <option value="ETR Machines">ETR Machines</option>
              <option value="Computer Accessories">Computer Accessories</option>
              <option value="Monitors">Monitors</option>
            </select>
            <ErrorMessage message={errors.category?.message} />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Price (KSh) *
            </label>
            <input
              type="number"
              step="0.01"
              {...register("price", { valueAsNumber: true })}
              className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                errors.price ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="0.00"
            />
            <ErrorMessage message={errors.price?.message} />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Summary *
            </label>
            <textarea
              {...register("summary")}
              className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors h-16 resize-none ${
                errors.summary ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="Brief product summary"
            />
            <ErrorMessage message={errors.summary?.message} />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description *
            </label>
            <textarea
              {...register("description")}
              className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors h-24 resize-none ${
                errors.description ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="Detailed product description"
            />
            <ErrorMessage message={errors.description?.message} />
          </div>
        </div>

        {/* Dimensions */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Dimensions (cm)
          </label>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <input
                type="number"
                step="0.1"
                min="0"
                {...register("width", { valueAsNumber: true })}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                  errors.width ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Width"
              />
              <ErrorMessage message={errors.width?.message} />
            </div>
            <div>
              <input
                type="number"
                step="0.1"
                min="0"
                {...register("height", { valueAsNumber: true })}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                  errors.height ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Height"
              />
              <ErrorMessage message={errors.height?.message} />
            </div>
            <div>
              <input
                type="number"
                step="0.1"
                min="0"
                {...register("length", { valueAsNumber: true })}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                  errors.length ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Length"
              />
              <ErrorMessage message={errors.length?.message} />
            </div>
          </div>
        </div>

        {/* Product Images Upload */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Product Images *
          </label>
          <div className="space-y-4">
            {/* File Input */}
            <div className="flex items-center justify-center w-full">
              <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <svg
                    className="w-8 h-8 mb-4 text-gray-500"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 20 16"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
                    />
                  </svg>
                  <p className="mb-2 text-sm text-gray-500">
                    <span className="font-semibold">Click to upload</span>{" "}
                    product images
                  </p>
                  <p className="text-xs text-gray-500">
                    PNG, JPG, JPEG (MAX. 5MB each, up to 10 images)
                  </p>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />
              </label>
            </div>

            {/* Image Previews */}
            {previewUrls.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {previewUrls.map((url, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={url}
                      alt={`Preview ${index + 1}`}
                      className="w-full h-24 object-cover rounded-lg border border-gray-200"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600 transition-colors opacity-0 group-hover:opacity-100"
                    >
                      X
                    </button>
                    <div className="absolute bottom-1 left-1 bg-black bg-opacity-50 text-white text-xs px-1 rounded">
                      {selectedFiles[index]?.name.slice(0, 10)}...
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Selected files info */}
            {selectedFiles.length > 0 && (
              <div className="text-sm text-gray-600">
                {selectedFiles.length} image
                {selectedFiles.length !== 1 ? "s" : ""} selected
              </div>
            )}

            <ErrorMessage message={errors.images?.message} />
          </div>
        </div>

        {/* Ratings & Stock */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Rating (1-5) *
            </label>
            <input
              type="number"
              step="0.1"
              min="1"
              max="5"
              {...register("ratingsAverage", { valueAsNumber: true })}
              className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                errors.ratingsAverage ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="4.5"
            />
            <ErrorMessage message={errors.ratingsAverage?.message} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Stock Quantity *
            </label>
            <input
              type="number"
              min="1"
              {...register("stockQuantity", { valueAsNumber: true })}
              className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                errors.stockQuantity ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="1"
            />
            <ErrorMessage message={errors.stockQuantity?.message} />
          </div>
        </div>

        {/* Submit Buttons */}
        <div className="flex gap-3 pt-4 border-t border-gray-200">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              disabled={isLoading}
              className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            disabled={isLoading}
            className={`flex-1 px-4 py-3 rounded-lg font-medium transition-all ${
              isLoading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 text-white hover:bg-blue-700"
            }`}
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Creating...
              </span>
            ) : (
              "Create Product"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default NewProductForm;
