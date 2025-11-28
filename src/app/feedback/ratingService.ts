import {Injectable} from "@angular/core";
import {HttpClient} from "@angular/common/http";
import {Rating} from "./rating";

@Injectable()
export class ratingService {
  private http: HttpClient;

  constructor(http: HttpClient) {
    this.http = http;
  }

  getAllRatings(){
    return this.http.get<Rating[]>('http://localhost:8080/ratings/getRatings')
  }
}
