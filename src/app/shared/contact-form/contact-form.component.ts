import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './contact-form.component.html',
  styleUrl: './contact-form.component.scss'
})
export class ContactFormComponent {
  protected submitted = false;

  protected readonly form = this.formBuilder.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    company: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required]],
    message: ['', [Validators.required, Validators.minLength(10)]]
  });

  constructor(private readonly formBuilder: FormBuilder) {}

  protected submit(): void {
    this.submitted = true;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const mailBody = encodeURIComponent(
      `Nombre: ${this.form.controls.name.value}\nEmpresa: ${this.form.controls.company.value}\nEmail: ${this.form.controls.email.value}\nTelefono: ${this.form.controls.phone.value}\n\nConsulta:\n${this.form.controls.message.value}`
    );

    window.location.href = `mailto:info@icoding.com.ar?subject=Consulta desde la web de Industrial Coding&body=${mailBody}`;
    this.form.reset();
    this.submitted = false;
  }

  protected isInvalid(controlName: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[controlName];
    return control.invalid && (control.touched || this.submitted);
  }
}
