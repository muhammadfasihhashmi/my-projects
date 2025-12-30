//to calculate average
export const average = (arr) =>
  arr.reduce((acc, cur, i, arr) => acc + cur / arr.length, 0);

//to get data from local storage
export const getLocalStorage = (key, initialValue) => {
  let storedValue = localStorage.getItem(key);
  storedValue = storedValue ? JSON.parse(storedValue) : initialValue;
  return storedValue;
};
