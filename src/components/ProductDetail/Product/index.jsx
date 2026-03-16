import SingleProduct from "../../ProductList";

const Product = (props) => {
  const { id,title, price, images } = props.data;

  const onClickProductDetail= (id)=>{
    
  }
  return (
    <div className="col-md-3 mb-4">
      <div className="card h-100" style={{ width: "18rem" }}>

        <img
          src={images[0]}
          className="card-img-top"
          alt={title}
        />

        <div className="card-body">

          <h5 className="card-title">
            {title}
          </h5>

          <p className="card-text">
            ₹ {price}
          </p>

          <button onClick={onClickProductDetail(id)} className="btn btn-primary">
            View
          </button>

        </div>

      </div>
    </div>
  );
};

export default Product;