import { useCallback, useEffect, useState } from "react";

export const useCrud = (resource, initialParams = {}) => {
  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [params, setParams] = useState(initialParams);

  const fetch = useCallback(
    async (override = {}) => {
      setLoading(true);
      setError(null);
      try {
        const merged = { ...params, ...override };
        const res = await resource.list(merged);
        setItems(Array.isArray(res?.data) ? res.data : []);
        if (res?.pagination) setPagination(res.pagination);
        return res;
      } catch (err) {
        setError(err?.message || "Failed to load records.");
        return null;
      } finally {
        setLoading(false);
      }
    },
    [resource, params]
  );

  useEffect(() => {
    const timer = setTimeout(fetch, 0);
    return () => clearTimeout(timer);
  }, [fetch]);

  const create = async (payload) => {
    const res = await resource.create(payload);
    await fetch();
    return res;
  };

  const update = async (id, payload) => {
    const res = await resource.update(id, payload);
    await fetch();
    return res;
  };

  const remove = async (id) => {
    const res = await resource.remove(id);
    await fetch();
    return res;
  };

  return {
    items,
    setItems,
    pagination,
    loading,
    error,
    params,
    setParams,
    fetch,
    create,
    update,
    remove,
  };
};
