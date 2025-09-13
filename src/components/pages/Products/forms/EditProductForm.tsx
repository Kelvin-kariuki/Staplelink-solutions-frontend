import {
  newProductSchema,
  type NewProductFormData,
  type NewProductFormProps,
} from "../types";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const PRODUCT_CATEGORIES = [
  "Electronics",
  "Computers",
  "Printers",
  "Accessories",
  "Software",
  "Hardware",
  "Mobile",
  "Gaming",
  "Audio",
  "Other",
];

interface CompactEditProductFormProps extends NewProductFormProps {
  onCancel?: () => void;
}

const EditProductForm: React.FC<CompactEditProductFormProps> = ({
  onSubmit,
  isLoading = false,
  onCancel,
}) => {
  // React Hook Form with Zod validation
  const form = useForm<NewProductFormData>({
    resolver: zodResolver(newProductSchema),
    defaultValues: {
      name: "",
      category: "",
      subject: "",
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
    getValues,
  } = form;

  const handleImageChange = (index: number, value: string) => {
    const currentImages = getValues("images");
    const newImages = [...currentImages];
    newImages[index] = value;
    setValue("images", newImages);
  };

  const addImageField = () => {
    const currentImages = getValues("images");
    setValue("images", [...currentImages, ""]);
  };

  const removeImageField = (index: number) => {
    const currentImages = getValues("images");
    const newImages = currentImages.filter((_: string, i: any) => i !== index);
    setValue("images", newImages.length ? newImages : [""]);
  };

  const onFormSubmit = async (data: NewProductFormData) => {
    try {
      if (onSubmit) {
        await onSubmit(data);
      } else {
        console.log("Form Data:", JSON.stringify(data, null, 2));
        alert("Product created! Check console for data.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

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
              <option value="ETR Machines">ETR Machines</option>
              <option value="POS Systems">POS Systems</option>
              <option value="Receipt Printers">Receipt Printers</option>
              <option value="Cash Registers">Cash Registers</option>
              <option value="Barcode Scanners">Barcode Scanners</option>
              <option value="Payment Terminals">Payment Terminals</option>
              <option value="Office Equipment">Office Equipment</option>
              <option value="Networking Equipment">Networking Equipment</option>
              <option value="Computer Hardware">Computer Hardware</option>
              <option value="Software Solutions">Software Solutions</option>
              <option value="Accessories">Accessories</option>
              <option value="Consumables">Consumables</option>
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
              Subject*
            </label>
            <textarea
              {...register("subject")}
              className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors h-16 resize-none ${
                errors.subject ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="Brief product summary"
            />
            <ErrorMessage message={errors.subject?.message} />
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

        {/* Product Images */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Product Images
          </label>
          <div className="space-y-2">
            {form.watch("images")?.map((image, index) => (
              <div key={index} className="flex gap-2">
                <input
                  type="url"
                  value={image}
                  onChange={(e) => handleImageChange(index, e.target.value)}
                  className={`flex-1 p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                    errors.images?.[index]
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                  placeholder="Image URL"
                />
                {form.watch("images") && form.watch("images").length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeImageField(index)}
                    className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm"
                  >
                    ×
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={addImageField}
              className="text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors"
            >
              + Add image URL
            </button>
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

export default EditProductForm;
