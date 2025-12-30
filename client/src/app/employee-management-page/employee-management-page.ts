import { Component } from '@angular/core';
import {CommonModule} from '@angular/common';
import {BehaviorSubject, Observable} from 'rxjs';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
  ɵValue
} from '@angular/forms';


declare var bootstrap: any;




@Component({
  selector: 'app-employee-management-page',
  imports: [CommonModule, ReactiveFormsModule],
  standalone: true,
  templateUrl: './employee-management-page.html',
  styleUrls: ['./employee-management-page.css'],
})
export class EmployeeManagementPage {
  forms=new FormBuilder();
  submitted=false;
  flterSubButton=false;

  formSearch=new FormBuilder();
  data?:Observable<any>;
  employees$ = new BehaviorSubject<any[]>([]);

  viewEmpData?:Observable<any>;
  edit:boolean=false;

  constructor(private http:HttpClient) {}




  form=this.forms.group({
    empCode:[this.generate_employeeCode(),Validators.required],
    status:['',Validators.required],
    empFirstName:['',Validators.required],
    lastName:['',Validators.required],
    address:['',[Validators.required,Validators.minLength(10)]],
    nic:['',[Validators.required,Validators.pattern(/^[0-9]{12}$/)]],
    mobileNumber:['',[Validators.required,Validators.pattern(/^[0-9]{10}$/)]],
    eMail:['',[Validators.required,Validators.email]],
    designation:['',Validators.required],
    dob:['',Validators.required],
    gender:['',Validators.required],
    id:[''],
    profileImageUrl:[null]

  })
  color="red";

  formSearchFilter=this.formSearch.group(
    {
      code:['',Validators.required],
      nic:['',Validators.required],
      fName:['']
    }
  )

  ngOnInit(){
    // this.data=this.http.get("http://localhost:8080/allEmployees")
    this.http.get<any[]>("http://localhost:8080/allEmployees")
      .subscribe(res => this.employees$.next(res));
  }
  generate_employeeCode(){
    return Math.floor(100000+Math.random()*900000).toString()
  }

  onSubmit(){
    console.log("The data is: ",this.form.value)
    this.http.post("http://localhost:8080/addEmployee",this.form.value).subscribe(
      {next:(res)=>{
        alert("Employee Saved");
          this.http.get<any[]>("http://localhost:8080/allEmployees")
            .subscribe(res => this.employees$.next(res));
        },
        error:(err)=>{
        alert("Failed to save employees");
        }

      }
    );
    this.form.reset();
  }

  openNewEmployeePopup() {
    this.edit=false;
    console.log(this.edit)
    document.getElementById('popupOverlay')!.style.display = 'block';
    document.getElementById('newEmployeePopup')!.style.display = 'block';
    document.body.style.overflow = 'hidden';
  }

  closeNewEmployeePopup() {
    // @ts-ignore
    document.getElementById('popupOverlay').style.display = 'none';
    // @ts-ignore
    document.getElementById('newEmployeePopup').style.display = 'none';
    document.body.style.overflow = 'auto';
    // @ts-ignore
    document.getElementById('registrationForm').reset();
    // @ts-ignore
    document.getElementById('imagePreview').style.display = 'none';
  }

  viewEmployee(id:Number) {
    console.log("the employee id id "+id);

    console.log(this.edit)
    this.viewEmpData=this.http.post<any[]>("http://localhost:8080/viewEmployee",{
      "id":id
    });
    this.openNewEmployeePopup();
    this.edit=true;
     var fieldNames=["empCode","id", "status", "empFirstName", "lastName",
       "address", "nic", "mobileNumber", "eMail", "designation","dob",
       "gender", "profileImageUrl"]

   this.viewEmpData.subscribe((response)=>{
     for(var name of fieldNames){
       this.form.get(name)?.setValue(response[name]);
     }
     this.form.get('empCode')?.disable();
     this.form.get('gender')?.disable();


   })
  }

  downloadPDF(){
    var id=this.form.value.id;
    this.http.post("http://localhost:8080/employee/pdf",
      {"id":id},
      {responseType:'blob'}).subscribe(blob=>{
        const file=new Blob([blob],{type:'application/pdf'});
        const url=window.URL.createObjectURL(file);
        const a = document.createElement("a");
        a.href=url;
        a.download=`Employee_${id}.pdf`;
        a.click();

        window.URL.revokeObjectURL(url);
    });
  }

  deleteEmployee(id:Number) {
    this.http.post<void>("http://localhost:8080/deleteEmp", { id })
      .subscribe(() => {
        const updated = this.employees$.value.filter(e => e.id !== id);
        this.employees$.next(updated);
      });

  }

  searchEmployees() {
    this.http.post<any[]>("http://localhost:8080/flterEmployee",this.formSearchFilter.value).subscribe(
      {
        next:(res)=>{
this.employees$.next(res);
    }
      }
    );
    this.formSearchFilter.reset();
  }

  resetSearch() {
    this.formSearchFilter.reset();

  }

}
