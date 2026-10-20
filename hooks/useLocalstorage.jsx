import React from 'react'
import { useState, useEffect } from "react";


const useLocalstorage = (key, initialValue) => {
    const [storedValue, setStoredvalue] = useState(() => {
        try {
            const item = window.localStorage.getItem(key);
            return item ? JSON.parse(item) : initialValue;
        } catch (error) {
            console.log(error);
            return initialValue;
        }
    });
    useEffect(() => {
        try {
            window.localStorage.setItem(key, JSON.stringify(storedValue));
        } catch (error) {
            console.log(error);

        }
    }, [key, storedValue]);
    return [storedValue, setStoredvalue];
}
export default useLocalstorage
