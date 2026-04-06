import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

login(email: string, password: string) {
  if (email === 'admin@gmail.com' && password === '1234') {
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', 'loggedin');
    }
    return true;
  }
  return false;
}

 isLoggedIn() {
  if (typeof window !== 'undefined' && window.localStorage) {
    return !!localStorage.getItem('token');
  }
  return false;
}
logout() {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('token');
  }
}
}      