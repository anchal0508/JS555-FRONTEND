// This file is used for MainExpTable to display all expenses in the table.
// Targeted Beneficiary  File: MainExpTable


import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import API from "../axios"
import { useExpense } from "../context/expenseContext";


export const useExpenseHook = () => {
    const { currentPage, limit, search } = useExpense();
    const queryClient = useQueryClient();

    const fetchAllExpenses = async () => {

        const response = await API.get('/expenses/get-all-exp', {
            params: {
                page: currentPage,
                limit: limit,
                search: search
            }
        });

        return response.data?.expensesData || {};

    }

    const { data: expensesData = {}, isLoading, error } = useQuery({
        

        queryKey: ['expenses', currentPage, limit, search],

        queryFn: fetchAllExpenses,

        staleTime: 5 * 60 * 1000,
        retry: false,


    });
    
    // Delete Mutation
    const deleteMutation = useMutation({
        mutationFn: async ( id: number) => {
            const response = await API.delete(`/expenses/delete-exp/${id}`);
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['expenses']});
            queryClient.invalidateQueries({queryKey: ['catExpenseData']})
        },
    });

    return {
        expenses: expensesData?.expenses || [],
        allExpenses: expensesData,
        totalPages: expensesData?.totalPages || 1,
        totalRows: expensesData?.totalRows || 0,

        totalIncom: expensesData?.totalIncome || 0,
        totalExpense: expensesData?.totalExpense || 0,

        isLoading,
        topLeaders: expensesData?.topLeaders || [],
        error,
        deleteExpense: deleteMutation.mutate,
        isDeleting: deleteMutation.isPending,
    };
}



export const useCategoryExpenseHook = () => {
    const fetchCatExpData = async () => {
        const response = await API.get('/expenses/get-cat-report');
        console.log("-----------",response?.data?.expensesData?.monthlyData || []);
        return response?.data?.expensesData || [];
    }

    const { data: catExp = {}, isLoading, error } = useQuery({
        queryKey: ['catExpenseData'],
        queryFn: fetchCatExpData,
        staleTime: 5 * 60 * 1000,
        retry: false
    });

    return {
        error,
        isLoading,
        monthlyData: catExp
    }

}