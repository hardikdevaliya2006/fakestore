import { useState } from "react";
import { useDispatch } from "react-redux";
import { updateProduct } from "../features/products/productSlice";
import { useParams } from "react-router";

function EditProduct() {
  const dispatch = useDispatch();

  const { id } = useParams();

  const [form, setForm] = useState({
    title: "",
    price: "",
    brand: "",
  });

  const submitHandler = (e) => {
    e.preventDefault();

    dispatch(
      updateProduct({
        id,
        productData: form,
      })
    );
  };

  return (
    <form onSubmit={submitHandler}>
      <input
        placeholder="Title"
        value={form.title}
        onChange={(e) =>
          setForm({
            ...form,
            title: e.target.value,
          })
        }
      />

      <input
        placeholder="Price"
        value={form.price}
        onChange={(e) =>
          setForm({
            ...form,
            price: e.target.value,
          })
        }
      />

      <input
        placeholder="Brand"
        value={form.brand}
        onChange={(e) =>
          setForm({
            ...form,
            brand: e.target.value,
          })
        }
      />

      <button>Update Product</button>
    </form>
  );
}

export default EditProduct;