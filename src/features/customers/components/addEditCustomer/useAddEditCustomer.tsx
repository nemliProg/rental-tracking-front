import { useEffect, useRef, useState } from "react";
import type { Customer } from "../../../../common/types";
import {
  useCreateUserMutation,
  useUpdateCustomerMutation,
} from "../../customersQueries";

export interface AddEditCustomerProps {
  customerData?: Customer;
  isOpen?: boolean;
  onClose?: () => void;
}

export const useAddEditCustomer = ({
  customerData,
  isOpen,
  onClose,
}: AddEditCustomerProps) => {
  const nomRef = useRef<HTMLInputElement>(null);
  const createCustomerMutation = useCreateUserMutation();
  const updateCustomerMutation = useUpdateCustomerMutation();

  const [formData, setFormData] = useState({
    nationalIdentityCard: customerData?.nationalIdentityCard || "",
    fullName: customerData?.fullName || "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (customerData) {
      setFormData({
        nationalIdentityCard: customerData.nationalIdentityCard || "",
        fullName: customerData.fullName || "",
      });
    } else {
      setFormData({
        nationalIdentityCard: "",
        fullName: "",
      });
    }
    setErrors({});
  }, [customerData, isOpen]);

  const isEditMode = Boolean(customerData?.nationalIdentityCard);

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

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.nationalIdentityCard.trim())
      newErrors.nationalIdentityCard = "ID is required";
    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    if (isEditMode) {
      if (!customerData?.nationalIdentityCard) {
        console.error("Missing ID for update");
        return;
      }
      try {
        await updateCustomerMutation.mutateAsync({
          nationalIdentityCard: customerData.nationalIdentityCard,
          fullName: formData.fullName,
        });
        onClose?.();
      } catch (err) {
        console.error("Error updating user:", err);
      }
    } else {
      try {
        await createCustomerMutation.mutateAsync({
          nationalIdentityCard: formData.nationalIdentityCard,
          fullName: formData.fullName,
        });

        setFormData({ nationalIdentityCard: "", fullName: "" });
        setErrors({});
        onClose?.();
      } catch (err) {
        console.error("Error creating user:", err);
      }
    }
  };

  return {
    nomRef,
    formData,
    errors,
    isEditMode,
    isSaving: isEditMode
      ? updateCustomerMutation.isPending
      : createCustomerMutation.isPending,
    handleInputChange,
    handleSubmit,
    dialogControlProps: {
      open: isOpen,
      onOpenChange: (details: { open: boolean }) => {
        if (!details.open && onClose) onClose();
      },
    },
  };
};
