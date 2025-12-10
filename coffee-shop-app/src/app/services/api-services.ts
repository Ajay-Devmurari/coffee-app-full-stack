import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ApiServices {
  http = inject(HttpClient);

  getAllCoffee(limit?: number, ids?: string | Array<string>) {
    let params:any =  {};
    if (limit) {
      params.limit = limit;
    }
    if (ids) {
      params.ids = ids;
    }
    return this.http.get<any>(`http://localhost:4000/coffee`, { params });
  }


  toggleFav(id: string) {
    // 1. Get the existing favs from localStorage
    const stored = localStorage.getItem('favs');

    // 2. Convert stored JSON array → Set<string>
    const favs = stored ? new Set<string>(JSON.parse(stored)) : new Set<string>();

    // 3. Toggle logic
    if (favs.has(id)) {
      favs.delete(id); // remove if exists
    } else {
      favs.add(id); // add if not exists
    }

    // 4. Save updated Set back to localStorage as JSON array
    localStorage.setItem('favs', JSON.stringify(Array.from(favs)));
  }

  isFav(id: string): boolean {
    const stored = localStorage.getItem('favs');
    const favs = stored ? new Set<string>(JSON.parse(stored)) : new Set<string>();
    return favs.has(id);
  }

  getFavs(): Set<string> {
    const stored = localStorage.getItem('favs');
    return stored ? new Set<string>(JSON.parse(stored)) : new Set<string>();
  }
}
