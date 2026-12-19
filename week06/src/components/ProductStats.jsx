// Exercise 4: ProductStats
//
// Your task is to build a component that shows a summary of the products array.
// This component receives one prop called products — it is the same array of product
// objects that App.jsx uses, so each item has: id, title, category, stock, availabilityStatus.
//
// The component should display three numbers:
//
//   Total products
//     Every JavaScript array has a .length property that tells you how many
//     items are in it. For example, if the array has 4 items, .length is 4.
//
//   Beauty products
//     JavaScript arrays have a .filter() method that creates a new, smaller
//     array containing only the items that pass a test you write.
//     You write the test as a small arrow function — for example:
//      products.filter(product => product.category === 'beauty'))
//     This reads as: "go through products, keep only items where category is beauty."
//     The result is a new array of just the beauty products. Use .length on that
//     new array to count them.
//
//   Low stock products
//     Use .filter() again, this time keeping only products where availability is    //     exactly the string 'Low Stock'. Then use .length to count them.
//
//   Work out all three numbers before the return statement — they are plain
//   JavaScript variables, not JSX. Then display them inside the JSX below.
//
// Suggested structure for each stat:
//   <div className="stat">
//     <span className="stat-value">  the number goes here  </span>
//     <span className="stat-label">  a short label goes here  </span>
//   </div>
//
// Wrap all three stat blocks in a <div className="product-stats">.
// Don't forget to export the component at the bottom of the file.

function ProductStats({ products }) {
  // TODO: calculate totalProducts, BeautyCount, and lowStockCount here,
  //       before the return statement
  const totalProducts = products.length;
  const beautyCount = products.filter(product => product.category === 'beauty').length;
  const lowStockCount = products.filter(product => product.availabilityStatus === 'Low Stock').length;

  return (
    <div className="product-stats">
        <div className="stat">
        <span className="stat-value">{totalProducts+' '}</span>
        <span className="stat-label">Total Products</span>
      </div>
      <div className="stat">
        <span className="stat-value">{beautyCount+' '}</span>
        <span className="stat-label">Beauty Products</span>
      </div>
      <div className="stat">
        <span className="stat-value">{lowStockCount+' '}</span>
        <span className="stat-label">Low Stock Products</span>
      </div>
      </div>    
  );
}

export default ProductStats;
