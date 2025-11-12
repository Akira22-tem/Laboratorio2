import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';

@Component({
  selector: 'app-complete-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './complete-form.component.html',
  styleUrls: ['./complete-form.component.css'],
})
export class CompleteFormComponent {
  formulario: FormGroup;

  categorias = [
    'Tecnologia',
    'Deportes',
    'Educacion',
    'Entretenimiento',
    'Otros',
  ];

  constructor(private fb: FormBuilder) {
    this.formulario = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      fecha: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      textoLargo: ['', [Validators.required, Validators.maxLength(500)]],
      categoria: ['', Validators.required],
      genero: ['', Validators.required],
    });
  }

  get nombre() {
    return this.formulario.get('nombre');
  }
  get fecha() {
    return this.formulario.get('fecha');
  }
  get email() {
    return this.formulario.get('email');
  }
  get textoLargo() {
    return this.formulario.get('textoLargo');
  }
  get categoria() {
    return this.formulario.get('categoria');
  }
  get genero() {
    return this.formulario.get('genero');
  }

  get caracteresRestantes(): number {
    const texto = this.formulario.get('textoLargo')?.value || '';
    return 500 - texto.length;
  }

  guardar() {
    if (this.formulario.valid) {
      const datos = this.formulario.value;
      localStorage.setItem('formularioData', JSON.stringify(datos));
      alert('Datos guardados exitosamente');
      console.log('Datos guardados:', datos);
    } else {
      alert('Por favor complete todos los campos correctamente');
      this.marcarCamposComoTocados();
    }
  }

  cancelar() {
    if (
      confirm(
        'Esta seguro de que desea cancelar? Se perderan los datos no guardados.'
      )
    ) {
      this.formulario.reset();
    }
  }

  private marcarCamposComoTocados() {
    Object.keys(this.formulario.controls).forEach((field) => {
      const control = this.formulario.get(field);
      control?.markAsTouched();
    });
  }
}
