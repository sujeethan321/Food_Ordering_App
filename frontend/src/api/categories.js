import axiosClient from "./axiosClient";

export const getCategories = () =>
  axiosClient.get("/categories/").then((response) => {
    const data = response.data;
    const categories = Array.isArray(data) ? data : data?.items;

    if (!Array.isArray(categories)) {
      throw new TypeError("The categories API response did not contain a category list.");
    }

    return { ...response, data: categories };
  });

export const getCategoryById = (id) => axiosClient.get(`/categories/${id}`);
