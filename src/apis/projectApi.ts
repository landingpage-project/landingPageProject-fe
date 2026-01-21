import axiosClient from "./axiosClient";

const projectApi = {
  getAll(params: { page: number; limit: number }) {
    return axiosClient.get("/projects", { params });
  },
  getAllProject(params: { page: number; limit: number }) {
    return axiosClient.get("/projects/all", { params });
  },
  getProjectDetail: (id: string) => axiosClient.get(`/projects/${id}`),
  getPublicProjectDetail: (id: string) =>
    axiosClient.get(`/projects/public/${id}`),
  createProject: (data: any) => axiosClient.post("/projects/create", data),
  updateProject: (id: string, data: any) =>
    axiosClient.put(`/projects/update/${id}`, data),
  deleteProject: (id: string) => axiosClient.delete(`/projects/delete/${id}`),
  publishProject: (id: string, subdomain: string) =>
    axiosClient.post(`/projects/publish/${id}`, { subdomain }),
  cloneProject: (id: string, name: string) =>
    axiosClient.post(`/projects/clone/${id}`, { name }),
};

export default projectApi;
