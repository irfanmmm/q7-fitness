export const debounce = (func:(...arg:any[])=>void, delay = 300) => {
  let timeout : number;
  return (...args:any[]) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      func(...args);
    }, delay);
  };
};
