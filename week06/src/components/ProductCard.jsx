function ProductCard({ title, category, stock, availabilityStatus }) {
  return (
    <div className={`product-card ${category ? 'beauty' : 'fragrance'}`}>

      {/* TODO Exercise 1: render title in an <h3> */
      <h3>{title}</h3>
      }

      {/* TODO Exercise 1: render stock in a <span> with className="stock" */
      <span className="stock">{stock}</span>
      }
      {/* TODO Exercise 2: beauty/fragrance category badge — use a ternary expression
            Beauty:   <span className="badge beauty">Beauty</span>
            Fragrances: <span className="badge fragrances">Fragrances</span>  */
            category === 'beauty' ? (
              <span className="badge beauty">Beauty</span>
            ) : (
              <span className="badge fragrances">Fragrances</span>
            )
            }


      {/* TODO Exercise 2: lowstock badge — only show when availabilityStatus === 'Low Stock'
            Use the && short-circuit pattern:*/
            availabilityStatus === 'Low Stock' && <span className="badge lowstock">Low Stock</span>
            }
            
            

    </div>
  );
}

export default ProductCard;
