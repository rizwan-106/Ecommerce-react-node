const BASE_URL = import.meta.env.VITE_API_URL;

const getAuthToken = () => {
  try {
    const user = JSON.parse(localStorage.getItem("user"));
    return user?.token || null;
  } catch (e) {
    return null;
  }
};
export const fetchAllProduct = async (
  sort = "createdAt",
  order = "asc",
  category = "",
) => {
  try {
    let url = `${BASE_URL}/products?sort=${sort}&order=${order}`;
    if (category.trim()) {
      url += `&category=${category}`;
    }
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }
    const data = await response.json();
    return data.products;
  } catch (err) {
    console.error("Fetch error:", err);
    throw err;
  }
};

export const createProduct = async (productData) => {
  try {
    const formData = new FormData();
    formData.append("title", productData.title);
    formData.append("description", productData.description);
    formData.append("price", productData.price);
    formData.append("category", productData.category);

    // images array
    productData.images.forEach((img) => {
      formData.append("images", img);
    });

    const response = await fetch(`${BASE_URL}/products`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${getAuthToken()}`,
      },
      body: formData,
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || "Failed to create products");
    }
    return data;
  } catch (err) {
    console.error(err);
    throw err;
  }
};

export const updateProduct = async (productId, form) => {
  try {
    const formData = new FormData();

    formData.append("title", form.title);
    formData.append("price", form.price);
    formData.append("category", form.category);
    formData.append("description", form.description);

    form.images.forEach((img) => {
      formData.append("images", img);
    });

    const resp = await fetch(`${BASE_URL}/products/${productId}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${getAuthToken()}`,
      },
      body: formData,
    });
    if (!resp.ok) throw new Error("Failed to update");
    return await resp.json();
  } catch (err) {
    console.error(err);
    throw err;
  }
};

export const deleteProd = async (productId) => {
  try {
    const res = await fetch(`${BASE_URL}/products/${productId}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${getAuthToken()}`,
      },
    });
    if (!res.ok) throw new Error("Failed to delete");
    return await res.json();
  } catch (err) {
    console.error(err);
    throw err;
  }
};
