import { jwtDecode } from 'jwt-decode';
export const decript = (str: string): any => jwtDecode(str);
