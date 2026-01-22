import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LoginServices {
  private readonly http = inject(HttpClient);

  login(email: String, password: String) {
    return this.http.post('login', { email, password });
  }
}
