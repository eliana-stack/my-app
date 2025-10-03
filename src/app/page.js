"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import Product from "./components/product";
import PopUp from "./components/popup";
export default function Home() {
  const [products, setProducts] = useState([]);
  const [productName, setProductName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [description, setDescription] = useState("");
  const [popUp, setPopUp] = useState(false);
  const api = "http://127.0.0.1:4000/products";

  useEffect(() => {
    axios
      .get(api)
      .then((res) => {
        setProducts(res.data);
      })
      .catch((error) => {
        console.error("error fetching products:", error);
      });
  }, []);

  function showPopUp() {
    setPopUp(true);
  }
  function hidePopUp() {
    setPopUp(false);
  }

  function getName(e) {
    setProductName(e.target.value);
  }
  function getPrice(e) {
    setPrice(e.target.value);
  }
  function getQuantity(e) {
    setQuantity(e.target.value);
  }
  function getDescription(e) {
    setDescription(e.target.value);
  }

  function addProduct() {
    const newProduct = {
      productName: productName,
      price: price,
      quantity: quantity,
      description: description,
    };
    axios
      .post(api, newProduct)
      .then((res) => setProducts([res.data.savedProduct, ...products]))
      .catch((error) => console.error(error));

    setDescription("");
    setPopUp(false);
    setPrice("");
    setProductName("");
    setQuantity("");
  }
  function deleteProduct(id){
    axios.delete(`${api}/${id}`)
    .then(() => setProducts(products.filter(product => product._id ==! id)))
  }

  return (
    <div className="grid grid-cols-3 gap-8 p-8">
       <button
        onClick={showPopUp}
        className="fixed bottom-4 right-4 bg-blue-600 p-6 rounded-full text-4xl"
      >
        +
      </button>

      {products.map((product ) => (
        <Product
          key={product._id}
          del={deleteProduct(product._id)}
          name={product.productName}
          price={product.price}
          quantity={product.quantity}
          description={product.description}
        />
      ))}
     
      {popUp && (
        <PopUp
          submit={addProduct}
          hidePopUp={hidePopUp}
          name={getName}
          price={getPrice}
          quantity={getQuantity}
          description={getDescription}
        />
      )}
    </div>
  );
}
