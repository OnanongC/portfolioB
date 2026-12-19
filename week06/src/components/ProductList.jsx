// TODO Exercise 3: import ProductCard from './ProductCard.jsx'
import ProductCard from './ProductCard.jsx';

function ProductList({ products }) {
  if (!products || products.length === 0) {
    return <p className="empty-list">No products available.</p>;
  }
  return (
    <div className="product-list">
      {/* TODO Exercise 3: map over the products prop and render a <ProductCard /> for each product.
            Pass title, category, stock, and availabilityStatus as props.
            Every element in a list needs a unique key prop — use product.id.*/}
            {products.map(product => (
            <ProductCard
            key={product.id}
            title={product.title}
            category={product.category}
            stock={product.stock}
            availabilityStatus={product.availabilityStatus}
            />
          ))}
    </div>
  );
}

export default ProductList;
