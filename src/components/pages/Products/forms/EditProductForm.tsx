import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, X } from "lucide-react";
import { toast } from "sonner";
import {
  newProductSchema,
  type NewProductFormData,
  type NewProductFormProps,
} from "../types";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Textarea } from "@/components/ui/textarea";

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

const EditProductForm: React.FC<NewProductFormProps> = ({
  onSubmit,
  isLoading = false,
  title = "Add New Product",
}) => {
  const [imageInput, setImageInput] = useState("");

  const form = useForm<NewProductFormData>({
    resolver: zodResolver(newProductSchema),
    defaultValues: {
      name: "",
      category: "",
      subject: "",
      price: 1,
      rating: 1,
      description: "",
      images: [],
      stock: 1,
    },
  });

  const images = form.watch("images");

  const handleSubmit = async (data: NewProductFormData) => {
    try {
      if (onSubmit) {
        await onSubmit(data);
      } else {
        toast.success("Success!", {
          description: "Product added successfully",
        });
      }

      form.reset();
      setImageInput("");
    } catch (error) {
      toast.error("Error", {
        description: "Failed to add product. Please try again.",
      });
    }
  };

  const addImage = () => {
    if (!imageInput.trim()) return;

    try {
      new URL(imageInput);
      const currentImages = form.getValues("images");

      if (currentImages.includes(imageInput)) {
        toast.error("Error", {
          description: "This image URL is already added",
        });
        return;
      }

      if (currentImages.length >= 10) {
        toast.error("Error", {
          description: "Maximum 10 images allowed",
        });
        return;
      }

      form.setValue("images", [...currentImages, imageInput]);
      setImageInput("");
      form.clearErrors("images");
    } catch {
      toast.error("Error", {
        description: "Please enter a valid image URL",
      });
    }
  };

  const removeImage = (index: number) => {
    const currentImages = form.getValues("images");
    form.setValue(
      "images",
      currentImages.filter((_, i) => i !== index)
    );
  };

  const handleImageInputKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addImage();
    }
  };

  // Helper function to truncate URL for display
  const truncateUrl = (url: string, maxLength: number = 30) => {
    if (url.length <= maxLength) return url;

    // For mobile, show beginning and end
    const start = url.substring(0, Math.floor(maxLength * 0.6));
    const end = url.substring(url.length - Math.floor(maxLength * 0.3));
    return `${start}...${end}`;
  };

  return (
    <div className="w-full p-4 sm:p-6">
      {title && (
        <div className="mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
            {title}
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            Fill in the details to add a new product to your inventory.
          </p>
        </div>
      )}

      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
          {/* Basic Information */}
          <Card className="border border-blue-200 shadow-sm">
            <CardContent className="pt-2 bg-blue-50/30">
              <div className="grid grid-cols-1 gap-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-md leading-tightest text-gray-900 font-semibold">
                        Product Name *
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Enter product name"
                          {...field}
                          disabled={isLoading}
                          className="border-blue-200 focus:border-blue-500 focus:ring-blue-500"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md leading-tightest text-gray-900 font-semibold">
                          Category *
                        </FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          disabled={isLoading}
                        >
                          <FormControl>
                            <SelectTrigger className="border-blue-200 focus:border-blue-500 focus:ring-blue-500">
                              <SelectValue placeholder="Select a category" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {PRODUCT_CATEGORIES.map((category) => (
                              <SelectItem key={category} value={category}>
                                {category}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md leading-tightest text-gray-900 font-semibold">
                          Subject *
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Enter product subject or model"
                            {...field}
                            disabled={isLoading}
                            className="border-blue-200 focus:border-blue-500 focus:ring-blue-500"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-md leading-tightest text-gray-900 font-semibold">
                        Description *
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Enter detailed product description"
                          rows={4}
                          {...field}
                          disabled={isLoading}
                          className="border-blue-200 focus:border-blue-500 focus:ring-blue-500 resize-none"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>
          </Card>

          {/* Pricing and Stock */}
          <Card className="border border-blue-200 shadow-sm">
            <CardContent className="pt-2 bg-blue-50/30">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <FormField
                  control={form.control}
                  name="price"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-md leading-tightest text-gray-900 font-semibold">
                        Price ($) *
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          step="0.01"
                          min="0"
                          placeholder="0.00"
                          {...field}
                          onChange={(e) =>
                            field.onChange(parseFloat(e.target.value) || 0)
                          }
                          disabled={isLoading}
                          className="border-blue-200 focus:border-blue-500 focus:ring-blue-500"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="stock"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-md leading-tightest text-gray-900 font-semibold">
                        Stock Quantity *
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min="0"
                          placeholder="0"
                          {...field}
                          onChange={(e) =>
                            field.onChange(parseInt(e.target.value) || 0)
                          }
                          disabled={isLoading}
                          className="border-blue-200 focus:border-blue-500 focus:ring-blue-500"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="rating"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-md leading-tightest text-gray-900 font-semibold">
                        Rating
                      </FormLabel>
                      <Select
                        onValueChange={(value) =>
                          field.onChange(parseInt(value))
                        }
                        defaultValue={field.value.toString()}
                        disabled={isLoading}
                      >
                        <FormControl>
                          <SelectTrigger className="border-blue-200 focus:border-blue-500 focus:ring-blue-500">
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {[1, 2, 3, 4, 5].map((rating) => (
                            <SelectItem key={rating} value={rating.toString()}>
                              {rating} Star{rating !== 1 ? "s" : ""}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>
          </Card>

          {/* Images */}
          <Card className="border border-blue-200 shadow-sm">
            <CardContent className="pt-2 bg-blue-50/30">
              <FormField
                control={form.control}
                name="images"
                render={() => (
                  <FormItem>
                    <FormLabel className="text-md leading-tightest text-gray-900 font-semibold">
                      Product Images *
                    </FormLabel>

                    {/* Add Image Input */}
                    <div className="flex flex-col sm:flex-row gap-2">
                      <Input
                        placeholder="Enter image URL"
                        value={imageInput}
                        onChange={(e) => setImageInput(e.target.value)}
                        onKeyPress={handleImageInputKeyPress}
                        disabled={isLoading}
                        className="flex-1 border-blue-200 focus:border-blue-500 focus:ring-blue-500 text-sm"
                      />
                      <Button
                        type="button"
                        onClick={addImage}
                        disabled={isLoading || !imageInput.trim()}
                        size="sm"
                        className="bg-blue-600 hover:bg-blue-700 text-white w-full sm:w-auto whitespace-nowrap"
                      >
                        <Plus className="h-4 w-4 mr-1 sm:mr-0" />
                        <span className="sm:hidden">Add Image</span>
                      </Button>
                    </div>

                    {/* Display Added Images */}
                    {images.length > 0 && (
                      <div className="space-y-2">
                        <p className="text-md leading-tightest font-semibold text-gray-900">
                          Added Images ({images.length}/10):
                        </p>
                        <div className="space-y-2 max-h-32 sm:max-h-40 overflow-y-auto">
                          {images.map((image, index) => (
                            <div
                              key={index}
                              className="flex items-center gap-2 bg-white border border-blue-200 p-3 rounded-lg min-w-0"
                            >
                              <div className="flex-1 min-w-0">
                                <span
                                  className="text-sm text-gray-700 block truncate break-all"
                                  title={image}
                                >
                                  {/* Show truncated version on mobile, full on larger screens */}
                                  <span className="sm:hidden">
                                    {truncateUrl(image, 30)}
                                  </span>
                                  <span className="hidden sm:block">
                                    {image.length > 50
                                      ? `${image.substring(0, 50)}...`
                                      : image}
                                  </span>
                                </span>
                              </div>
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => removeImage(index)}
                                disabled={isLoading}
                                className="text-red-600 hover:text-red-800 hover:bg-red-50 flex-shrink-0 h-8 w-8 p-0"
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          <div className="pt-2 pb-2"></div>
        </form>
      </Form>
    </div>
  );
};

export default EditProductForm;
