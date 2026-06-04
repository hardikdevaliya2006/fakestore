import { useState } from "react";
import { useDispatch } from "react-redux";
import { createProduct } from "../features/products/productSlice";
import { useNavigate } from "react-router";

function CreateProduct() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        title: "",
        price: "",
        brand: "",
    });

    const submitHandler = async (e) => {
        e.preventDefault();

        await dispatch(createProduct(form));

        navigate("/products");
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

            <button>Create Product</button>
        </form>
    );
}

export default CreateProduct;