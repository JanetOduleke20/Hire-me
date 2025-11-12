import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit{
  ngOnInit(): void {
    console.log("My name is Janet");
    
    // this.outputStudent();
    this.newStudents = this.students.splice(0, 3);

  }
  

  protected readonly title = signal('angular_class');
  student:String = "Rebecca";
  num = 80
  students:Array<any> = ['Happiness', 'Ayo', "Becky", "Samuel", "Joy"];
  newStudents:Array<any> = [];

  outputStudent = () => {

    console.log("I am a student")

  }
}
