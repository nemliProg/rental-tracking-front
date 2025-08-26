import { useEffect, useRef, useState } from "react";
import {
  useCreateProductMutation,
  useUpdateProductMutation,
} from "../../productsQueries";
import type { Product } from "../../../../common/types";

export interface AddEditProductProps {
  productData?: Product;
  isOpen?: boolean;
  onClose?: () => void;
}

export const useAddEditProduct = ({
  productData,
  isOpen,
  onClose,
}: AddEditProductProps) => {
  const nomRef = useRef<HTMLInputElement>(null);
  const createProductMutation = useCreateProductMutation();
  const updateProductMutation = useUpdateProductMutation();

  const [formData, setFormData] = useState<{
    name: string;
    type: string;
    imageFile: File | null;
    imageUrl: string;
  }>({
    name: "",
    type: "",
    imageFile: null,
    imageUrl: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (productData) {
      setFormData({
        name: productData.name || "",
        type: productData.type || "",
        imageFile: null,
        imageUrl: productData.imageUrl || "",
      });
    } else {
      setFormData({
        name: "",
        type: "",
        imageFile: null,
        imageUrl: "",
      });
    }
    setErrors({});
  }, [productData, isOpen]);

  const isEditMode = Boolean(productData?.id);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: "",
      }));
    }
  };

  const handleFileChange = (file: File | null) => {
    setFormData((prev) => ({
      ...prev,
      imageFile: file,
    }));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.type.trim()) newErrors.type = "Type is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    const payload: Product = {
      name: formData.name,
      type: formData.type as Product["type"],
      imageFile: formData.imageFile,
    };

    try {
      if (isEditMode) {
        if (productData?.id != undefined)
          await updateProductMutation.mutateAsync({
            ...payload,
            id: productData.id,
          });
      } else {
        await createProductMutation.mutateAsync({
          name: formData.name,
          type: formData.type,
          imageFile: formData.imageFile,
        });
      }

      // Clear form and close modal
      onClose?.();
    } catch (err) {
      console.error("Error submitting product:", err);
    }
  };

  return {
    nomRef,
    formData,
    errors,
    isEditMode,
    isSaving: isEditMode
      ? updateProductMutation.isPending
      : createProductMutation.isPending,
    handleInputChange,
    handleFileChange,
    handleSubmit,
    dialogControlProps: {
      open: isOpen,
      onOpenChange: (details: { open: boolean }) => {
        if (!details.open && onClose) onClose();
      },
    },
  };
};
