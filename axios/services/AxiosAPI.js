import axios from "axios";
import {
  requestErrorHandler,
  requestInterceptor,
  responseErrorHandler,
  responseInterceptor,
} from "./AxiosHelperMethods";

const baseUrl = "https://crudcrud.com/api/3c6d0a6150d64b90833c8159cabca692";
const axiosAPI = axios.create({
  baseURL: baseUrl,
});

axiosAPI.interceptors.request.use(requestInterceptor, requestErrorHandler);
axiosAPI.interceptors.response.use(responseInterceptor, responseErrorHandler);

export default axiosAPI;