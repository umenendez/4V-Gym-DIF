export class Monitor {
  id?: number;
  name: string;
  email: string;
  phone: string;
  photo: string;

  constructor(name: string, email: string, phone: string, photo: string = '', id?: number) {
    this.name = name;
    this.email = email;
    this.phone = phone;
    this.photo = photo;
    this.id = id;
  }
}