import { useEffect, useRef } from "react";

const DeleteModal = ({ product, onConfirm, onCancel, isDeleting = false }) => {
  const dialogRef = useRef(null);
  useEffect(() => {
    if (!product) return;
    const onKey = (e) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", onKey);
    dialogRef.current?.querySelector("button")?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [product, onCancel]);

  if (!product) return null;
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-sm space-y-4">
        <h2 className="text-lg font-semibold">Delete Product</h2>
        <p className="text-gray-600">
          Are you sure you want to delete <strong>{product.title}</strong>?
        </p>
        <div className="flex gap-3 justify-end">
          <button onClick={onCancel} className="bg-gray-200 px-4 py-2 rounded">Cancel</button>
          <button onClick={onConfirm} disabled={isDeleting} className="bg-red-600 text-white px-4 py-2 rounded">
            {isDeleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;