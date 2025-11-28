export class Rating {
  username: String
  rating: number
  description: String

  constructor(username: String, rating: number, description: String) {
    this.username = username;
    this.rating = rating;
    this.description = description;
  }

}
