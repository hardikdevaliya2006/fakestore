import { useEffect } from "react";
import {
    useDispatch,
    useSelector,
} from "react-redux";

import { deleteProductClickByUser, fetchProducts } from "../features/products/productSlice";
import { Link } from "react-router";

function Products() {
    const dispatch = useDispatch();

    const { products, loading } = useSelector(
        (state) => state.products
    );

    const deleteProduct = (id) => {
        dispatch(deleteProductClickByUser(id))
    }



    useEffect(() => {
        dispatch(fetchProducts());
    }, []);

    if (loading) return <h2>Loading...</h2>;

    return (
        <div>

            <Link to="/products/create">
                Add Product
            </Link>
            <h2>Products</h2>

            <table border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Price</th>
                        <th>Brand</th>
                        <th>DELETE</th>
                        <th>UPDATE</th>
                    </tr>
                </thead>

                <tbody>
                    {products.map((item) => (
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.title}</td>
                            <td>${item.price}</td>
                            <td>{item.brand}</td>
                            <td><button onClick={() => deleteProduct(item.id)}>DELETE</button></td>
                            <td>
                                <Link to={`/products/edit/${item.id}`}>
                                    Update
                                </Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Products;