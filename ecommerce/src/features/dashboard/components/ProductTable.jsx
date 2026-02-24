const priceFormatter = (v) => {
  if (typeof v === "number") return v.toFixed(2);
  return v;
};
const ProductTable = ({ products, onEdit, onDelete }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm border-collapse">
        <thead className="bg-gray-100">
          <tr>
            {["Image", "Name", "Category", "Price", "Actions"].map((h) => (
              <th key={h} className="text-left px-4 py-3 font-semibold">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product._id} className="border-t hover:bg-gray-50">
              <td className="px-4 py-3">
                <img src={product.images?.[0]?.url} alt={product.title} className="w-12 h-12 object-cover rounded" />
              </td>
              <td className="px-4 py-3">{product.title}</td>
              <td className="px-4 py-3">{product.category}</td>
              <td className="px-4 py-3">₹{priceFormatter(product.price)}</td>
              <td className="px-4 py-3">
                <div className="flex gap-2">
                  <button aria-label={`Edit ${product.title}`} onClick={() => onEdit(product)} className="bg-yellow-400 px-3 py-1 rounded text-sm cursor-pointer">Edit</button>
                  <button aria-label={`Delete ${product.title}`} onClick={() => onDelete(product)} className="bg-red-500 text-white px-3 py-1 rounded text-sm cursor-pointer">Delete</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductTable;