import Header from "./components/Header";
import Banner from "./components/Banner";
import CategoryList from "./components/CategoryList";
import ProductList from "./components/ProductList";
import Footer from "./components/Footer";
import { products } from "./data/products";
import { filterProducts } from "./utils/product";
import "./App.css";

function App() {
  const cheapProducts = filterProducts(products, { maxPrice: 300000, sort: "asc" });
  const literature = filterProducts(products, { category: "Văn học" });
  // Bài tập về nhà: sách sắp hết hàng (1 ≤ stock ≤ 5)
  const lowStock = products.filter((p) => p.stock >= 1 && p.stock <= 5);

  return (
    <>
      <Header />
      <main>
        <Banner />
        <CategoryList items={products} />
        <ProductList id="sach-noi-bat" title="Sách nổi bật" items={products} />
        <ProductList title="Giá dưới 300.000 đ" items={cheapProducts} />
        <ProductList title="Sách văn học" items={literature} />
        <ProductList title="Sách sắp hết hàng" items={lowStock} />
      </main>
      <Footer />
    </>
  );
}

export default App;
