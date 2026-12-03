
import { 
  getTransactions, 
  deleteTransaction,  
  createTransaction,
  updateTransaction
} from "../api/transactions"
import { useMutation, useQueryClient, useQuery } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { getErrorMessage } from "../utils/getErrorMessage";

export const useTransactions = (
  type?: string, 
  sortBy?: string, 
  order?: string,
  limit?: number, 
  offset?: number) => {
    
  return useQuery({
    queryKey: [
      "transactions", 
      type, 
      sortBy, 
      order, 
      limit, 
      offset
    ],
    queryFn: () =>  getTransactions(
      type, 
      sortBy, 
      order, 
      limit, 
      offset
    ),
    
    retry: false,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
    enabled: true,
  });
};

export const useCreateTransaction = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTransaction,
    onSuccess: () => {
      toast.success("Transaction added successfully")

      queryClient.invalidateQueries({
        queryKey: ["transactions"],
      });
      queryClient.invalidateQueries({ queryKey: ["ai", "insights"] });
      queryClient.invalidateQueries({
        queryKey: ["ai", "budget-recommendations"],
      });
      queryClient.invalidateQueries({
        queryKey: ["ai", "savings-predictions"],
      });
    },

    onError: (error) => {
      toast.error(getErrorMessage(error))
    }
  });
};


export const useDeleteTransaction = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteTransaction,

    onSuccess: () => {
      toast.success("Transaction deleted");

      queryClient.invalidateQueries({
        queryKey: ["transactions"],
      });
      queryClient.invalidateQueries({ queryKey: ["ai", "insights"] });
      queryClient.invalidateQueries({
        queryKey: ["ai", "budget-recommendations"],
      });
      queryClient.invalidateQueries({
        queryKey: ["ai", "savings-predictions"],
      });
    },

    onError: (error) => {
      toast.error(getErrorMessage(error))
    }
  });
};


export const useUpdateTransaction = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: updateTransaction,
    
    onSuccess: () => {
      toast.success("Transaction updated")
      queryClient.invalidateQueries({
      queryKey: ["transactions"],
      exact: false,
    });
    queryClient.invalidateQueries({ queryKey: ["ai", "insights"] });
    queryClient.invalidateQueries({
      queryKey: ["ai", "budget-recommendations"],
    });
    queryClient.invalidateQueries({
      queryKey: ["ai", "savings-predictions"],
    });
    },
    
    onError: (error) => {
      toast.error(getErrorMessage(error))
    }
    
  });
};