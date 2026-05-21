import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-input',
  templateUrl: './input.page.html',
  styleUrls: ['./input.page.scss'],
  standalone: false,
})
export class InputPage implements OnInit {
  mascotaForm!: FormGroup;
  tiposMascota: string[] = ['Perro', 'Gato', 'Ave', 'Reptil', 'Otro'];

  constructor(
    private fb: FormBuilder,
    private alertController: AlertController
  ) {}

  ngOnInit() {
    this.initForm();
  }

  initForm() {
    this.mascotaForm = this.fb.group({
      nombreMascota: ['', [Validators.required]],
      tipoMascota: ['', [Validators.required]],
      edad: ['', [Validators.required, Validators.min(1)]],
      nombrePropietario: ['', [Validators.required, Validators.minLength(5)]]
    });
  }

  async registrar() {
    if (this.mascotaForm.valid) {
      const datosMascota = this.mascotaForm.value;
      console.log('=== REGISTRO DE MASCOTA ===');
      console.log('Nombre Mascota:', datosMascota.nombreMascota);
      console.log('Tipo Mascota:', datosMascota.tipoMascota);
      console.log('Edad:', datosMascota.edad);
      console.log('Nombre Propietario:', datosMascota.nombrePropietario);
      console.log('============================');

      const alert = await this.alertController.create({
        header: 'Registro Exitoso',
        message: `La mascota <strong>${datosMascota.nombreMascota}</strong> ha sido registrada correctamente.`,
        buttons: ['Aceptar']
      });

      await alert.present();
      
      // Reset form
      this.mascotaForm.reset();
    }
  }
}
