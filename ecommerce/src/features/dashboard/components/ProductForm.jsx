import { useEffect, useState } from "react";
import Spinner from "../../../components/Spinner";
const defaultForm = { title: "", price: "", category: "", description: "", images: [] };
const ProductForm = ({ onSubmit, editData, onCancel }) => {
  const [form, setForm] = useState(defaultForm);
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("");



  useEffect(() => {
    if (editData) setForm({
      title: editData.title,
      price: editData.price,
      category: editData.category,
      description: editData.description,
      images: [],
      existingImages: editData.images || [],
    });
    else setForm(defaultForm);
  }, [editData]);

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleFiles = (e) => {
    setForm(prev => ({ ...prev, images: Array.from(e.target.files) }));
  };

  const removeExistingImage = (index) => {
    setForm(prev => ({ ...prev, existingImages: prev.existingImages.filter((_, i) => i !== index) }));
  };
  const validate = () => {
    if (!form.title?.trim()) { setError("Title is required"); return false; }
    const priceNum = Number(form.price);
    if (!form.price || isNaN(priceNum) || priceNum <= 0) { setError("Price must be a positive number"); return false; }
    if (!form.category?.trim()) { setError("Category is required"); return false; }
    return true;
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!validate()) return;
    setLoading(true);
    try {
      await onSubmit({ ...form, price: Number(form.price) });
      setForm(defaultForm);
    } catch (err) {
      setError(err.message || "Failed to save product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow space-y-4">
      <h2 className="text-lg font-semibold">{editData ? "Edit Product" : "Add Product"}</h2>
      {["title", "price", "category"].map((field) => (
        <input
          key={field}
          name={field}
          value={form[field]}
          onChange={handleChange}
          placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
          className="w-full border px-3 py-2 rounded"
          required
        />
      ))}
      <input
        key="images"
        name="images"
        type="file"
        multiple
        accept="image/*"
        onChange={handleFiles}
        className="w-full border px-3 py-2 rounded"
      />
      {form.existingImages?.length > 0 && (
        <div className="flex gap-2 flex-wrap">
          {form.existingImages.map((img, idx) => (
            <div key={idx} className="relative">
              <img src={img.url || img} alt={`existing-${idx}`} className="w-20 h-20 object-cover rounded" />
              <button type="button" onClick={() => removeExistingImage(idx)} className="absolute -top-1 -right-1 bg-red-600 text-white rounded-full w-6 h-6 text-xs">×</button>
            </div>
          ))}
        </div>
      )}
      <textarea
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Description"
        className="w-full border px-3 py-2 rounded"
        rows={3}
      />
      {error && <p className="text-sm text-red-500">{error}</p>}
      <div className="flex gap-3">
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded cursor-pointer">
          {editData ? "Update" : "Add Product"}
        </button>
        <button type="button" onClick={onCancel} className="bg-gray-200 px-4 py-2 rounded cursor-pointer">
          Cancel
        </button>
      </div>
    </form>
  );
};

export default ProductForm;