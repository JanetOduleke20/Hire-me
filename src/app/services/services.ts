import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-services',
  imports: [ReactiveFormsModule],
  templateUrl: './services.html',
  styleUrl: './services.css'
})
export class Services implements OnInit {
  private _http = inject(HttpClient);
  public builder = inject(FormBuilder);

  categories: any = [];
  subcategories: any = [];
  ngOnInit(): void {
    this._http.get('http://localhost/HireMe/categories').subscribe((response: any) => {
      this.categories = response.categories;
    })
  }

  serviceForm = this.builder.group({
    title: ['', Validators.required],
    description: ['', Validators.required],
    mode_of_service: ['', Validators.required],
    price: ['', Validators.required],
    average_duration: ['', Validators.required],
    keywords: [[] as any[], Validators.required],
    category: ['', Validators.required],
    subcategory: [[] as any[], Validators.required],
  });
  addKeywords(event: any) {
    this.serviceForm.value.keywords = event.target.value.split(',');
  }

  fetchSubcategory(event: any) {
    const category_id = event.target.value;

    this._http.post("http://localhost/HireMe/fetchSubCategories", { category_id }).subscribe((response: any) => {
      this.subcategories = response.subcategories;
      console.log(this.subcategories);
    })
  }

  selectSubCat(item: any) {
    const selectedSubcats: any[] = this.serviceForm.value.subcategory ? this.serviceForm.value.subcategory : [];
    selectedSubcats.push(item);
    this.serviceForm.patchValue({ subcategory: selectedSubcats as any });
  }


  message = "";
  uploadedImage: any = {};

  previewUrl = ""
  uploadImages(event: any) {
    const file = event.target.files[0];
    console.log(file.type.indexOf("image"));

    //  Check if file is valid 
    if (file.type.indexOf("image") === 0) {
      this.uploadedImage = file;
      this.previewUrl = URL.createObjectURL(file);

    } else {
      this.message = "Uploaded file must be an image";
    }
  }


  submitService() {
    const formData = new FormData();

    // formData.append('serviceImage', this.uploadedImage);
    // formData.append('title', this.title);

    this._http.post('http://localhost/HireMe/createService', formData)
  }
}
