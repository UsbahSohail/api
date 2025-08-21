import axiosAPI from './AxiosAPI';

export const getUsersList = () => {
  return axiosAPI.get('/users');
};

export const getUserByID = (userID) => {
  return axiosAPI.get(`/users/${userID}`);
};

export const addNewUser = (params) => {
  return axiosAPI.post('/users', params);
};
