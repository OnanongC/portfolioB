// TODO Exercise 3: import ProductCard from './ProductCard.jsx'

function ProductList({ products }) {
  return (
    <div className="product-list">
      {/* TODO Exercise 3: map over the products prop and render a <ProductCard /> for each product.
            Pass title, category, stock, and availabilityStatus as props.
            Every element in a list needs a unique key prop — use product.id.

            Example shape:
            {products.map(product => (
              <ProductCard key={...} title={...} category={...} stock={...} availabilityStatus={...} />
            ))}
      */}
    </div>
  );
}

export default ProductList;
