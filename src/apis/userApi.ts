import axiosClient from "./axiosClient";

export const userApi = {
  getUserDetail: () => {
    return axiosClient.get("/users/detail");
  },
  updateSaleInfo: (data: any) => {
    if (data instanceof FormData) {
      return axiosClient.put("/users/update-sale-info", data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        timeout: 60000,
      });
    }
    return axiosClient.put("/users/update-sale-info", { saleInfo: data });
  },
  getPublicProfile: (username: string) =>
    axiosClient.get(`/users/public/${username}`),
};
