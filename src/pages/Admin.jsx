import { useEffect, useState } from "react";
import AdminForm from "../components/admin/AdminForm";
import AdminTable from "../components/admin/AdminTable";
import "./Admin.css";

export default function Admin() {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null); // null = adding a new product
  const [message, setMessage] = useState("");
  const [reload, setReload] = useState(0);

  // GET all products (runs again every time "reload" changes)
  useEffect(
    function () {
      async function fetchProducts() {
        try {
          const response = await fetch("http://localhost:3003/products");
          const data = await response.json();
          setProducts(data);
        } catch {
          setMessage("Cannot reach server at localhost:3003");
        }
      }

      fetchProducts();
    },
    [reload],
  );

  // ADD (POST). Returns true if it worked.
  async function handleAdd(product) {
    try {
      const response = await fetch("http://localhost:3003/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product),
      });

      if (response.ok) {
        setMessage(await response.text()); // "product is stored"
        setReload(reload + 1);
        return true;
      }

      const error = await response.json();
      setMessage(error.message || error.error);
    } catch {
      setMessage("Cannot reach server at localhost:3003");
    }
    return false;
  }

  // UPDATE (PUT). Returns true if it worked.
  async function handleUpdate(product) {
    try {
      const response = await fetch(`http://localhost:3003/products/${product.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product),
      });

      if (response.ok) {
        setMessage(await response.text()); // "product is updated"
        setEditingProduct(null);
        setReload(reload + 1);
        return true;
      }

      const error = await response.json();
      setMessage(error.message || error.error);
    } catch {
      setMessage("Cannot reach server at localhost:3003");
    }
    return false;
  }

  // DELETE
  async function handleDelete(id) {
    if (!window.confirm("Delete this product?")) return;

    try {
      const response = await fetch(`http://localhost:3003/products/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setMessage(await response.text()); // "deleted"
        setReload(reload + 1);
      } else {
        const error = await response.json();
        setMessage(error.message || error.error);
      }
    } catch {
      setMessage("Cannot reach server at localhost:3003");
    }
  }

  return (
    <div className="admin-container">
      <h1>Admin Panel</h1>

      {message && <p className="admin-message">{message}</p>}

      <AdminForm
        editingProduct={editingProduct}
        onSave={editingProduct ? handleUpdate : handleAdd}
        onCancel={() => setEditingProduct(null)}
      />

      <AdminTable
        products={products}
        onEdit={setEditingProduct}
        onDelete={handleDelete}
      />
    </div>
  );
}

//Normal = Form
// {
//     name: "Mac Book",
//     price: 99999,
//     image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSotCFcQyM1Oxd9Bs5_QPV3OwAzigOg8k1wvWYg1SXdBA&s=10"
// }

// //JSON
// {
//     "name": "Mac Book",
//     "price": 99999,
//     "image":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSotCFcQyM1Oxd9Bs5_QPV3OwAzigOg8k1wvWYg1SXdBA&s=10"
// }
