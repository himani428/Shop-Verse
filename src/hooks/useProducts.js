import { useState, useCallback, useRef } from 'react';
import { productsAPI } from '../utils/api';
const LIMIT = 10;

export const useProducts = () => {
  const [products, setProducts]       = useState([]);
  const [loading, setLoading]         = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError]             = useState(null);
  const [hasMore, setHasMore]         = useState(true);
  const [total, setTotal]             = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const skipRef = useRef(0), timerRef = useRef(null), queryRef = useRef('');

  const fetchProducts = useCallback(async (query = '', skip = 0, replace = true) => {
    if (skip === 0) setLoading(true); else setLoadingMore(true);
    setError(null);
    try {
      const data = query ? await productsAPI.search(query, LIMIT, skip) : await productsAPI.getAll(LIMIT, skip);
      const items = data.products || [];
      setTotal(data.total || 0);
      setProducts(prev => replace ? items : [...prev, ...items]);
      skipRef.current = skip + items.length;
      setHasMore(skipRef.current < (data.total || 0));
    } catch (e) { setError(e?.response?.data?.message || 'Failed to load. Please retry.'); }
    finally { setLoading(false); setLoadingMore(false); }
  }, []);

  const handleSearch = useCallback((q) => {
    setSearchQuery(q); queryRef.current = q;
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => { skipRef.current = 0; fetchProducts(q, 0, true); }, 400);
  }, [fetchProducts]);

  const loadMore = useCallback(() => {
    if (!loadingMore && !loading && hasMore) fetchProducts(queryRef.current, skipRef.current, false);
  }, [loadingMore, loading, hasMore, fetchProducts]);

  const refresh = useCallback(() => { skipRef.current = 0; fetchProducts(queryRef.current, 0, true); }, [fetchProducts]);

  return { products, loading, loadingMore, error, hasMore, total, searchQuery, fetchProducts, handleSearch, loadMore, refresh };
};
