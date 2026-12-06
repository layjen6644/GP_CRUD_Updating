import { Component, OnInit } from '@angular/core';
import { CrudService } from './../../service/crud.service';
import { Book } from './../../service/Book';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-books-list',
  templateUrl: './books-list.component.html',
  styleUrls: ['./books-list.component.css']
})
export class BooksListComponent implements OnInit {

  Books:any = [];
  bookForm: FormGroup;
  selectedBook: any = {};
  showEditForm: boolean = false; 

  constructor(private crudService: CrudService, public formBuilder: FormBuilder) { 
    this.bookForm =  this.formBuilder.group({
      isbn: [''],
      title: [''],
      author: [''],
      description: [''],
      published_year: [''],
      publisher: [''],
    });
  }
 
  ngOnInit(): void {
    this.crudService.GetBooks().subscribe(res => {
      console.log(res)
      this.Books =res;
    });    
  }

  onEdit(book: any): void {
    this.selectedBook = book;
    this.bookForm.patchValue(book);
    this.showEditForm = true;
  }

  onUpdate(): void {
    this.crudService.UpdateBook(this.selectedBook._id, this.bookForm.value)
    .subscribe(res => {
      console.log('Book updated successfully.');
      this.showEditForm = false;
      location.reload();
    });
  }

  onDelete(id: any): any {
    this.crudService.DeleteBook(id)
    .subscribe(res => {
      console.log(res)
    })
    location.reload();
  }
}
