import type { FormModalProps } from "../types/common.types";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { cn } from "@/lib/utils";

interface ExtendedFormModalProps extends FormModalProps {
  className?: string;
}

const FormModal: React.FC<ExtendedFormModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  onSubmit,
  submitText = "Save",
  isLoading = false,
  className,
}) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent
        className={cn(
          // Mobile: 95% viewport width with padding
          "w-[95vw] max-h-[90vh] overflow-hidden p-0",
          // Small screens: 90% width, max 480px
          "sm:w-[90vw] sm:max-w-md",
          // Medium screens: 75% width, max 550px  
          "md:w-[75vw] md:max-w-lg",
          // Large screens: smaller fixed width
          "lg:w-[60vw] lg:max-w-xl",
          // Extra large: more reasonable max width
          "xl:max-w-2xl",
          className
        )}
      >
        <DialogHeader className="px-4 pt-6 pb-4 border-b border-gray-200 sm:px-6">
          <DialogTitle className="text-lg font-semibold text-gray-900 sm:text-xl">
            {title}
          </DialogTitle>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto px-4 py-4 pb-6 max-h-[calc(90vh-170px)] sm:px-6 sm:pb-4">
          {children}
        </div>

        <DialogFooter className="px-4 py-5 border-t border-gray-200 bg-gray-50/90 backdrop-blur-sm sm:px-6 sm:py-4 sticky bottom-0 z-10 mt-auto">
          <div className="flex flex-col-reverse gap-3 w-full sm:flex-row sm:justify-end sm:gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={isLoading}
              className="w-full sm:w-auto min-w-[100px] border-gray-300 text-gray-700 hover:bg-gray-50 hover:text-gray-900"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              onClick={onSubmit}
              disabled={isLoading}
              className="w-full sm:w-auto min-w-[100px] bg-blue-600 hover:bg-blue-700 text-white shadow-sm"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Saving...
                </span>
              ) : (
                submitText
              )}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default FormModal;