import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit {
  //jsonPlaceholderAPI = 'https://jsonplaceholder.typicode.com/todos';
  //data: any = [];

  myEndPoint = 'http://localhost:3000/TVs';
  data: any = [];   // ✅ for *ngFor
  //tvValue: number = 1;   // ✅ added this for template binding

  constructor(private httpClient: HttpClient) {}

  ngOnInit(): void {
    // this.httpClient.get(this.jsonPlaceholderAPI).subscribe((data: any) => {
    //   console.log('Now in my project i.e. AngularHttp_aug data is:', data);
    //   this.data = data;
    // })

    this.httpClient.get(this.myEndPoint)
      .subscribe(res => console.log(res));
  }

  evtCreateNewTV() {
    let newTV = {
      id: '3', // textbox
      brand: 'sony', // dropdown
      location: 'bnglor', //textbox
    }
      this.httpClient
      .post('http://localhost:3000/TVs', newTV )
      .subscribe((result) => {
        console.log('New tv restults are insterted');
        console.log(result);
      });

    }


  getTVSById(id: number) {
    const tvUrl = `${this.myEndPoint}/${id}`;
    this.httpClient.get(tvUrl).subscribe(resul => {
      console.log('TV by ID:', resul);
    });
  }
tvValue: number = 3;

updateTV(id: any) {
  let tv = `http://localhost:3000/TVs/${id}`;
  let body = {
    title: 'aaa',
    location: 'proddature',
    Price: 2000000,
  }
  this.httpClient.put(tv, body).subscribe((notification) => {
    console.log(notification);
  });
}

  PatchTV(id: any) {
    let tv = `http://localhost:3000/TVs/${id}`;
    let body = {
       Price: 2500000 
    };
    this.httpClient.patch(tv, body).subscribe((notification) => {
      console.log(notification);
    });
}
DeleteTV(id: any) {
    let tv = `http://localhost:3000/TVs/${id}`;

    this.httpClient.delete(tv).subscribe((notiication) => {
      console.log(notiication);
    });
  }
}

