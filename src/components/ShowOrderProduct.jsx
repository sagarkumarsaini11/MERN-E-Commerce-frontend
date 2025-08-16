import React, { useEffect, useState } from "react";

const ShowOrderProduct = ({ items }) => {
  const [qty, setQty] = useState(0);
  const [price, setPrice] = useState(0);

  useEffect(() => {
    let qty = 0;
    let price = 0;
    if (items) {
      for (let i = 0; i < items?.length; i++) {
        qty += items[i].qty;
        price += items[i].price;
      }
    }
    setPrice(price);
    setQty(qty);
  }, [items]);

  return (
    <>
      <table className="table table-bordered border-primary bg-dark text-center">
        <thead>
          <tr>
            <th scope="col" className="bg-dark text-light text-center">
              Product Img
            </th>
            <th scope="col" className="bg-dark text-light text-center">
              Title
            </th>
            <th scope="col" className="bg-dark text-light text-center">
              Price
            </th>
            <th scope="col" className="bg-dark text-light text-center">
              Qty
            </th>
          </tr>
        </thead>
        <tbody>
          {items?.map((product) => (
            <tr key={product._id}>
              <th scope="row" className="bg-dark text-light text-center">
                <img
                  src={product.imgSrc}
                  style={{ width: "50px", height: "50px" }}
                />
              </th>
              <td className="bg-dark text-light text-center">
                {product.title}
              </td>
              <td className="bg-dark text-light text-center">
                {product.price}
              </td>
              <td className="bg-dark text-light text-center">{product.qty}</td>
            </tr>
          ))}

          <tr>
            <th scope="row" className="bg-dark text-light text-center"></th>
            <td className="bg-dark text-light text-center">
              <button
                className="btn btn-primary"
                style={{ fontWeight: "bold" }}
              >
                Total
              </button>
            </td>
            <td className="bg-dark text-light text-center">
              <button
                className="btn btn-warning"
                style={{ fontWeight: "bold" }}
              >
                {price}
              </button>
            </td>
            <td className="bg-dark text-light text-center">
              <button className="btn btn-info" style={{ fontWeight: "bold" }}>
                {qty}
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </>
  );
};

export default ShowOrderProduct;
