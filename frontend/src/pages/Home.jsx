import { useEffect, useState } from 'react';
import api from '../axios';
import { Link, useParams } from 'react-router-dom';
import Paginate from '../components/Paginate';

const mockProducts = [
  {
    _id: '1',
    name: 'Airpods Wireless Bluetooth Headphones',
    image: 'https://images.unsplash.com/photo-1606220588913-b3aea06baac6?auto=format&fit=crop&w=600&q=80',
    description: 'Bluetooth technology lets you connect it with compatible devices wirelessly',
    price: 89.99,
    countInStock: 10,
  },
  {
    _id: '2',
    name: 'iPhone 13 Pro 256GB Memory',
    image: 'https://images.unsplash.com/photo-1632661674596-df8be070a5c5?auto=format&fit=crop&w=600&q=80',
    description: 'Introducing the iPhone 13 Pro. A transformative triple-camera system.',
    price: 1099.99,
    countInStock: 7,
  },
  {
    _id: '3',
    name: 'Cannon EOS 80D DSLR Camera',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80',
    description: 'Characterized by versatile imaging specs, the Canon EOS 80D further clarifies itself.',
    price: 929.99,
    countInStock: 5,
  },
  {
    _id: '4',
    name: 'Sony Playstation 5',
    image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=600&q=80',
    description: 'The ultimate home entertainment center starts with PlayStation.',
    price: 499.99,
    countInStock: 11,
  }
];

const Home = () => {
  const { keyword, pageNumber = 1 } = useParams();

  const [products, setProducts] = useState([]);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const { data } = await api.get(`/products?keyword=${keyword || ''}&pageNumber=${pageNumber}`);
        // Now backend returns { products, page, pages }
        if (data.products) {
          setProducts(data.products);
          setPages(data.pages);
          setPage(data.page);
        } else {
          setProducts(data);
        }
        setLoading(false);
      } catch (err) {
        console.warn('API Failed, using mock data for demo purposes:', err.message);
        setProducts(mockProducts);
        setLoading(false);
      }
    };
    fetchProducts();
  }, [keyword, pageNumber]);

  if (loading) return <h2 className="text-2xl mt-10">Loading products...</h2>;
  if (error) return <h2 className="text-2xl text-red-500 mt-10">{error}</h2>;

  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Latest Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product, index) => (
          <div 
            key={product._id} 
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 animate-fade-in"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <Link to={`/product/${product._id}`}>
              <img src={product.image} alt={product.name} className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300" />
            </Link>
            <div className="p-4">
              <Link to={`/product/${product._id}`}>
                <h2 className="text-lg font-semibold text-gray-800 hover:text-blue-600 truncate">{product.name}</h2>
              </Link>
              <div className="flex justify-between items-center mt-4">
                <span className="text-xl font-bold text-gray-900">${product.price}</span>
              </div>
            </div>
          </div>
        ))}
        {products.length === 0 && <p className="text-gray-500 col-span-full">No products found.</p>}
      </div>
      <div className="mt-10 flex justify-center">
        <Paginate pages={pages} page={page} keyword={keyword ? keyword : ''} />
      </div>
    </div>
  );
};

export default Home;
