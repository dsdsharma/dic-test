import { useQuery } from "@tanstack/react-query";
import axios from "axios";
const ListQueryKey = "list";
const apiUrl = "https://jsonplaceholder.typicode.com/users";


export const useList = () => {
  return useQuery({ queryKey: [ListQueryKey], queryFn: getList });
};
const getList = async () => {
    const response =await axios.get(apiUrl);
    return response.data;
};
