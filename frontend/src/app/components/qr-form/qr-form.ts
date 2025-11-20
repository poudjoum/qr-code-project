import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { QrService } from '../../services/qr'; // 👉 ton service HttpClient
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-qr-form',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './qr-form.html',
  styleUrls: ['./qr-form.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class QrFormComponent {
  private fb = inject(FormBuilder);
  private qrService = inject(QrService);

  loading = false;
  qrCodes: string[] = [];

  form = this.fb.group({
    payload: ['', Validators.required],
    sizes: ['300,500,1024'],
    prefix: [''],
    ecl: ['M']
  });

  async submit() {
    if (this.form.valid) {
      this.loading = true;
      this.qrCodes = [];

      try {
        const raw = this.form.value;

        // ✅ Conversion de la string "300,500,1024" en tableau [300, 500, 1024]
        const dto = {
          payload: raw.payload!,
          sizes: raw.sizes!.split(',').map(s => parseInt(s.trim(), 10)),
          prefix: raw.prefix!,
          ecl: raw.ecl as 'M' | 'L' | 'Q' | 'H'
        };

        console.log('DTO envoyé', dto);

        this.qrService.generate(dto).subscribe({
          next: (response) => {
            this.qrCodes = response.qrCodes; // ✅ cohérent avec ton backend
            this.loading = false;
          },
          error: (err) => {
            console.error('Erreur génération QR Code', err);
            this.loading = false;
          }
        });

        return;

      } catch (err) {
        console.error('Erreur génération QR Code', err);
      } finally {
        this.loading = false;
      }
    }
  }
}

