import React,{ createContext, useState, useContext,useEffect } from 'react';
import axios from 'axios';

const BASE_URL = "http://localhost:3007/api/v1";
const GlobalContext = React.createContext();

export const GlobalProvider = ({ children }) => {
    const [incomes, setIncomes] = useState([]);
    const [expenses, setExpenses] = useState([]);
    const [error, setError] = useState(null); // Make it null or string

    const addIncome = async (income) => {
        try {
            const response = await axios.post(`${BASE_URL}/add-income`, income); // note the `/` before add-income
            setIncomes([...incomes, response.data]);
        } catch (err) {
            setError(err.response?.data?.message || "Something went wrong");
        }
    };

    const getIncomes = async () => {
        try {
            const response = await axios.get(`${BASE_URL}/get-incomes`);
            setIncomes(response.data);
            console.log(response.data);
        } catch (err) {
            setError(err.response?.data?.message || "Failed to fetch incomes");
        }
    };

    const deleteIncome = async (id) => {
        try {
            await axios.delete(`${BASE_URL}/delete-income/${id}`);
            // Optional: Remove deleted item locally
            setIncomes(incomes.filter(income => income._id !== id));
        } catch (err) {
            setError(err.response?.data?.message || "Failed to delete income");
        }
    };

    const totalIncome = () => {
        return incomes.reduce((acc, income) => acc + Number(income.amount), 0);
    };
    useEffect(() => {
        console.log('Total income:', totalIncome());
    }, [incomes]); 
    
    const addExpense = async (income) => {
        try {
            const response = await axios.post(`${BASE_URL}/add-expense`, income);
            getExpenses();
        } catch (err) {
            setError(err.response?.data?.message || "Error adding expense");
        }
    };
    
    const getExpenses = async () => {
        try {
            const response = await axios.get(`${BASE_URL}/get-expenses`);
            setExpenses(response.data);
        } catch (err) {
            setError(err.response?.data?.message || "Error fetching expenses");
        }
    };
    
    const deleteExpense = async (id) => {
        try {
            await axios.delete(`${BASE_URL}/delete-expense/${id}`);
            getExpenses();
        } catch (err) {
            setError(err.response?.data?.message || "Error deleting expense");
        }
    };
    
    const totalExpenses = () => {
        let totalIncome = 0;
        expenses.forEach((income) =>{
            totalIncome = totalIncome + income.amount
        })

        return totalIncome;
    }


    const totalBalance = () => {
        return totalIncome() - totalExpenses()
    }

    const transactionHistory = () => {
        const history = [...incomes, ...expenses]
        history.sort((a, b) => {
            return new Date(b.createdAt) - new Date(a.createdAt)
        })

        return history.slice(0, 3)
    }

    
    


    return (
        <GlobalContext.Provider value={{
            addIncome,
            getIncomes,
            incomes,
            deleteIncome,
            expenses,
            totalIncome,
            addExpense,
            getExpenses,
            deleteExpense,
            totalExpenses,
            totalBalance,
            transactionHistory,
            error,
            setError,
        }}>
            {children}
        </GlobalContext.Provider>
    );
};

export const useGlobalContext = () => {
    return useContext(GlobalContext);
};
