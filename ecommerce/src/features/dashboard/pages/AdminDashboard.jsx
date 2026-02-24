import { useState } from "react";
import { useProduct } from "../../products/hooks/useProduct";
import ProductTable from "../components/ProductTable";
import ProductForm from "../components/ProductForm";
import DeleteModal from "../components/DeleteModal";
import Spinner from "../../../components/Spinner";
import toast from "react-hot-toast";

const AdminDashboard = () => {
  const { products, loading, createNewProduct, deleteProduct, updateExistingProduct } = useProduct();
  const [editData, setEditData] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [activeTab, setActiveTab] = useState("products");
  const [isDeleting, setIsDeleting] = useState(false);


  const handleSubmit = async (form) => {
    try {
      if (editData) {
        await updateExistingProduct(editData._id, form);
        setEditData(null);
      } else {
        await createNewProduct(form);
      }
      setActiveTab("products");
      toast.success("Product saved");
    } catch (err) {
      console.error("Failed to save product:", err);
      toast.error(err?.message || "Save failed");
    }
  };

  const handleEdit = (product) => {
    setEditData(product);
    setActiveTab("form");
  };

  const handleDeleteConfirm = async() => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      await deleteProduct(deleteTarget._id);
      toast.success("Deleted successfully");
      setDeleteTarget(null);
    } catch (err) {
      console.error(err);
      toast.error(err?.message || "Delete failed");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <button
          onClick={() => { setEditData(null); setActiveTab("form"); }}
          className="bg-blue-600 text-white px-4 py-2 rounded cursor-pointer"
        >
          + Add Product
        </button>
      </div>

      {activeTab === "form" && (
        <ProductForm
          onSubmit={handleSubmit}
          editData={editData}
          onCancel={() => { setEditData(null); setActiveTab("products"); }}
        />
      )}

      {loading ? (
        <Spinner />
      ) : (
        <ProductTable
          products={products}
          onEdit={handleEdit}
          onDelete={setDeleteTarget}
        />
      )}

      <DeleteModal
        product={deleteTarget}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};

export default AdminDashboard;