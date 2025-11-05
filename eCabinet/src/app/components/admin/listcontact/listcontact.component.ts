import { Component, OnInit } from '@angular/core';
import { Contact, ContactService } from '../../../services/contact.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-listcontact',
  standalone: true, 
  imports: [CommonModule,FormsModule],
  templateUrl: './listcontact.component.html',
  styleUrls: ['./listcontact.component.css'] 
})
export class ListcontactComponent implements OnInit {
  contacts: Contact[] = [];

  currentPage: number = 0;
  totalPages: number = 0;

  constructor(private contactService: ContactService) {}
searchText:any
  ngOnInit(): void {
    this.loadContacts();
  }
   
    


  loadContacts(): void {
    this.contactService.getContacts(this.currentPage, 5).subscribe(res => {
      this.contacts = res.content;
      console.log(this.contacts);
      
      this.totalPages = res.totalPages;
    });
  }
   deletec(id:any): void {
    this.contactService.delete(id).subscribe(() => {
     alert("deleted successfully !")
     this.loadContacts();
    },(error)=>{
      console.log(error);
      
    });
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages - 1) {
      this.currentPage++;
      this.loadContacts();
    }
  }

  prevPage(): void {
    if (this.currentPage > 0) {
      this.currentPage--;
      this.loadContacts();
    }
  }
}
