import { Component, Inject, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-page',
  imports: [FormsModule],
  templateUrl: './login-page.html',
  styleUrl: './login-page.scss',
})
export class LoginPage {
username:string='';
password:string='';
remembr:boolean=false;
router=inject(Router);
massage:string=''
check(){
  if (this.username=='tina'&& this.password=='1111') {
    this.router.navigateByUrl('/private');
  }
  else{
this.massage='نام کاربری یا کلمه عبور صحیح نیست'
  }
}
}
