
const Product = ({ title, thumbnail, price, rating, description }) => {
  return (
    <div className="flex flex-row w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md">

      {/* Product Image */}
      <div className="w-1/3 shrink-0 overflow-hidden bg-gray-100">
        <img
          src={thumbnail}
          alt={title}
          className="h-full min-h-48 w-full object-cover"
        />
      </div>

      {/* Product Details */}
      <div className="flex flex-1 flex-col justify-between p-5">

        <div>
          <div className="mb-2 flex items-center justify-between gap-2">
            <h2 className="text-lg font-semibold text-gray-900">
              {title}
            </h2>

            <span className="shrink-0 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-800">
              ★ {rating}
            </span>
          </div>

          <p className="mb-4 text-sm text-gray-600 line-clamp-2">
            {description}
          </p>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-gray-900">
            ${price}
          </span>

          <button
            type="button"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Add to Cart
          </button>
        </div>

      </div>
    </div>
  );
};

export default Product;
